import { useRef, useState, type KeyboardEvent } from "react";
import { Check } from "./Glyphs";

const steps = [
  {
    id: "sync",
    label: "Sincronizar",
    title: "Sincronize sem sair do ritmo",
    desc: "Fetch, pull e push com um clique, upstream configurado sozinho e auto-fetch em segundo plano.",
    terminal: ["$ git fetch origin", "$ git pull --ff-only origin main", "$ git push -u origin main"],
    orchid: [
      "Fetch, pull e push em um clique",
      "Upstream configurado automaticamente",
      "Auto-fetch a cada 5 min e force-with-lease",
      "Detecta GitHub, GitLab, Bitbucket e abre o PR",
    ],
  },
  {
    id: "changes",
    label: "Alterações",
    title: "Stage, commit e amend numa tela",
    desc: "Revise o diff, faça stage por arquivo ou por hunk e commite — com amend quando precisar.",
    terminal: [
      "$ git add -p src/main.py",
      "$ git diff --staged",
      '$ git commit -m "fix: corrige parser"',
      "$ git commit --amend",
    ],
    orchid: [
      "Stage/unstage por arquivo e por hunk",
      "Diff visual antes de commitar",
      "Commit e amend no mesmo fluxo",
    ],
  },
  {
    id: "diff",
    label: "Diff & Blame",
    title: "Entenda cada linha do histórico",
    desc: "Diff unified ou split com rolagem sincronizada, blame colorido por autor e histórico por arquivo.",
    terminal: ["$ git diff", "$ git diff --staged", "$ git blame src/main.py", "$ git log --follow src/main.py"],
    orchid: [
      "Diff unified/split lado a lado",
      "Blame colorido por autor em cada linha",
      "Histórico do arquivo por commit",
    ],
  },
  {
    id: "merge",
    label: "Merge & conflitos",
    title: "Merges sem medo de conflito",
    desc: "Escolha a estratégia e resolva conflitos num editor de 3 painéis, bloco a bloco.",
    terminal: ["$ git checkout main", "$ git merge feature/api", "$ git mergetool", "$ git commit"],
    orchid: [
      "Estratégias normal, squash, no-ff ou ff-only",
      "Resolver de conflitos em 3 painéis",
      "Aceitar ours/theirs/both por bloco",
    ],
  },
  {
    id: "rebase",
    label: "Rebase",
    title: "Rebase interativo, sem decoreba",
    desc: "Arraste commits para reordenar e marque pick, reword, squash, fixup ou drop na lista visual.",
    terminal: [
      "$ git rebase -i HEAD~6",
      "# editar pick/squash/reword/drop",
      "# resolver conflitos",
      "$ git rebase --continue",
    ],
    orchid: [
      "Arrastar para reordenar commits",
      "pick/reword/squash/fixup/drop com um clique",
      "Continuar ou abortar com feedback visual",
    ],
  },
  {
    id: "cherrypick",
    label: "Cherry-pick",
    title: "Cherry-pick múltiplo em lote",
    desc: "Marque vários commits de qualquer branch e aplique tudo de uma vez, na ordem certa.",
    terminal: [
      "$ git cherry-pick a1b2c3d",
      "$ git cherry-pick d4e5f6a",
      "$ git cherry-pick 7a8b9c0",
      "# repetir para cada commit...",
    ],
    orchid: [
      "Selecionar múltiplos commits (Ctrl+click)",
      "Escolher branch de destino",
      "Aplicar tudo em lote, em ordem",
    ],
  },
  {
    id: "stash",
    label: "Stash",
    title: "Stash em segundos",
    desc: "Guarde alterações com uma mensagem, veja o conteúdo de cada stash e recupere quando quiser.",
    terminal: ['$ git stash push -m "wip: novo endpoint"', "$ git stash list", "$ git stash pop"],
    orchid: [
      "Guardar alterações com mensagem",
      "Ver o que há em cada stash",
      "Aplicar ou descartar com um clique",
    ],
  },
  {
    id: "tags",
    label: "Tags & releases",
    title: "Versões marcadas no grafo",
    desc: "Crie tags leves ou anotadas e acompanhe cada release destacada direto no grafo de commits.",
    terminal: ['$ git tag -a v1.0.0 -m "release"', "$ git tag", "$ git push origin --tags"],
    orchid: [
      "Tags leves e anotadas",
      "Releases destacadas no grafo",
      "Criar e remover em um clique",
    ],
  },
  {
    id: "metrics",
    label: "Métricas",
    title: "Veja o ritmo do projeto",
    desc: "Gráficos de commits ao longo do tempo, distribuição por autor, arquivos mais alterados e mais.",
    terminal: ["$ git shortlog -sn", "$ git log --numstat | awk ...", "# planilhando isso na mão..."],
    orchid: [
      "Commits por dia/mês e por autor",
      "Arquivos mais alterados e por hora",
      "Linhas adicionadas e removidas",
    ],
  },
];

