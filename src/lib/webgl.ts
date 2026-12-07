"use client";

import { useSyncExternalStore } from "react";

let cache: boolean | undefined;
function hasWebGL() {
  if (cache === undefined) {
    try {
      const c = document.createElement("canvas");
      cache = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {
      cache = false;
    }
  }
  return cache;
}
const noopSubscribe = () => () => {};

/** True once on the client when WebGL is available; false during SSR. */
export function useWebGL() {
  return useSyncExternalStore(noopSubscribe, hasWebGL, () => false);
}
