import { useEffect, useState } from "react";
import { fetchDownloadLinks, staticLinks, type DownloadLinks } from "../utils/releases";

export const FALLBACK_VERSION = "v0.9.17";

export type PlatformOS = "windows" | "linux";

export function detectOS(): PlatformOS | null {
  if (typeof navigator === "undefined") return null;
  const ua = `${navigator.userAgent} ${navigator.platform ?? ""}`.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("linux") || ua.includes("x11")) return "linux";
  return null;
}

export function useDownloadLinks() {
  const [os, setOs] = useState<PlatformOS | null>(null);
  const [links, setLinks] = useState<DownloadLinks>(() => staticLinks(FALLBACK_VERSION));

  useEffect(() => {
    let active = true;
    setOs(detectOS());
    const controller = new AbortController();
    fetchDownloadLinks(controller.signal)
      .then((resolved) => {
        if (active && resolved) setLinks(resolved);
      })
      .catch(() => {});
    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  return { os, links };
}
