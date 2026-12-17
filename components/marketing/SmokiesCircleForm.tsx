"use client";

import { useEffect, useRef } from "react";

/** The owner's Akia "Smokies Circle" marketing opt-in form (Vacay only). */
const FORM_SRC = "https://sys.akia.ai/forms/acfaf5a3-e159-4bfa-b483-3c977fd81588/embed";

/**
 * Akia's embed script puts its form (an iframe) right where the <script> tag sits, using
 * document.currentScript. A normal next/script would land at the end of <body>, so the script is
 * added inside this box instead, and the form appears here.
 */
export function SmokiesCircleForm() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || el.querySelector("script, iframe")) return;
    const script = document.createElement("script");
    script.src = FORM_SRC;
    script.async = true;
    el.appendChild(script);
    return () => {
      el.replaceChildren();
    };
  }, []);

  return <div ref={box} className="min-h-[200px] w-full" aria-label="Smokies Circle sign-up form" />;
}
