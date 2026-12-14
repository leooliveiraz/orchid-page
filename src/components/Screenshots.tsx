import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { track } from "../utils/track";
import { ChevronLeft, ChevronRight, Close } from "./Glyphs";

const shots = [
  {
    slug: "changes",
    title: "Alterações e staging",
    desc: "Stage, unstage e commit com um clique — com diff, blame e histórico à mão.",
  },
  {
    slug: "commit",
    title: "Commit",
    desc: "Revise os arquivos staged e escreva a mensagem antes de commitar.",
  },
  {
    slug: "conflict",
    title: "Resolução de conflitos",
    desc: "Escolha Ours, Theirs ou Both bloco a bloco, em visão unificada ou 3-pane.",
  },
  {
    slug: "conflict-3pane",
    title: "Conflito lado a lado",
    desc: "Compare OURS, MERGED e THEIRS em três painéis e decida a resolução.",
  },
  {
    slug: "rebase",
    title: "Rebase interativo",
    desc: "Reordene commits e escolha pick, reword, squash, fixup ou drop.",
  },
  {
    slug: "cherry-pick",
    title: "Cherry-pick",
    desc: "Traga commits específicos para a branch atual pelo hash.",
  },
  {
    slug: "stash",
    title: "Stash",
    desc: "Guarde alterações temporariamente e recupere quando precisar.",
  },
  {
    slug: "metrics",
    title: "Métricas do repositório",
    desc: "Commits por mês, por autor e por período para enxergar o ritmo do time.",
  },
  {
    slug: "files",
    title: "Explorador de arquivos",
    desc: "Navegue pela árvore do projeto e abra qualquer arquivo sem sair do app.",
  },
  {
    slug: "settings",
    title: "Ajustes por repositório",
    desc: "Usuário, remoto e autenticação configurados no lugar certo.",
  },
];

const SHOT_WIDTH = 2142;
const SHOT_HEIGHT = 1298;

export default function Screenshots() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);
  const isOpen = openIndex !== null;

  const close = useCallback(() => setOpenIndex(null), []);
  const step = useCallback((dir: number) => {
    setOpenIndex((i) => (i === null ? i : (i + dir + shots.length) % shots.length));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const appRoot = document.getElementById("root");
    document.body.style.overflow = "hidden";
    appRoot?.setAttribute("inert", "");
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 0);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key === "ArrowRight") {
        step(1);
        return;
      }
      if (e.key === "ArrowLeft") {
        step(-1);
        return;
      }
      if (e.key === "Tab") {
        const root = dialogRef.current;
        if (!root) return;
        const focusables = Array.from(
          root.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      appRoot?.removeAttribute("inert");
      window.clearTimeout(focusTimer);
      lastFocused.current?.focus?.();
    };
  }, [isOpen, close, step]);

  const current = openIndex === null ? null : shots[openIndex];

  return (
    <section
      id="telas"
      data-analytics-section="telas"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
              Veja a interface do Orchid Git.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Capturas reais da aplicação em uso. Clique em qualquer tela para ampliar.
            </p>
          </div>
          <p className="font-mono text-xs text-muted">{shots.length} telas</p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {shots.map((shot, i) => (
            <figure
              key={shot.slug}
              className="group overflow-hidden rounded-[8px] border border-line bg-surface transition-colors hover:border-line-strong"
            >
              <button
                type="button"
                onClick={() => {
                  setOpenIndex(i);
                  track("screenshot_open", { title: shot.title, index: i });
                }}
                aria-label={`Ampliar imagem: ${shot.title}`}
                className="block w-full cursor-zoom-in"
              >
                <picture>
                  <source
                    type="image/webp"
                    srcSet={`/images/screenshots/${shot.slug}-800.webp 800w, /images/screenshots/${shot.slug}-1600.webp 1600w`}
                    sizes="(min-width: 640px) 560px, 100vw"
                  />
                  <img
                    src={`/images/screenshots/${shot.slug}.png`}
                    alt={shot.title}
                    width={SHOT_WIDTH}
                    height={SHOT_HEIGHT}
                    loading="lazy"
                    decoding="async"
                    className="block w-full border-b border-line"
                  />
                </picture>
              </button>
              <figcaption className="p-4">
                <p className="text-sm font-bold text-ink">{shot.title}</p>
                <p className="mt-1 text-[13px] leading-relaxed text-muted">{shot.desc}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {current &&
        createPortal(
          <div
            ref={dialogRef}
            className="overlay-enter fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            aria-describedby="lightbox-desc"
            onClick={close}
          >
          <button
            ref={closeBtnRef}
            type="button"
            onClick={() => {
              track("screenshot_close", { title: current.title, index: openIndex ?? 0 });
              close();
            }}
            aria-label="Fechar"
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-[8px] border border-line-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Close className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              track("screenshot_nav", { direction: "prev", title: current.title, index: openIndex ?? 0 });
              step(-1);
            }}
            aria-label="Imagem anterior"
            className="absolute left-2 z-10 flex h-10 w-10 items-center justify-center rounded-[8px] border border-line-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent sm:left-6"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              track("screenshot_nav", { direction: "next", title: current.title, index: openIndex ?? 0 });
              step(1);
            }}
            aria-label="Próxima imagem"
            className="absolute right-2 z-10 flex h-10 w-10 items-center justify-center rounded-[8px] border border-line-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent sm:right-6"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          <figure
            className="relative max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={`/images/screenshots/${current.slug}-1600.webp`}
              alt={current.title}
              width={SHOT_WIDTH}
              height={SHOT_HEIGHT}
              className="mx-auto max-h-[74vh] w-auto rounded-[8px] border border-line-strong"
            />
            <figcaption className="mt-4 text-center">
              <p id="lightbox-title" className="text-sm font-bold text-ink">
                {current.title}
              </p>
              <p id="lightbox-desc" className="mx-auto mt-1 max-w-xl text-sm text-muted">
                {current.desc}
              </p>
              <p className="mt-2 font-mono text-xs text-muted">
                {String((openIndex ?? 0) + 1).padStart(2, "0")} /{" "}
                {String(shots.length).padStart(2, "0")}
              </p>
            </figcaption>
          </figure>
          </div>,
          document.body,
        )}
    </section>
  );
}
