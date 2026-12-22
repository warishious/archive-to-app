import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";

import polishCss from "../studio/polish.css?url";
import redesignCss from "../studio/redesign.css?url";
import studioCss from "../studio/studio.css?url";
import { ReportingDateFilter } from "../studio/reporting-date-filter";
import { STUDIO_SHELL } from "../studio/shell";

const ENGINE_SRC = "/studio/engine.js?v=11";
const ROOT_ID = "studio-root";

declare global {
  interface Window {
    __studioLoaded?: boolean;
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vigorant Studio — Marketing workspace for dental clinics" },
      {
        name: "description",
        content: "SEO, content, planning and brand tools for dental and orthodontic clinics. AI drafts, people approve.",
      },
      { property: "og:title", content: "Vigorant Studio — Marketing workspace for dental clinics" },
      {
        property: "og:description",
        content: "SEO, content, planning and brand tools for dental and orthodontic clinics. AI drafts, people approve.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: studioCss },
      { rel: "stylesheet", href: polishCss },
      { rel: "stylesheet", href: redesignCss },
    ],
  }),
  component: Index,
});

function Index() {
  useEffect(() => {
    let root = document.getElementById(ROOT_ID);
    if (!root) {
      root = document.createElement("div");
      root.id = ROOT_ID;
      root.innerHTML = STUDIO_SHELL;
      document.body.appendChild(root);
    }
    root.hidden = false;

    if (!window.__studioLoaded) {
      window.__studioLoaded = true;
      const script = document.createElement("script");
      script.src = ENGINE_SRC;
      document.body.appendChild(script);
    }

    return () => {
      const element = document.getElementById(ROOT_ID);
      if (element) element.hidden = true;
    };
  }, []);

  return <><ReportingDateFilter /><noscript>Vigorant Studio needs JavaScript to run.</noscript></>;
}
