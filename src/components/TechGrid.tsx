import {useState} from 'react';
import {TECHNOLOGIES, type TechId, type TechItem} from '../data/portfolio';
import {TechIcon} from './Icons';

function getExpandedGrowClass(tech: TechItem): string {
  const longestLine = Math.max(
    tech.name.length,
    ...(tech.usedIn?.map((name) => name.length) ?? [0]),
  );

  if (longestLine >= 20) {
    return 'flex-[2.3_1_0%] sm:flex-[2.5_1_0%] lg:flex-[2.7_1_0%]';
  }
  if (longestLine >= 12) {
    return 'flex-[1.9_1_0%] sm:flex-[1.9_1_0%] lg:flex-[2_1_0%]';
  }
  return 'flex-[1.6_1_0%] sm:flex-[1.7_1_0%] lg:flex-[1.7_1_0%]';
}

const TECH_GROUPS: TechItem[][][] = [
  [TECHNOLOGIES.slice(0, 2), TECHNOLOGIES.slice(2, 4)],
  [TECHNOLOGIES.slice(4, 6), TECHNOLOGIES.slice(6, 8)],
];

export function TechGrid() {
  const [selectedId, setSelectedId] = useState<TechId | null>(null);

  const handleToggle = (id: TechId) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  return (
    <div
      role="group"
      aria-label="Tecnologias e ferramentas"
      className="flex flex-col gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] lg:flex-row"
    >
      {TECH_GROUPS.map((group, groupIndex) => (
        <div
          key={groupIndex}
          className="flex flex-col gap-px bg-[var(--border)] sm:flex-row sm:flex-nowrap lg:contents"
        >
          {group.map((pair, pairIndex) => (
            <div
              key={pairIndex}
              className="flex flex-nowrap gap-px bg-[var(--border)] sm:contents"
            >
              {pair.map((tech) => {
                const isActive = selectedId === tech.id;
                const hasProjects = Boolean(
                  tech.usedIn && tech.usedIn.length > 0,
                );

                return (
                  <button
                    key={tech.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleToggle(tech.id)}
                    className={`relative flex h-[136px] min-w-0 cursor-pointer items-center justify-center overflow-hidden px-3 py-4 text-center transition-[flex-grow,background-color] duration-300 ease-out select-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:h-[148px] ${
                      isActive
                        ? `${getExpandedGrowClass(tech)} bg-[var(--accent)] text-white`
                        : 'flex-[1_1_0%] bg-[var(--surface)] text-[var(--fg)] hover:bg-[var(--surface-hover)]'
                    }`}
                  >
                    {/* Estado padrão: ícone + nome da tecnologia */}
                    <div
                      aria-hidden={isActive}
                      className={`absolute inset-0 flex flex-col items-center justify-center gap-3 px-2 transition-opacity duration-200 ${
                        isActive
                          ? 'pointer-events-none opacity-0'
                          : 'opacity-100 delay-75'
                      }`}
                    >
                      <TechIcon
                        id={tech.id}
                        colored
                        className="h-9 w-9 shrink-0 sm:h-10 sm:w-10"
                      />
                      <span className="whitespace-nowrap text-xs font-medium tracking-tight text-[var(--fg)] sm:text-[13px]">
                        {tech.name}
                      </span>
                    </div>

                    {/* Estado ativo: exibido somente ao pressionar/clicar */}
                    <div
                      aria-hidden={!isActive}
                      className={`absolute inset-0 flex flex-col items-center justify-center gap-2 px-3 py-3 transition-opacity duration-200 ${
                        isActive
                          ? 'opacity-100 delay-100'
                          : 'pointer-events-none opacity-0'
                      }`}
                    >
                      <span className="whitespace-nowrap text-[10px] font-medium tracking-[0.08em] text-white/80 uppercase sm:tracking-[0.12em]">
                        {hasProjects ? `${tech.name} · Usado em` : tech.name}
                      </span>

                      {hasProjects && tech.usedIn ? (
                        <div className="flex flex-col items-center gap-1 text-xs leading-tight font-semibold text-white sm:text-[13px]">
                          {tech.usedIn.map((projectName) => (
                            <span
                              key={projectName}
                              className="whitespace-nowrap"
                            >
                              {projectName}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="whitespace-nowrap text-xs leading-snug font-medium text-white/95 sm:text-[13px]">
                          Em breve
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
