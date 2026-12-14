import { useEffect, useState } from "react";
import { ArrowUp } from "./Glyphs";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
      aria-label="Voltar ao topo"
      data-analytics="back_to_top"
      className={`fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-[8px] border border-line-strong bg-surface-2 text-ink shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-opacity duration-200 hover:border-accent hover:text-accent ${
        visible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
