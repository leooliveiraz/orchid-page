import type { ComponentType } from "react";
import { DebianIcon, FedoraIcon, WindowsIcon, type IconProps } from "./Icons";
import { ArrowDown } from "./Glyphs";
import { useDownloadLinks, type PlatformOS } from "../hooks/useDownloadLinks";
import { track } from "../utils/track";
import type { DownloadLinks } from "../utils/releases";

type DownloadKey = keyof Pick<DownloadLinks, "windows" | "deb" | "rpm">;

type Platform = {
  key: DownloadKey;
  name: string;
  detail: string;
  os: PlatformOS;
  icon: ComponentType<IconProps>;
};

const platforms: Platform[] = [
  {
    key: "windows",
    name: "Windows",
    detail: ".exe · instalador",
    os: "windows",
    icon: WindowsIcon,
  },
  {
    key: "deb",
    name: "Linux · deb",
    detail: "Debian, Ubuntu e derivados",
    os: "linux",
    icon: DebianIcon,
  },
  {
    key: "rpm",
    name: "Linux · rpm",
    detail: "Fedora, RHEL e derivados",
    os: "linux",
    icon: FedoraIcon,
  },
];

export default function Download() {
  const { os, links } = useDownloadLinks();

  const orderedPlatforms = os
    ? [...platforms].sort((a, b) => Number(b.os === os) - Number(a.os === os))
    : platforms;

  const isRecommended = (p: Platform) => {
    if (os === null || p.os !== os) return false;
    if (os === "linux") return p.key === "deb";
    return true;
  };

  return (
    <section
      id="download"
      data-analytics-section="download"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-[12px] border border-line-strong bg-surface lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
          <div className="border-b border-line p-7 sm:p-10 lg:border-b-0 lg:border-r">
            <h2 className="max-w-md text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              Abra o seu repositório no Orchid Git.
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
              Grátis, sem conta e funciona offline. Escolha o instalador do seu sistema —
              você sempre baixa a versão mais recente.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6">
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Versão
                </dt>
                <dd className="mt-1 font-mono text-sm text-ink">{links.version}</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Plataformas
                </dt>
                <dd className="mt-1 text-sm text-ink">Windows e Linux</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Conta
                </dt>
                <dd className="mt-1 text-sm text-ink">Nenhuma</dd>
              </div>
              <div>
                <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                  Custo
                </dt>
                <dd className="mt-1 text-sm text-ink">Grátis</dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col gap-3 p-7 sm:p-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Escolha o instalador
            </p>
            {orderedPlatforms.map((p) => {
              const Icon = p.icon;
              const recommended = isRecommended(p);
              return (
                <a
                  key={p.key}
                  href={links[p.key]}
                  onClick={() =>
                    track("download_click", {
                      platform: p.name,
                      os: p.os,
                      recommended,
                      version: links.version,
                      source: "download_section",
                    })
                  }
                  className={`group flex items-center gap-4 rounded-[8px] border px-4 py-4 transition-colors ${
                    recommended
                      ? "border-accent bg-accent-soft"
                      : "border-line bg-surface-2 hover:border-line-strong hover:bg-surface-3"
                  }`}
                >
                  <Icon className="h-6 w-6 shrink-0 text-ink" />
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2 text-sm font-bold text-ink">
                      {p.name}
                      {recommended && (
                        <span className="rounded-[4px] border border-accent/40 px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-accent">
                          Para você
                        </span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-muted">{p.detail}</span>
                  </span>
                  <ArrowDown className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>
              );
            })}
            <p className="mt-1 text-xs leading-relaxed text-muted">
              Sem cartão de crédito e sem cadastro. Os arquivos são servidos por
              downloads.orchidgit.com.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
