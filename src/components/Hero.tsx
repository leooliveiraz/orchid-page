import { useDownloadLinks } from "../hooks/useDownloadLinks";
import { track } from "../utils/track";
import { ArrowDown, Check } from "./Glyphs";

export default function Hero() {
  const { os, links } = useDownloadLinks();

  const primaryHref =
    os === "windows" ? links.windows : os === "linux" ? links.deb : "#download";
  const primaryLabel =
    os === "windows"
      ? "Baixar para Windows"
      : os === "linux"
        ? "Baixar para Linux"
        : "Baixar Orchid Git";
  const primaryDetail =
    os === "windows"
      ? `.exe · instalador · ${links.version}`
      : os === "linux"
        ? `.deb · Debian e Ubuntu · ${links.version}`
        : `Windows e Linux · ${links.version}`;

  return (
    <section
      id="top"
      data-analytics-section="hero"
      className="relative border-b border-line pt-28 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 pb-14 sm:px-8 sm:pb-16 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)] lg:gap-10 lg:pb-20">
        <div className="min-w-0">
          <h1 className="max-w-[13ch] text-balance text-[2.5rem] font-black leading-[1.05] tracking-[-0.03em] text-ink sm:text-[3.25rem] lg:text-[3.55rem]">
            O Git faz sentido quando você pode ver.
          </h1>
          <p className="mt-6 max-w-[50ch] text-pretty text-base leading-relaxed text-muted sm:text-[17px]">
            Cansado de brigar com o terminal? O Orchid Git transforma commits, merges,
            rebases e cherry-picks em uma experiência visual, simples e intuitiva.{" "}
            <strong className="font-medium text-ink">
              Menos comandos. Mais foco no que realmente importa.
            </strong>
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={primaryHref}
              onClick={() =>
                track("download_click", {
                  platform: os ?? "desconhecido",
                  os: os ?? "desconhecido",
                  recommended: os !== null,
                  version: links.version,
                  source: "hero",
                })
              }
              data-analytics="hero_cta_download"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[6px] bg-accent px-6 text-base font-medium text-accent-ink transition-colors hover:bg-accent-strong"
            >
              {primaryLabel}
              <ArrowDown className="h-[18px] w-[18px]" />
            </a>
            <a
              href="#telas"
              data-analytics="hero_cta_screenshots"
              className="inline-flex h-12 items-center justify-center rounded-[6px] border border-line-strong bg-surface px-5 text-base font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-2"
            >
              Ver a interface
            </a>
          </div>
          <p className="mt-3 font-mono text-xs text-muted">{primaryDetail}</p>

          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {[
              "Windows & Linux",
              "Rebase interativo",
              "Cherry-pick múltiplo",
              "100% gratuito",
            ].map(
              (item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-accent" />
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>

        <figure className="relative min-w-0">
          <div className="overflow-hidden rounded-[12px] border border-line-strong bg-surface shadow-[0_32px_80px_-32px_rgba(0,0,0,0.85)]">
            <div
              aria-hidden="true"
              className="flex items-center justify-between gap-3 border-b border-line bg-surface-2 px-3.5 py-2.5"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                  <span className="h-2.5 w-2.5 rounded-full bg-warning" />
                  <span className="h-2.5 w-2.5 rounded-full bg-success" />
                </div>
                <span className="h-4 w-px shrink-0 bg-line" />
                <img
                  src="/images/logo-128.png"
                  alt=""
                  width={16}
                  height={16}
                  className="h-4 w-4 shrink-0 rounded-[3px]"
                />
                <span className="shrink-0 text-xs font-semibold text-ink">Orchid Git</span>
                <span className="hidden truncate font-mono text-xs text-muted sm:inline">
                  — meu-projeto-incrivel
                </span>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 rounded-[4px] border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-ink">
                <svg
                  viewBox="0 0 24 24"
                  className="h-3 w-3 text-accent"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="6" cy="5" r="2" />
                  <circle cx="6" cy="19" r="2" />
                  <circle cx="18" cy="8" r="2" />
                  <path d="M6 7v10M18 10c0 4-4 5-10 5" />
                </svg>
                main
              </span>
            </div>
            <picture>
              <source
                type="image/webp"
                srcSet="/images/screenshots/graph-800.webp 800w, /images/screenshots/graph-1600.webp 1600w"
                sizes="(min-width: 1024px) 660px, 100vw"
              />
              <img
                src="/images/screenshots/graph.png"
                alt="Janela do Orchid Git mostrando o grafo de commits com branches, tags e o histórico do repositório"
                width={2142}
                height={1298}
                fetchPriority="high"
                decoding="async"
                className="block w-full"
              />
            </picture>
          </div>
          <figcaption className="mt-3 font-mono text-xs text-muted">
            captura real do app · grafo de commits · repositório de demonstração
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
