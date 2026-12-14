import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToId } from "../utils/scroll";
import { Close, Menu } from "./Glyphs";

const links = [
  { label: "Recursos", to: "/#recursos" },
  { label: "Fluxo", to: "/#fluxo" },
  { label: "Por dentro", to: "/#telas" },
  { label: "Download", to: "/#download" },
];

const pageLinks = [{ label: "Sobre", to: "/sobre" }];

function OrchidMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <img
      src="/images/logo-128.png"
      alt=""
      width={32}
      height={32}
      className={`${className} rounded-[6px]`}
    />
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 8);

      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);

      if (!onHome) {
        setActive("");
        return;
      }

      const threshold = scrollY + 140;
      let current = "";
      for (const link of links) {
        const id = link.to.split("#")[1];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= threshold) current = link.to;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const handleNav = (to: string) => {
    setOpen(false);
    const id = to.split("#")[1];
    if (id) requestAnimationFrame(() => scrollToId(id));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? "border-b border-line bg-canvas"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div
        className="absolute inset-x-0 top-0 h-0.5 origin-left bg-accent"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />
      <nav
        aria-label="Navegação principal"
        className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-5 sm:px-8"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5"
          onClick={() => handleNav("/#top")}
          data-analytics="nav_logo"
        >
          <OrchidMark />
          <span className="text-[17px] font-bold tracking-[-0.01em] text-ink">
            Orchid <span className="text-accent">Git</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const isActive = active === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => handleNav(link.to)}
                aria-current={isActive ? "true" : undefined}
                data-analytics={`nav_${link.to.split("#")[1]}`}
                className={`relative py-1 text-sm transition-colors ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-accent" />
                )}
              </Link>
            );
          })}
          {pageLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={pathname === link.to ? "page" : undefined}
              data-analytics={`nav_${link.to.replace(/\//g, "")}`}
              className={`relative py-1 text-sm transition-colors ${
                pathname === link.to ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {link.label}
              {pathname === link.to && (
                <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-accent" />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center lg:flex">
          <Link
            to="/#download"
            onClick={() => handleNav("/#download")}
            data-analytics="nav_cta_download"
            className="inline-flex h-9 items-center rounded-[6px] bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Baixar grátis
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          data-analytics="nav_mobile_toggle"
          className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-line-strong bg-surface text-ink transition-colors hover:bg-surface-2 lg:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          className="menu-enter border-t border-line bg-surface lg:hidden"
        >
          <div className="mx-auto flex w-full max-w-[1200px] flex-col px-5 py-3 sm:px-8">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => handleNav(link.to)}
                aria-current={active === link.to ? "true" : undefined}
                data-analytics={`nav_${link.to.split("#")[1]}`}
                className={`border-b border-line py-3 text-sm ${
                  active === link.to ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            {pageLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                aria-current={pathname === link.to ? "page" : undefined}
                data-analytics={`nav_${link.to.replace(/\//g, "")}`}
                className={`border-b border-line py-3 text-sm ${
                  pathname === link.to ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/#download"
              onClick={() => handleNav("/#download")}
              data-analytics="nav_cta_download"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-[6px] bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
            >
              Baixar grátis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
