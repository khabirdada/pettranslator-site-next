"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./StickyAnalyzer.module.css";

type Props = { slug: string; label: string; question: string };

export default function StickyAnalyzer({ slug, label, question }: Props) {
  const [closed, setClosed] = useState(false);
  const bar = useRef<HTMLElement>(null);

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

  if (closed) return null;
  return (
    <aside className={styles.bar} aria-label="Try the photo analyzer" ref={bar} data-nosnippet="">
      <div className={styles.row}>
        <p className={styles.prompt}>{question}</p>
        <a className={styles.action} href={`https://app.pettranslator.ai/api/blog-click?article=${encodeURIComponent(slug)}`}
          target="_blank" rel="noopener noreferrer"
          onClick={() => {
            const analytics = window as Window & { gtag?: (...args: unknown[]) => void };
            analytics.gtag?.("event", "blog_sticky_analyzer_click", { article_slug: slug, link_text: label });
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
