"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StickyAnalyzer.module.css";

type Props = { slug: string; label: string; alternative: string; question: string };

function buttonVersion() {
  const key = "pt-sticky-copy-v1";
  const pick = crypto.getRandomValues(new Uint8Array(1))[0] < 128 ? "a" : "b";
  try {
    const saved = sessionStorage.getItem(key);
    if (saved === "a" || saved === "b") return saved;
    sessionStorage.setItem(key,pick);
  } catch {
    // Storage may be disabled. Keep the same version for this page view.
  }
  return pick;
}

const app = "https://app.pettranslator.ai";
function optedOut() {
  return navigator.doNotTrack === "1" || (navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl;
}

export default function StickyAnalyzer({ slug, label: original, alternative, question }: Props) {
  const [closed, setClosed] = useState(false);
  const bar = useRef<HTMLElement>(null);

  const [visit,setVisit] = useState<{query:string;variant:string}|null>(null);
  const article = "article=" + encodeURIComponent(slug);
  useEffect(() => {
    let sent = false;
    function recordView() {
      if (sent || document.visibilityState !== "visible") return;
      sent = true;
      if (optedOut()) {
        setVisit({query:"",variant:"off"});
        return;
      }
      if (!crypto.randomUUID) return;
      const variant = buttonVersion();
      const query = article + "&variant=" + variant + "&view=" + crypto.randomUUID();
      setVisit({query,variant});
      if (location.origin !== "https://pettranslator.ai" && location.origin !== "https://www.pettranslator.ai") return;
      void fetch(app + "/api/blog-view?" + query, {
        method:"POST", mode:"no-cors", credentials:"omit", keepalive:true, referrerPolicy:"strict-origin"
      }).catch(()=>{});
    }
    const frame = requestAnimationFrame(recordView);
    document.addEventListener("visibilitychange", recordView);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", recordView);
    };
  }, [article]);

  // Reserve room for the last link and for keyboard or anchor navigation.
  useEffect(() => {
    const element = bar.current;
    if (!element || closed) return;
    const root = document.documentElement;
    const resize = new ResizeObserver(() => {
      root.style.setProperty("--analyzer-space", element.offsetHeight + "px");
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      root.style.removeProperty("--analyzer-space");
    };
  }, [closed]);

  const label = visit?.variant === "b" ? alternative : original;
  if (closed) return null;
  return (
    <aside className={styles.bar} aria-label="Try the photo analyzer" ref={bar} data-nosnippet="">
      <div className={styles.row}>
        <p className={styles.prompt}>{question}</p>
        <a className={styles.action} href={visit?.variant==="off" ? app+"/analyze" : app+"/api/blog-click?"+(visit?.query ?? article)}
          target="_blank" rel="noopener noreferrer"
          onClick={() => {
            if (optedOut()) return;
            const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
            analytics.gtag?.("event", "blog_sticky_analyzer_click", { article_slug: slug, link_text: label, button_version: visit?.variant ?? "legacy" });
          }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M3 6.5h4l2-3h6l2 3h4a1.5 1.5 0 0 1 1.5 1.5v11a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 19V8A1.5 1.5 0 0 1 3 6.5Z"/>
            <circle cx="12" cy="13" r="4.2"/>
          </svg>
          {label} <span aria-hidden="true">→</span>
        </a>
        <button className={styles.dismiss} type="button" onClick={() => setClosed(true)} aria-label="Dismiss photo analyzer">
          <svg width="18" height="18" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="m4 4 12 12M4 16 16 4"/>
          </svg>
        </button>
      </div>
    </aside>
  );
}
