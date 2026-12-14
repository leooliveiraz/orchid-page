import {
  ArrowRight,
  CherryGlyph,
  ConflictGlyph,
  DiffGlyph,
  GraphGlyph,
  RebaseGlyph,
  RepoGlyph,
} from "./Glyphs";

const features = [
  {
    slug: "graph",
    title: "Grafo de commits interativo",
    desc: "Visualize branches, merges e tags num grafo fluido, com zoom, filtros e ordenação topológica.",
    Icon: GraphGlyph,
  },
  {
    slug: "rebase",
    title: "Rebase interativo visual",
    desc: "Reordene commits arrastando cards e escolha pick, reword, squash, fixup ou drop — sem decorar flags.",
    Icon: RebaseGlyph,
  },
  {
    slug: "cherry-pick",
    title: "Cherry-pick em lote",
    desc: "Selecione vários commits de branches diferentes e aplique tudo de uma vez, na ordem certa.",
    Icon: CherryGlyph,
  },
  {
    slug: "conflict",
    title: "Conflitos em 3 painéis",
    desc: "Compare OURS, MERGED e THEIRS lado a lado e aceite ours, theirs ou ambos bloco a bloco.",
    Icon: ConflictGlyph,
  },
  {
    slug: "changes",
    title: "Diff, blame e histórico",
    desc: "Diff unified ou split com rolagem sincronizada, blame colorido por autor e histórico por arquivo.",
    Icon: DiffGlyph,
  },
  {
    slug: "repos",
    title: "Vários repositórios, um painel",
    desc: "Alterne entre repositórios recentes e favoritos, com stash, tags e releases marcados no grafo.",
    Icon: RepoGlyph,
  },
];

export default function Features() {
  return (
    <section
      id="recursos"
      data-analytics-section="recursos"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.55fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="max-w-sm text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            O que você faz todo dia, sem sair da janela.
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">
            As operações do Git que mais aparecem na sua rotina, com o estado visível e o
            próximo passo à mão.
          </p>
          <a
            href="#fluxo"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent underline-offset-4 hover:underline"
          >
            Ver o fluxo comparado ao terminal
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <ul className="grid gap-x-10 border-b border-line sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.slug} className="border-t border-line py-6">
              <div className="flex items-center justify-between gap-4">
                <feature.Icon className="h-5 w-5 text-accent" />
                <span className="font-mono text-[11px] text-muted">{feature.slug}</span>
              </div>
              <h3 className="mt-4 text-base font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{feature.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
