import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string;
  canonical?: string;
  ogImage?: string;
}

const BASE_URL = "https://www.apexoramedicalbilling.com";
const DEFAULT_IMAGE = "https://i.ibb.co/KjqgY0J2/Whats-App-Image-2026-04-05-at-10-26-17-PM.jpg";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    const [attrName, attrVal] = selector.replace("meta[", "").replace("]", "").split('="');
    el.setAttribute(attrName, attrVal.replace('"', ""));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

export function useSEO({ title, description, keywords, canonical, ogImage }: SEOProps) {
  useEffect(() => {
    const fullTitle = `${title} | Apexora Medical Billing`;
    document.title = fullTitle;

    const image = ogImage || DEFAULT_IMAGE;
    const url = canonical ? `${BASE_URL}${canonical}` : BASE_URL;

    // Standard
    setMeta('meta[name="description"]', "content", description);
    if (keywords) setMeta('meta[name="keywords"]', "content", keywords);

    // Open Graph
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[property="og:image"]', "content", image);

    // Twitter
    setMeta('meta[name="twitter:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:description"]', "content", description);
    setMeta('meta[name="twitter:image"]', "content", image);

    // Canonical
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", url);
  }, [title, description, keywords, canonical, ogImage]);
}
