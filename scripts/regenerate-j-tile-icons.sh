#!/usr/bin/env bash
# Regenerate J-tile favicons/OG/schema assets from JPEG bounds (connected-component detect).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PUBLIC="$ROOT/client/public"
SRC="${JC_DOWNLOADS:-/tmp/jc-downloads}/logos"
IM=convert
command -v magick >/dev/null && IM=magick

JPEG=$(find "$SRC" -maxdepth 1 -iname '*communities logo.jpeg' -print -quit)
if [[ -z "$JPEG" ]]; then
  echo "Missing J Communities logo.jpeg under $SRC" >&2
  exit 1
fi

WORK="$PUBLIC/assets/brand"
mkdir -p "$WORK"
TMP_FULL="$WORK/.j-tile-source.png"
TMP_CROP="$WORK/.j-tile-crop.png"
TMP_SQ="$WORK/.j-tile-square.png"

"$IM" "$JPEG" -auto-orient "$TMP_FULL"

BBOX=$("$IM" "$TMP_FULL" -colorspace Gray -threshold 50% \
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

if [[ -z "$BBOX" ]]; then
  echo "Could not detect J tile bounding box in $JPEG" >&2
  exit 1
fi

# Inside the loose bbox, drop the divider strip + TM marker outside the gray square.
"$IM" "$TMP_FULL" -crop "$BBOX" +repage \
  -gravity East -chop 55x0 -gravity North -chop 0x35 +repage "$TMP_CROP"

BG=$("$IM" "$TMP_CROP" -format '%[pixel:p{0,0}]' info:)
W=$("$IM" -format '%w' "$TMP_CROP" info:)
H=$("$IM" -format '%h' "$TMP_CROP" info:)
S=$((W > H ? W : H))
"$IM" "$TMP_CROP" -background "$BG" -gravity center -extent "${S}x${S}" -resize 512x512! "$TMP_SQ"

"$IM" "$TMP_SQ" -quality 88 "$WORK/j-tile.webp"
cp "$TMP_SQ" "$WORK/j-tile-square.png"

for size in 16 32 48 180 192 256 512; do
  "$IM" "$TMP_SQ" -resize "${size}x${size}!" "$PUBLIC/.fav-${size}.png"
done
mv "$PUBLIC/.fav-180.png" "$PUBLIC/apple-touch-icon.png"
mv "$PUBLIC/.fav-192.png" "$PUBLIC/favicon-192.png"
mv "$PUBLIC/.fav-512.png" "$PUBLIC/favicon-512.png"
"$IM" "$PUBLIC/.fav-16.png" "$PUBLIC/.fav-32.png" "$PUBLIC/.fav-48.png" \
  "$PUBLIC/favicon-192.png" "$PUBLIC/.fav-256.png" "$PUBLIC/favicon.ico"
rm -f "$PUBLIC/.fav-"*.png

B64=$(base64 -w0 "$WORK/j-tile.webp")
cat >"$PUBLIC/favicon.svg" <<SVG
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="J Communities">
  <image href="data:image/webp;base64,${B64}" width="512" height="512"/>
</svg>
SVG

"$IM" "$TMP_SQ" -background "$BG" -gravity center -resize 560x560 -extent 1200x630 \
  -quality 85 "$PUBLIC/og-image.webp"

rm -f "$TMP_FULL" "$TMP_CROP"
echo "Regenerated j-tile + favicons (bbox ${BBOX}, square ${S}px)"