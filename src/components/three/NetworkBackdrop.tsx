"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { useWebGL } from "@/lib/webgl";

const NetworkScene = dynamic(() => import("./NetworkScene"), { ssr: false });

/** Drop inside a `relative isolate` section; renders the 3D network behind its content. */
export function NetworkBackdrop() {
  const webgl = useWebGL();
  const anchor = useRef<HTMLDivElement>(null);
  const section = useRef<HTMLElement | null>(null);
  useEffect(() => {
    section.current = anchor.current?.parentElement ?? null;
  }, []);
  return (
    <div ref={anchor} aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {webgl && <NetworkScene eventSource={section} />}
    </div>
  );
}
