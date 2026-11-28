import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "@/config/site";
import { getMeta } from "./meta";

const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

/** Keeps <title>, description and canonical in sync on client-side navigation. */
const Seo = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const m = getMeta(pathname);
    document.title = m.title;
    setMeta('meta[name="description"]', "content", m.description);
    setMeta('meta[property="og:title"]', "content", m.title);
    setMeta('meta[property="og:description"]', "content", m.description);
    const url = SITE.url + (m.path === "/" ? "/" : m.path);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
};

export default Seo;
