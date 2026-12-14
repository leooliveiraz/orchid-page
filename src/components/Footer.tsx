import { Link } from "react-router-dom";
import { scrollToId } from "../utils/scroll";
import { Mail, XSocialGlyph } from "./Glyphs";

type FooterLink = { label: string; to: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Produto",
    links: [
      { label: "Recursos", to: "/#recursos" },
      { label: "Fluxo de trabalho", to: "/#fluxo" },
      { label: "Por dentro", to: "/#telas" },
      { label: "Comparativo", to: "/#comparativo" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", to: "/sobre" },
      { label: "Contato", to: "/contato" },
      { label: "Licença", to: "/licenca" },
      { label: "Privacidade", to: "/privacidade" },
    ],
  },
];

function handleHash(to: string) {
  const id = to.split("#")[1];
  if (id) requestAnimationFrame(() => scrollToId(id));
}

export default function Footer() {
  return (
    <footer
      data-analytics-section="footer"
      className="border-t border-line bg-surface"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <img
                src="/images/logo-128.png"
                alt=""
                width={28}
                height={28}
                className="h-7 w-7 rounded-[6px]"
              />
              <span className="text-base font-bold text-ink">
                Orchid <span className="text-accent">Git</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Git, do jeito que deveria ser.
              <br />
              Uma experiência visual e simples para commits, merges, rebase, cherry-picks
              e muito mais.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <a
                href="https://x.com/OrchidGit"
                target="_blank"
                rel="noopener noreferrer"
                data-analytics="footer_social_x"
                className="flex h-9 w-9 items-center justify-center rounded-[6px] border border-line-strong text-muted transition-colors hover:border-accent/60 hover:text-accent"
                aria-label="X (Twitter)"
              >
                <XSocialGlyph />
              </a>
              <a
                href="mailto:contact@orchidgit.com"
                data-analytics="footer_email"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4" />
                contact@orchidgit.com
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-bold text-ink">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      onClick={() => handleHash(link.to)}
                      data-analytics={`footer_${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                      className="text-sm text-muted transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Orchid Git.</p>
          <p>Feito com 💜 de dev, para dev.</p>
        </div>
      </div>
    </footer>
  );
}
