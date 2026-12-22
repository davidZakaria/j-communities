import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, site } from "../config/site";

function setMeta(attr: "name" | "property", key: string, content: string) {
  const selector = attr === "property" ? `meta[property="${key}"]` : `meta[name="${key}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setTitle(title: string) {
  document.title = title;
}

export function DocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/projects/") || pathname.startsWith("/news")) {
      return;
    }
    if (pathname !== "/") {
      return;
    }

    const path = "";
    const canonical = `${site.origin}${path}`;
    const title = site.homeTitle;
    const description = site.description;
    const ogImage = absoluteUrl(site.ogImagePath);

    setTitle(title);
    setMeta("name", "robots", "index, follow, max-image-preview:large");
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:image", ogImage);
    setMeta("property", "og:image:width", String(site.ogImageWidth));
    setMeta("property", "og:image:height", String(site.ogImageHeight));
    setMeta("property", "og:image:alt", site.ogImageAlt);
    setMeta("property", "og:site_name", site.name);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", ogImage);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const id = "jsonld-organization";
    let script = document.getElementById(id) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      document.head.appendChild(script);
    }
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: site.name,
      url: site.origin,
      logo: absoluteUrl(site.logoPath),
      image: [
        absoluteUrl(site.ogImagePath),
        absoluteUrl("/assets/projects/jura/gallery-exterior/exterior-08.webp"),
        absoluteUrl("/assets/projects/jamila/gallery-new/render-33.webp"),
      ],
      telephone: site.telephone,
      contactPoint: [
        { "@type": "ContactPoint", telephone: site.hotline, contactType: "customer service", areaServed: "EG" },
        { "@type": "ContactPoint", telephone: site.telephone, contactType: "customer service", areaServed: "EG" },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Concord Plaza Mall, 2nd Floor, Office 204, South 90th Street, 5th Settlement",
        addressLocality: "New Cairo",
        addressCountry: "Egypt",
      },
      founder: {
        "@type": "Person",
        name: "Eng. Girgis Youssef",
        jobTitle: "Chairman & CEO",
      },
      member: {
        "@type": "Person",
        name: "Eng. Girgis Youssef",
        jobTitle: "Chairman & CEO",
      },
      sameAs: [site.social.facebook, site.social.instagram, site.social.linkedin, site.social.youtube],
    });

    const listId = "jsonld-projects";
    let list = document.getElementById(listId) as HTMLScriptElement | null;
    if (!list) {
      list = document.createElement("script");
      list.id = listId;
      list.type = "application/ld+json";
      document.head.appendChild(list);
    }
    list.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "J Communities Projects",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Jamila North Coast",
          url: absoluteUrl("/projects/jamila"),
          image: absoluteUrl("/assets/projects/jamila/gallery-new/render-33.webp"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Jura Sokhna",
          url: absoluteUrl("/projects/jura-sokhna"),
          image: absoluteUrl("/assets/projects/jura/gallery-exterior/exterior-08.webp"),
        },
        { "@type": "ListItem", position: 3, name: "Green Avenue", url: absoluteUrl("/#projects") },
        { "@type": "ListItem", position: 4, name: "Genesis Tower", url: absoluteUrl("/#projects") },
      ],
    });

    const webId = "jsonld-website";
    let web = document.getElementById(webId) as HTMLScriptElement | null;
    if (!web) {
      web = document.createElement("script");
      web.id = webId;
      web.type = "application/ld+json";
      document.head.appendChild(web);
    }
    web.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.name,
      alternateName: site.websiteAlternateNames,
      url: absoluteUrl("/"),
      publisher: { "@type": "Organization", name: site.name },
    });
  }, [pathname]);

  return null;
}