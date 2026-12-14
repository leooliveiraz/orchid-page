import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { applyConsent } from "../analytics";
import { getConsent, setStoredConsent } from "../utils/consent";

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
  }, []);

  if (!visible) return null;

  const decide = (granted: boolean) => {
    setStoredConsent(granted ? "granted" : "denied");
    applyConsent(granted);
    setVisible(false);
  };

  return (
    <div
      role="region"
      aria-label="Aviso de cookies e analytics"
      className="fixed inset-x-0 bottom-0 z-[90] p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-[12px] border border-line-strong bg-surface-2 p-5 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-ink">
          Usamos analytics para entender como o site é usado e melhorá-lo. Nada de
          publicidade e nada é coletado antes da sua escolha.{" "}
          <Link
            to="/privacidade"
            className="text-accent underline underline-offset-4 hover:text-accent-strong"
          >
            Saiba mais
          </Link>
          .
        </p>
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => decide(false)}
            className="h-9 rounded-[6px] border border-line-strong px-4 text-sm font-medium text-ink transition-colors hover:bg-surface-3"
          >
            Recusar
          </button>
          <button
            type="button"
            onClick={() => decide(true)}
            className="h-9 rounded-[6px] bg-accent px-4 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}
