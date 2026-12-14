import Page from "../components/Page";
import { ArrowRight } from "../components/Glyphs";

const channels = [
  {
    label: "E-mail",
    value: "contact@orchidgit.com",
    href: "mailto:contact@orchidgit.com",
    external: false,
    analytics: "contact_email",
  },
  {
    label: "X (Twitter)",
    value: "@OrchidGit",
    href: "https://x.com/OrchidGit",
    external: true,
    analytics: "contact_social",
  },
];

export default function Contact() {
  return (
    <Page
      title="Contato"
      section="contato"
      subtitle="Dúvidas, sugestões, bugs ou imprensa? Escolha o canal."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            data-analytics={channel.analytics}
            {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="group block rounded-[8px] border border-line bg-surface p-5 !no-underline transition-colors hover:border-line-strong hover:bg-surface-2"
          >
            <span className="flex items-center justify-between gap-3">
              <span className="text-sm font-bold text-ink">{channel.label}</span>
              <ArrowRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
            </span>
            <span className="mt-1 block text-sm text-muted">{channel.value}</span>
          </a>
        ))}
      </div>
    </Page>
  );
}
