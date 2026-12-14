import Hero from "../components/Hero";
import Features from "../components/Features";
import Workflow from "../components/Workflow";
import Screenshots from "../components/Screenshots";
import Comparison from "../components/Comparison";
import Donation from "../components/Donation";
import Download from "../components/Download";
import { useDownloadLinks } from "../hooks/useDownloadLinks";

function FactsStrip() {
  const { links } = useDownloadLinks();
  const facts = [
    { label: "Plataformas", value: "Windows e Linux" },
    { label: "Preço", value: "Grátis, sem conta" },
    { label: "Rede", value: "Local-first, offline" },
    { label: "Versão atual", value: links.version },
  ];

  return (
    <section
      data-analytics-section="fatos"
      aria-label="Resumo do produto"
      className="border-b border-line"
    >
      <dl className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-x-6 gap-y-6 px-5 py-8 sm:px-8 md:grid-cols-4 md:gap-0 md:py-7">
        {facts.map((fact) => (
          <div
            key={fact.label}
            className="md:border-l md:border-line md:px-6 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
          >
            <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              {fact.label}
            </dt>
            <dd className="mt-1.5 text-base font-medium text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <FactsStrip />
      <Features />
      <Workflow />
      <Screenshots />
      <Comparison />
      <Download />
      <Donation />
    </>
  );
}
