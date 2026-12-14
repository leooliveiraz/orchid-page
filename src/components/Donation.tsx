import { useEffect, useRef, useState } from "react";
import { track } from "../utils/track";
import { CodeGlyph, Copy, External, HeartGlyph, ServerGlyph } from "./Glyphs";

const PIX_KEY = "b13ccfa8-b2b7-4bbd-94d3-e0c25ca2a76a";
const PIX_BRCODE =
  "00020126580014br.gov.bcb.pix0136b13ccfa8-b2b7-4bbd-94d3-e0c25ca2a76a5204000053039865802BR5914LEONARDO ROCHA6007JACAREI62070503***6304ABD3";
const BUY_ME_A_COFFEE_URL = "https://buymeacoffee.com/orchidgit";

const supportUse = [
  {
    Icon: ServerGlyph,
    title: "Domínio e hospedagem",
    desc: "Mantêm o site e os downloads sempre no ar.",
  },
  {
    Icon: CodeGlyph,
    title: "Horas de desenvolvimento",
    desc: "Novos recursos e correções feitos com calma.",
  },
  {
    Icon: HeartGlyph,
    title: "Apoio ao criador",
    desc: "Um incentivo direto para continuar mantendo o projeto vivo.",
  },
];

export default function Donation() {
  const [copied, setCopied] = useState<"key" | "brcode" | null>(null);
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => window.clearTimeout(resetTimer.current);
  }, []);

  async function copy(value: string, kind: "key" | "brcode") {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      track("donate_copy_success", { method: kind });
      window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(null), 2000);
    } catch {
      track("donate_copy_error", { method: kind });
      setCopied(null);
    }
  }

  const statusText =
    copied === "key"
      ? "Chave PIX copiada."
      : copied === "brcode"
        ? "Código PIX copia e cola copiado."
        : "";

  return (
    <section data-analytics-section="apoie" className="py-20 sm:py-24">
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-16">
        <div className="max-w-lg">
          <h2 className="text-balance text-2xl font-bold tracking-[-0.01em] text-ink sm:text-3xl">
            Gratuito de verdade. Se ajudar, você pode apoiar.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            O Orchid Git é 100% gratuito e não tem plano pago. Se ele te poupou de um
            rebase cabeludo ou deixou o dia mais produtivo, uma doação ajuda a manter o
            projeto vivo.
          </p>

          <ul className="mt-7 space-y-4 border-t border-line pt-6">
            {supportUse.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <item.Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <p className="text-sm font-medium text-ink">{item.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{item.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted">
            Nada aqui é obrigatório — só gratidão mesmo.
          </p>
        </div>

        <div className="rounded-[8px] border border-line bg-surface p-6 sm:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
            PIX · chave aleatória
          </p>
          <p className="mt-3 break-all font-mono text-sm tracking-wide text-ink">
            {PIX_KEY}
          </p>
          <p className="mt-1 text-xs text-muted">Recebedor: Leonardo Rocha</p>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => copy(PIX_KEY, "key")}
              data-analytics="donate_pix_copy_key"
              className="inline-flex h-9 items-center gap-2 rounded-[6px] bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
            >
              <Copy className="h-4 w-4" />
              {copied === "key" ? "Chave copiada" : "Copiar chave PIX"}
            </button>
            <button
              type="button"
              onClick={() => copy(PIX_BRCODE, "brcode")}
              data-analytics="donate_pix_copy_brcode"
              className="inline-flex h-9 items-center gap-2 rounded-[6px] border border-line-strong bg-surface-2 px-4 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:bg-surface-3"
            >
              <Copy className="h-4 w-4" />
              {copied === "brcode" ? "Código copiado" : "Copiar copia e cola"}
            </button>
          </div>
          <p role="status" aria-live="polite" className="mt-2 min-h-5 text-xs text-muted">
            {statusText}
          </p>

          <div className="mt-4 flex flex-col items-start gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
            <img
              src="/images/pix-qr.png"
              alt="QR Code PIX — Leonardo Rocha"
              width={112}
              height={112}
              loading="lazy"
              className="h-28 w-28 shrink-0 rounded-[6px] border border-line bg-white p-1.5"
            />
            <div className="text-sm leading-relaxed text-muted">
              <p>Escaneie o QR Code com o app do seu banco.</p>
              <a
                href={BUY_ME_A_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="donate_buymeacoffee"
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Buy Me a Coffee (internacional)
                <External className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