export default function Workflow() {
  const [active, setActive] = useState(steps[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const activeIndex = steps.findIndex((s) => s.id === active);

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    let next = activeIndex;
    if (e.key === "ArrowRight") next = (activeIndex + 1) % steps.length;
    else if (e.key === "ArrowLeft") next = (activeIndex - 1 + steps.length) % steps.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = steps.length - 1;
    else return;
    e.preventDefault();
    const id = steps[next].id;
    setActive(id);
    requestAnimationFrame(() => tabRefs.current[id]?.focus());
  };

  return (
    <section
      id="fluxo"
      data-analytics-section="fluxo"
      className="border-b border-line py-20 sm:py-28"
    >
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-bold tracking-[-0.02em] text-ink sm:text-4xl">
            O mesmo Git. Sem a linha de comando.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Compare o que você digitaria no terminal com o que o Orchid Git resolve na
            interface. Escolha uma tarefa para ver o antes e o depois.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Tarefas do Git"
          className="mt-9 flex flex-wrap gap-x-1 border-b border-line"
        >
          {steps.map((step) => {
            const selected = active === step.id;
            return (
              <button
                key={step.id}
                ref={(el) => {
                  tabRefs.current[step.id] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${step.id}`}
                aria-selected={selected}
                aria-controls={`panel-${step.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(step.id)}
                onKeyDown={onTabKeyDown}
                data-analytics={`workflow_tab_${step.id}`}
                className={`-mb-px border-b-2 px-3 py-2.5 text-[13px] font-medium transition-colors ${
                  selected
                    ? "border-accent text-ink"
                    : "border-transparent text-muted hover:text-ink"
                }`}
              >
                {step.label}
              </button>
            );
          })}
        </div>

        {steps.map((step) => {
          const selected = step.id === active;
          const commands = step.terminal.filter((line) => line.startsWith("$")).length;
          return (
            <div
              key={step.id}
              id={`panel-${step.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${step.id}`}
              tabIndex={0}
              hidden={!selected}
              className="mt-8"
            >
              {selected && (
                <div className="panel-enter grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
                  <div className="min-w-0">
                    <h3 className="text-2xl font-bold tracking-[-0.01em] text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
                      {step.desc}
                    </p>

                    <p className="mt-7 border-t border-line pt-5 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                      No Orchid Git
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {step.orchid.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm text-ink">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="min-w-0 overflow-hidden rounded-[8px] border border-line bg-surface">
                    <div className="flex items-center justify-between border-b border-line bg-surface-2 px-4 py-2">
                      <span className="font-mono text-xs text-muted">terminal</span>
                      <span className="font-mono text-xs text-muted">
                        {commands} {commands === 1 ? "comando" : "comandos"}
                      </span>
                    </div>
                    <div className="overflow-x-auto p-5 sm:p-6">
                      <div className="min-w-max space-y-1.5 font-mono text-[13px] leading-relaxed">
                        {step.terminal.map((line, i) => (
                          <p
                            key={i}
                            className={line.startsWith("#") ? "text-muted" : "text-ink"}
                          >
                            {line.startsWith("$") ? (
                              <>
                                <span className="mr-2 text-accent">$</span>
                                {line.slice(1).trimStart()}
                              </>
                            ) : (
                              line
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
