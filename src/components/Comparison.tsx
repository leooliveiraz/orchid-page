import { Check } from "./Glyphs";

const rows = [
  {
    task: "Ver branches, merges e tags",
    terminal: "git log --graph --all --oneline --decorate",
    orchid: "Grafo interativo com zoom, filtros e ordenação topológica",
  },
  {
    task: "Reordenar ou juntar commits",
    terminal: "git rebase -i HEAD~6 + editar pick, squash, drop…",
    orchid: "Arrastar cards e escolher pick, reword, squash, fixup ou drop",
  },
  {
    task: "Levar vários commits entre branches",
    terminal: "um git cherry-pick <hash> para cada commit",
    orchid: "Selecionar vários commits e aplicar em lote, na ordem",
  },
  {
    task: "Resolver conflito de merge",
    terminal: "editar os marcadores <<<<<<< ======= >>>>>>> no arquivo",
    orchid: "OURS, MERGED e THEIRS lado a lado, bloco a bloco",
  },
  {
    task: "Revisar o que vai no commit",
    terminal: "git diff --staged",
    orchid: "Diff por arquivo e por hunk, com blame e histórico",
  },
  {
    task: "Guardar alterações temporárias",
    terminal: 'git stash push -m "wip"',
    orchid: "Stash com mensagem, prévia do conteúdo e aplicar com um clique",
  },
];

export default function Comparison() {
  return (
    <section
      id="comparativo"
      data-analytics-section="comparativo"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            As mesmas tarefas, com o estado à vista.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Por baixo continua sendo Git puro. A diferença é enxergar o que está
            acontecendo e escolher o próximo passo sem decorar flags.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[8px] border border-line bg-surface">
          <div className="hidden border-b border-line bg-surface-2 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.15fr)] md:gap-6">
            <span>Tarefa</span>
            <span>No terminal</span>
            <span>No Orchid Git</span>
          </div>
          <ul>
            {rows.map((row) => (
              <li
                key={row.task}
                className="grid gap-4 border-t border-line px-5 py-5 first:border-t-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)_minmax(0,1.15fr)] md:items-start md:gap-6 md:px-6 md:py-4"
              >
                <p className="text-sm font-bold text-ink">{row.task}</p>
                <div className="min-w-0">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted md:hidden">
                    No terminal
                  </span>
                  <code className="block break-words font-mono text-[13px] leading-relaxed text-muted">
                    {row.terminal}
                  </code>
                </div>
                <div className="flex min-w-0 items-start gap-2.5">
                  <Check className="mt-0.5 hidden h-4 w-4 shrink-0 text-accent md:block" />
                  <div>
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.08em] text-muted md:hidden">
                      No Orchid Git
                    </span>
                    <span className="text-sm leading-relaxed text-ink">{row.orchid}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
