import { useEffect } from "react";

export interface DocumentHead {
  title: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
  canonical?: string;
}

const BASE_TITLE = "From Zero to Upwork Income — Claude Edition";
const BASE_DESCRIPTION =
  "A 61-lesson interactive course on using Claude as your unfair advantage on Upwork.";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement("meta");
    const m = selector.match(/^meta\[(name|property)="([^"]+)"\]$/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function useDocumentHead(head: DocumentHead | null | undefined) {
  useEffect(() => {
    if (!head) return;
    const previousTitle = document.title;

    const title = head.title === BASE_TITLE ? head.title : `${head.title} · Zero to Upwork`;
    document.title = title;

    const description = head.description ?? BASE_DESCRIPTION;
    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", head.ogTitle ?? head.title);
    setMeta('meta[property="og:description"]', "content", head.ogDescription ?? description);
    setMeta('meta[property="og:type"]', "content", head.ogType ?? "website");
    setMeta('meta[name="twitter:title"]', "content", head.ogTitle ?? head.title);
    setMeta('meta[name="twitter:description"]', "content", head.ogDescription ?? description);

    if (head.canonical) {
      setLink("canonical", head.canonical);
    }

    return () => {
      document.title = previousTitle;
    };
  }, [
    head?.title,
    head?.description,
    head?.ogTitle,
    head?.ogDescription,
    head?.ogType,
    head?.canonical,
  ]);
}
