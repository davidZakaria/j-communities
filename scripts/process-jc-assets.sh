#!/usr/bin/env bash
# Process brand/project assets from /tmp/jc-downloads into client/public/.
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="${JC_DOWNLOADS:-/tmp/jc-downloads}"
PUBLIC="$ROOT/client/public"
MEDIA_JSON="${MEDIA_JSON:-/home/ubuntu/.cursor/projects/workspace/uploads/media_e767.json}"
FAILURES=()
CREATED_FILES=()
IM=convert
IDENTIFY=identify

GALLERY_MANIFEST_INTERIOR=()
GALLERY_MANIFEST_EXTERIOR=()
GALLERY_MANIFEST_EXTERIOR_NIGHT=()
GALLERY_MANIFEST_JAMILA=()

log() { echo "[process-jc-assets] $*"; }
fail() { FAILURES+=("$1"); log "FAIL: $1"; }

mark_created() {
  local f="$1"
  [[ -f "$f" ]] && CREATED_FILES+=("$f")
}

ensure_deps() {
  local missing=()
  command -v ffmpeg >/dev/null || missing+=(ffmpeg)
  command -v ffprobe >/dev/null || missing+=(ffmpeg)
  command -v gs >/dev/null || missing+=(ghostscript)
  command -v curl >/dev/null || missing+=(curl)
  command -v jq >/dev/null || missing+=(jq)
  command -v identify >/dev/null || missing+=(imagemagick)
  if command -v magick >/dev/null; then
    IM=magick
    IDENTIFY=magick
  elif command -v convert >/dev/null; then
    IM=convert
    IDENTIFY=identify
  else
    missing+=(imagemagick)
  fi
  if ((${#missing[@]})); then
    log "Installing: ${missing[*]}"
    sudo apt-get update -qq
    sudo DEBIAN_FRONTEND=noninteractive apt-get install -y -qq "${missing[@]}" imagemagick
    if command -v magick >/dev/null; then IM=magick; IDENTIFY="magick identify"; elif command -v convert >/dev/null; then IM=convert; IDENTIFY=identify; fi
  fi
}

img_dims() {
  local in="$1"
  if [[ "$IDENTIFY" == "magick"* ]]; then
    magick identify -format '%w %h' "$in"
  else
    identify -format '%w %h' "$in"
  fi
}

wait_for_logos() {
  log "Waiting for logos under $SRC/logos ..."
  while true; do
    if [[ -d "$SRC/logos" ]] && compgen -G "$SRC/logos/*" >/dev/null; then
      log "Logos found."
      return 0
    fi
    sleep 10
  done
}

wait_for_parts() {
  local max_wait="${JC_PART_WAIT_SEC:-1800}"
  local elapsed=0
  while find "$SRC" -name '*.part' -print -quit 2>/dev/null | grep -q .; do
    if ((elapsed >= max_wait)); then
      log "Timed out waiting for .part downloads (${max_wait}s); continuing."
      return 0
    fi
    log "Incomplete downloads (.part); waiting 30s ..."
    sleep 30
    elapsed=$((elapsed + 30))
  done
}

img_resize_max_width() {
  local in="$1" out="$2" maxw="$3"
  "$IM" "$in" -auto-orient -resize "${maxw}x>" "$out"
}

img_to_webp_longside() {
  local in="$1" out="$2" long="${3:-2560}" q="${4:-80}"
  mkdir -p "$(dirname "$out")"
  "$IM" "$in" -auto-orient -resize "${long}x${long}>" -quality "$q" "$out"
}

img_crop_og() {
  local in="$1" out="$2"
  "$IM" "$in" -auto-orient -resize '1200x630^' -gravity center -extent 1200x630 -quality 85 "$out"
}

j_tile_square_png() {
  local in="$1" out="$2"
  local src="$out.src.png" crop="$out.crop.png" bbox w h s bg
  "$IM" "$in" -auto-orient "$src"
  bbox=$("$IM" "$src" -colorspace Gray -threshold 50% \
    -define connected-components:verbose=true \
    -define connected-components:area-threshold=10000 \
    -connected-components 4 null: 2>&1 \
    | awk '/^[[:space:]]+[0-9]+:/ {
        id = $1; sub(/:/, "", id); gsub(/^[[:space:]]+/, "", id);
        if (id == 0) next;
        area = $4 + 0;
        if (area > max) { max = area; bbox = $2 }
      }
      END { print bbox }')
  if [[ -z "$bbox" ]]; then
    fail "Could not detect J tile bounds in $(basename "$in")"
    return 1
  fi
  "$IM" "$src" -crop "$bbox" +repage \
    -gravity East -chop 55x0 -gravity North -chop 0x35 +repage "$crop"
  bg=$("$IM" "$crop" -format '%[pixel:p{0,0}]' info:)
  w=$("$IM" -format '%w' "$crop" info:)
  h=$("$IM" -format '%h' "$crop" info:)
  s=$((w > h ? w : h))
  "$IM" "$crop" -background "$bg" -gravity center -extent "${s}x${s}" -resize 512x512! "$out"
  rm -f "$src" "$crop"
}

img_square_from_tile() {
  local tile="$1" out="$2" size="$3"
  "$IM" "$tile" -resize "${size}x${size}!" "$out"
}

write_favicon_svg() {
  local out="$1"
  cat >"$out" <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" role="img" aria-label="J Communities">
  <rect width="32" height="32" rx="6" fill="#1a1a1a"/>
  <image href="/assets/brand/j-tile.webp" width="32" height="32" preserveAspectRatio="xMidYMid slice"/>
</svg>
SVG
}

encode_video_1080() {
  local in="$1" out="$2" poster="$3"
  if [[ ! -f "$in" ]]; then
    fail "Missing video: $in"
    return 1
  fi
  mkdir -p "$(dirname "$out")" "$(dirname "$poster")"
  local max_bytes=$((25 * 1024 * 1024))
  local duration bitrate_k
  duration=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$in" 2>/dev/null || echo "60")
  bitrate_k=$(awk -v d="$duration" -v m="$max_bytes" 'BEGIN { if (d<1) d=60; printf "%d", (m*8/1000)/d*0.92 }')
  if ((bitrate_k < 800)); then bitrate_k=800; fi

  if ! ffmpeg -y -hide_banner -loglevel error -i "$in" \
    -vf "scale='min(1920,iw)':-2:flags=lanczos" \
    -c:v libx264 -preset medium -pix_fmt yuv420p \
    -b:v "${bitrate_k}k" -maxrate "$((bitrate_k * 12 / 10))k" -bufsize "$((bitrate_k * 2))k" \
    -c:a aac -b:a 128k -ac 2 \
    -movflags +faststart \
    -fs "$max_bytes" "$out"; then
    fail "ffmpeg encode failed: $in"
    return 1
  fi

  ffmpeg -y -hide_banner -loglevel error -ss 0 -i "$out" -vframes 1 \
    -vf "scale='min(1920,iw)':-2" -c:v libwebp -quality 82 "$poster" 2>/dev/null || \
    ffmpeg -y -hide_banner -loglevel error -ss 0 -i "$in" -vframes 1 \
      -vf "scale='min(1920,iw)':-2" -c:v libwebp -quality 82 "$poster" || {
        fail "poster extract failed for $out"
        return 1
      }

  mark_created "$out"
  mark_created "$poster"
  log "Video $(basename "$out"): $(du -h "$out" | cut -f1)"
}

compress_pdf() {
  local in="$1" out="$2"
  if [[ -z "$in" || ! -f "$in" ]]; then
    fail "Missing PDF: ${out##*/}"
    return 1
  fi
  mkdir -p "$(dirname "$out")"
  if gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dNOPAUSE -dQUIET -dBATCH \
    -sOutputFile="$out" "$in"; then
    mark_created "$out"
    log "PDF $(basename "$out"): $(du -h "$out" | cut -f1) (from $(du -h "$in" | cut -f1))"
  else
    fail "gs compress failed: $in"
  fi
}

process_logos() {
  local logos="$SRC/logos"
  local brand="$PUBLIC/brand"
  mkdir -p "$brand" "$PUBLIC/assets/brand"

  local l01 l02 ljpeg
  l01=$(find "$logos" -maxdepth 1 -iname '*logo-01.png' -print -quit)
  l02=$(find "$logos" -maxdepth 1 -iname '*logo-02.png' -print -quit)
  ljpeg=$(find "$logos" -maxdepth 1 -iname '*communities logo.jpeg' -print -quit)

  if [[ -n "$l01" ]]; then
    img_resize_max_width "$l01" "$brand/logo-black.png" 2800
    mark_created "$brand/logo-black.png"
  else fail "Logo-01.png not found in $logos"; fi

  if [[ -n "$l02" ]]; then
    img_resize_max_width "$l02" "$brand/logo-white.png" 2800
    mark_created "$brand/logo-white.png"
  else fail "Logo-02.png not found in $logos"; fi

  if [[ -n "$ljpeg" ]]; then
  local tile_sq="$PUBLIC/assets/brand/.j-tile-square.png"
    j_tile_square_png "$ljpeg" "$tile_sq"
    "$IM" "$tile_sq" -quality 88 "$PUBLIC/assets/brand/j-tile.webp"
    mark_created "$PUBLIC/assets/brand/j-tile.webp"
    img_square_from_tile "$tile_sq" "$PUBLIC/apple-touch-icon.png" 180
    mark_created "$PUBLIC/apple-touch-icon.png"
    img_square_from_tile "$tile_sq" "$PUBLIC/favicon-192.png" 192
    mark_created "$PUBLIC/favicon-192.png"
    img_square_from_tile "$tile_sq" "$PUBLIC/favicon-512.png" 512
    mark_created "$PUBLIC/favicon-512.png"
    img_square_from_tile "$tile_sq" "$PUBLIC/.fav-16.png" 16
    img_square_from_tile "$tile_sq" "$PUBLIC/.fav-32.png" 32
    img_square_from_tile "$tile_sq" "$PUBLIC/.fav-48.png" 48
    img_square_from_tile "$tile_sq" "$PUBLIC/.fav-256.png" 256
    "$IM" "$PUBLIC/.fav-16.png" "$PUBLIC/.fav-32.png" "$PUBLIC/.fav-48.png" \
      "$PUBLIC/favicon-192.png" "$PUBLIC/.fav-256.png" "$PUBLIC/favicon.ico"
    rm -f "$PUBLIC/.fav-"*.png "$tile_sq"
    mark_created "$PUBLIC/favicon.ico"
    local b64
    b64=$(base64 -w0 "$PUBLIC/assets/brand/j-tile.webp")
    cat >"$PUBLIC/favicon.svg" <<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="J Communities">
  <image href="data:image/webp;base64,${b64}" width="512" height="512"/>
</svg>
SVG
    mark_created "$PUBLIC/favicon.svg"
    local bg
    bg=$("$IM" "$PUBLIC/assets/brand/j-tile.webp" -format '%[pixel:p{0,0}]' info:)
    "$IM" "$PUBLIC/assets/brand/j-tile.webp" -background "$bg" -gravity center -resize 560x560 -extent 1200x630 \
      -quality 85 "$PUBLIC/og-image.webp"
    mark_created "$PUBLIC/og-image.webp"
  else fail "J Communities logo.jpeg not found in $logos"; fi
}

process_company_profile() {
  local pdf
  pdf=$(find "$SRC/company-profile" -type f -iname '*company profile*.pdf' ! -name '*.part' 2>/dev/null | head -n 1)
  if [[ -z "$pdf" ]]; then
    fail "Company Profile PDF not found"
    return 1
  fi
  mkdir -p "$PUBLIC/downloads"
  cp -f "$pdf" "$PUBLIC/downloads/j-communities-company-profile.pdf"
  mark_created "$PUBLIC/downloads/j-communities-company-profile.pdf"
}

process_home_cards() {
  local renders="$SRC/home-renders"
  local jura_in jamila_in
  jura_in=$(find "$renders" -type f \( -iname 'jura-c03.jpg' -o -iname 'jura-c03.jpeg' \) ! -name '*.part' 2>/dev/null | head -n 1)
  jamila_in=$(find "$renders" -type f \( -iname 'jamila-3.jpg' -o -iname 'jamila-3.jpeg' \) ! -name '*.part' 2>/dev/null | head -n 1)

  if [[ -n "$jura_in" ]]; then
    img_to_webp_longside "$jura_in" "$PUBLIC/assets/projects/jura/card.webp"
    mark_created "$PUBLIC/assets/projects/jura/card.webp"
  else fail "home-renders/jura-c03.jpg missing"; fi

  if [[ -n "$jamila_in" ]]; then
    img_to_webp_longside "$jamila_in" "$PUBLIC/assets/projects/jamila/card.webp"
    img_to_webp_longside "$jamila_in" "$PUBLIC/assets/projects/jamila/masterplan.webp"
    mark_created "$PUBLIC/assets/projects/jamila/card.webp"
    mark_created "$PUBLIC/assets/projects/jamila/masterplan.webp"
  else fail "home-renders/jamila-3.jpg missing"; fi
}

process_jura_logo() {
  local dir="$SRC/jura-logo"
  local white black_variant
  white=$(find "$dir" -type f -iname '*white*.png' ! -name '*.part' 2>/dev/null | head -n 1)
  black_variant=$(find "$dir" -type f \( -iname '*black*.png' -o -iname '*black*.pdf' \) ! -name '*.part' 2>/dev/null | head -n 1)
  mkdir -p "$PUBLIC/brand/jura"

  if [[ -n "$white" ]]; then
    cp -f "$white" "$PUBLIC/brand/jura/logo-on-dark.png"
    mark_created "$PUBLIC/brand/jura/logo-on-dark.png"
    local w crop
    w=$(img_dims "$white" | awk '{print $1}')
    crop=$((w * 35 / 100))
    [[ $crop -lt 80 ]] && crop=80
  if "$IM" "$white" -crop "${crop}x+0+0" +repage "$PUBLIC/brand/jura/logo-mark.png" 2>/dev/null; then
      mark_created "$PUBLIC/brand/jura/logo-mark.png"
    else
      cp -f "$white" "$PUBLIC/brand/jura/logo-mark.png"
      mark_created "$PUBLIC/brand/jura/logo-mark.png"
    fi
  else fail "Jura Logo White.png missing"; fi

  if [[ -n "$black_variant" ]]; then
    if [[ "$black_variant" == *.png ]]; then
      cp -f "$black_variant" "$PUBLIC/brand/jura/logo-on-light.png"
      mark_created "$PUBLIC/brand/jura/logo-on-light.png"
    elif "$IM" -density 300 "$black_variant[0]" -trim +repage -background none -alpha on \
      PNG32:"$PUBLIC/brand/jura/logo-on-light.png" 2>/dev/null; then
      mark_created "$PUBLIC/brand/jura/logo-on-light.png"
    elif gs -sDEVICE=pngalpha -r300 -o "$PUBLIC/brand/jura/logo-on-light.png" -dFirstPage=1 -dLastPage=1 "$black_variant" 2>/dev/null; then
      mark_created "$PUBLIC/brand/jura/logo-on-light.png"
    else
      fail "Could not rasterize Jura black logo from $black_variant"
    fi
  else
    log "No Jura black logo variant found (optional)."
  fi
}

process_brochures() {
  local jura_pdf jamila_pdf
  jura_pdf=$(find "$SRC/jura-brochure" -type f -iname '*.pdf' ! -name '*.part' 2>/dev/null | head -n 1)
  jamila_pdf=$(find "$SRC/jamila-brochure" -type f -iname '*.pdf' ! -name '*.part' 2>/dev/null | head -n 1)
  compress_pdf "$jura_pdf" "$PUBLIC/downloads/jura-brochure.pdf"
  compress_pdf "$jamila_pdf" "$PUBLIC/downloads/jamila-brochure.pdf"
}

process_videos() {
  local j360 jamila360 jcon jamila_con
  j360=$(find "$SRC/jura-360" -type f -iname 'jura.mp4' ! -name '*.part' 2>/dev/null | head -n 1)
  jamila360=$(find "$SRC/jamila-360" -type f \( -iname '*.mp4' -o -iname '*.mov' \) ! -name '*.part' 2>/dev/null | head -n 1)
  jcon=$(find "$SRC/jura-construction" -type f \( -iname '*october*.mp4' -o -iname '*.mp4' \) ! -name '*.part' 2>/dev/null | head -n 1)
  jamila_con=$(find "$SRC/jamila-construction" -type f -iname '*.mp4' ! -name '*.part' 2>/dev/null | head -n 1)

  if [[ -n "$j360" ]]; then encode_video_1080 "$j360" "$PUBLIC/assets/projects/jura/tour-360.mp4" "$PUBLIC/assets/projects/jura/tour-360-poster.webp" || fail "jura 360 encode"; else fail "jura 360 video missing"; fi
  if [[ -n "$jamila360" ]]; then encode_video_1080 "$jamila360" "$PUBLIC/assets/projects/jamila/tour-360.mp4" "$PUBLIC/assets/projects/jamila/tour-360-poster.webp" || fail "jamila 360 encode"; else fail "jamila 360 video missing"; fi
  if [[ -n "$jcon" ]]; then encode_video_1080 "$jcon" "$PUBLIC/assets/projects/jura/construction-oct-2026.mp4" "$PUBLIC/assets/projects/jura/construction-oct-2026-poster.webp" || fail "jura construction encode"; else fail "jura construction video missing"; fi
  if [[ -n "$jamila_con" ]]; then encode_video_1080 "$jamila_con" "$PUBLIC/assets/projects/jamila/construction-oct-2026.mp4" "$PUBLIC/assets/projects/jamila/construction-oct-2026-poster.webp" || fail "jamila construction encode"; else fail "jamila construction video missing"; fi
}

batch_gallery() {
  local src_dir="$1" out_dir="$2" prefix="$3"
  mkdir -p "$out_dir"
  local i=0
  local files=()
  while IFS= read -r f; do files+=("$f"); done < <(find "$src_dir" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) ! -name '*.part' 2>/dev/null | sort)
  for f in "${files[@]}"; do
    i=$((i + 1))
    local num out is_night=0 pub
    num=$(printf '%02d' "$i")
    out="$out_dir/${prefix}-${num}.webp"
    if [[ "$(basename "$f")" == *Night* ]] || [[ "$f" == */Night/* ]] || [[ "$f" == *night* ]]; then
      is_night=1
    fi
    if img_to_webp_longside "$f" "$out"; then
      mark_created "$out"
      pub="/$(echo "$out" | sed "s|^$PUBLIC/||")"
      if [[ "$prefix" == "interior" ]]; then
        GALLERY_MANIFEST_INTERIOR+=("$pub")
      elif [[ "$prefix" == "exterior" ]]; then
        GALLERY_MANIFEST_EXTERIOR+=("$pub")
        if ((is_night)); then GALLERY_MANIFEST_EXTERIOR_NIGHT+=("$pub"); fi
      elif [[ "$prefix" == "render" ]]; then
        GALLERY_MANIFEST_JAMILA+=("$pub")
      fi
    else
      fail "webp convert failed: $f"
    fi
  done
}

process_galleries() {
  batch_gallery "$SRC/jura-interior" "$PUBLIC/assets/projects/jura/gallery-interior" "interior"
  batch_gallery "$SRC/jura-exterior" "$PUBLIC/assets/projects/jura/gallery-exterior" "exterior"
  batch_gallery "$SRC/jamila-gallery" "$PUBLIC/assets/projects/jamila/gallery-new" "render"
}

process_jamila_construction_photos() {
  local src="$SRC/jamila-construction-photos"
  local out_dir="$PUBLIC/assets/projects/jamila/construction-oct-2026"
  mkdir -p "$out_dir"
  local i=0
  local files=()
  while IFS= read -r f; do files+=("$f"); done < <(find "$src" -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' \) ! -name '*.part' 2>/dev/null | sort)
  for f in "${files[@]}"; do
    i=$((i + 1))
    local num outf
    num=$(printf '%02d' "$i")
    outf="$out_dir/photo-${num}.webp"
    if img_to_webp_longside "$f" "$outf"; then
      mark_created "$outf"
    else
      fail "construction photo convert: $f"
    fi
  done
  if (( i == 0 )); then fail "jamila-construction-photos: no images"; fi
}

ext_from_url() {
  local url="$1"
  case "${url%%\?*}" in
    *.webp|*.WEBP) echo ".webp" ;;
    *.png|*.PNG) echo ".png" ;;
    *.gif|*.GIF) echo ".gif" ;;
    *.jpeg|*.jpg|*.JPG|*.JPEG) echo ".jpg" ;;
    *) echo ".jpg" ;;
  esac
}

download_url() {
  local url="$1" dest="$2"
  curl -fsSL -A "Mozilla/5.0 (compatible; JCommunities-AssetBot/1.0)" --max-time 120 "$url" -o "$dest"
}

process_news_covers() {
  [[ -f "$MEDIA_JSON" ]] || { fail "media json missing: $MEDIA_JSON"; return 1; }
  local slugs=(
    j-communities-jamila-phase2-propertyplus
    girgis-cityscape-awanmasr
    alamalmal-community-vision
    masrtimes-jamila-25pct
    5seyasa-regional-partnerships
    awanmasr-uae-delegation-jura
    masrtimes-egypt-economic-outlook
    onemsr-egypt-economic-outlook
  )
  mkdir -p "$PUBLIC/assets/news/covers"
  local manifest_new existing
  manifest_new="$(mktemp)"
  existing="$ROOT/server/lib/newsCoverManifest.json"

  printf '{' >"$manifest_new"
  local idx first=1
  for idx in "${!slugs[@]}"; do
    local slug="${slugs[$idx]}"
    local n=$((idx + 1)) url ext dest pub
    url=$(jq -r --argjson n "$n" '.news[] | select(.n == $n) | .og_image' "$MEDIA_JSON")
    if [[ -z "$url" || "$url" == "null" ]]; then
      fail "news og_image n=$n ($slug)"
      continue
    fi
    ext=$(ext_from_url "$url")
    dest="$PUBLIC/assets/news/covers/${slug}${ext}"
    pub="/assets/news/covers/${slug}${ext}"
    if download_url "$url" "$dest"; then
      mark_created "$dest"
      if ((first)); then first=0; else printf ',' >>"$manifest_new"; fi
      printf '\n  "%s": "%s"' "$slug" "$pub" >>"$manifest_new"
    else
      fail "download news cover $slug"
    fi
  done
  printf '\n}\n' >>"$manifest_new"

  if [[ -f "$existing" ]]; then
    jq -s '.[0] * .[1]' "$existing" "$manifest_new" >"${existing}.tmp"
    mv "${existing}.tmp" "$existing"
  else
    cp "$manifest_new" "$existing"
  fi
  rm -f "$manifest_new"
}

process_interview_thumbs() {
  [[ -f "$MEDIA_JSON" ]] || return 0
  mkdir -p "$PUBLIC/assets/interviews"
  local count i
  count=$(jq '.videos | length' "$MEDIA_JSON")
  for ((i = 0; i < count; i++)); do
    local url embed base ext dest
    embed=$(jq -r ".videos[$i].embed_id // empty" "$MEDIA_JSON")
    url=$(jq -r ".videos[$i].og_image // .videos[$i].thumbnail // empty" "$MEDIA_JSON")
    if [[ -z "$url" ]]; then
      fail "interview thumb missing for video index $i"
      continue
    fi
    if [[ -n "$embed" ]]; then base="youtube-${embed}"; else base=$(printf 'interview-%02d' $((i + 1))); fi
    ext=$(ext_from_url "$url")
    dest="$PUBLIC/assets/interviews/${base}${ext}"
    if download_url "$url" "$dest"; then
      mark_created "$dest"
    else
      fail "download interview thumb $base"
    fi
  done
}

write_gallery_manifest() {
  local out="$ROOT/client/src/config/galleryManifest.json"
  mkdir -p "$(dirname "$out")"
  local interior_json exterior_json night_json jamila_json
  interior_json=$(printf '%s\n' "${GALLERY_MANIFEST_INTERIOR[@]:-}" | sed '/^$/d' | jq -R . | jq -s .)
  exterior_json=$(printf '%s\n' "${GALLERY_MANIFEST_EXTERIOR[@]:-}" | sed '/^$/d' | jq -R . | jq -s .)
  night_json=$(printf '%s\n' "${GALLERY_MANIFEST_EXTERIOR_NIGHT[@]:-}" | sed '/^$/d' | jq -R . | jq -s .)
  jamila_json=$(printf '%s\n' "${GALLERY_MANIFEST_JAMILA[@]:-}" | sed '/^$/d' | jq -R . | jq -s .)
  jq -n \
    --argjson interior "$interior_json" \
    --argjson exterior "$exterior_json" \
    --argjson exteriorNight "$night_json" \
    --argjson jamilaNew "$jamila_json" \
    '{
      jura: { interior: $interior, exterior: $exterior, exteriorNight: $exteriorNight },
      jamila: { galleryNew: $jamilaNew }
    }' >"$out"
  log "Wrote $out"
}

print_summary() {
  echo ""
  echo "========== SUMMARY =========="
  echo "Files touched this run: ${#CREATED_FILES[@]}"
  local dirs=(
    "$PUBLIC/brand"
    "$PUBLIC/assets/brand"
    "$PUBLIC/assets/projects/jura"
    "$PUBLIC/assets/projects/jamila"
    "$PUBLIC/assets/news/covers"
    "$PUBLIC/assets/interviews"
    "$PUBLIC/downloads"
    "$PUBLIC"
  )
  for d in "${dirs[@]}"; do
    [[ -d "$d" ]] || continue
    echo "--- du -sh $d ---"
    du -sh "$d"
  done

  echo "--- Brochure sizes ---"
  for f in "$PUBLIC/downloads/jura-brochure.pdf" "$PUBLIC/downloads/jamila-brochure.pdf"; do
    [[ -f "$f" ]] && ls -lh "$f" || echo "(missing) $f"
  done

  echo "--- Video sizes ---"
  for f in \
    "$PUBLIC/assets/projects/jura/tour-360.mp4" \
    "$PUBLIC/assets/projects/jamila/tour-360.mp4" \
    "$PUBLIC/assets/projects/jura/construction-oct-2026.mp4" \
    "$PUBLIC/assets/projects/jamila/construction-oct-2026.mp4"; do
    [[ -f "$f" ]] && ls -lh "$f" || echo "(missing) $f"
  done

  echo "--- Gallery counts ---"
  echo "jura interior: ${#GALLERY_MANIFEST_INTERIOR[@]}"
  echo "jura exterior: ${#GALLERY_MANIFEST_EXTERIOR[@]} (night: ${#GALLERY_MANIFEST_EXTERIOR_NIGHT[@]})"
  echo "jamila new: ${#GALLERY_MANIFEST_JAMILA[@]}"
  echo "jamila construction photos: $(find "$PUBLIC/assets/projects/jamila/construction-oct-2026" -name '*.webp' 2>/dev/null | wc -l)"

  if ((${#FAILURES[@]})); then
    echo "--- FAILURES (${#FAILURES[@]}) ---"
    printf '  %s\n' "${FAILURES[@]}"
  else
    echo "--- No failures ---"
  fi
}

main() {
  ensure_deps
  wait_for_logos
  wait_for_parts
  mkdir -p "$PUBLIC"

  process_logos
  process_company_profile
  process_home_cards
  process_jura_logo
  process_brochures
  process_videos
  process_galleries
  process_jamila_construction_photos
  process_news_covers
  process_interview_thumbs
  write_gallery_manifest
  print_summary

  ((${#FAILURES[@]})) && exit 1 || exit 0
}

main "$@"