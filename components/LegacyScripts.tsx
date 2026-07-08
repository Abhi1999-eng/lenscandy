"use client";

import { useEffect } from "react";

const legacyScripts = [
  "/assets/js/jquery-3.7.1.min.js",
  "/assets/js/bootstrap.bundle.min.js",
  "/assets/js/swiper-bundle.min.js",
  "/assets/js/jquery.magnific-popup.min.js",
  "/assets/js/main.js",
];

export default function LegacyScripts() {
  useEffect(() => {
    let cancelled = false;
    const appendedScripts: HTMLScriptElement[] = [];

    const loadScript = (src: string) =>
      new Promise<void>((resolve, reject) => {
        const existing = document.querySelector<HTMLScriptElement>(
          `script[src="${src}"]`,
        );

        if (existing?.dataset.loaded === "true") {
          resolve();
          return;
        }

        const script = existing ?? document.createElement("script");
        script.src = src;
        script.async = false;
        script.dataset.legacyScript = "true";
        script.onload = () => {
          script.dataset.loaded = "true";
          resolve();
        };
        script.onerror = () => reject(new Error(`Failed to load ${src}`));

        if (!existing) {
          appendedScripts.push(script);
          document.body.appendChild(script);
        }
      });

    legacyScripts.reduce(
      (chain, src) =>
        chain.then(() => {
          if (cancelled) {
            return;
          }

          return loadScript(src);
        }),
      Promise.resolve(),
    );

    return () => {
      cancelled = true;
      appendedScripts.forEach((script) => script.remove());
    };
  }, []);

  return null;
}
