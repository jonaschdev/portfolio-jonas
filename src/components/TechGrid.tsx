import {motion, useReducedMotion} from 'motion/react';
import {useMemo, useState} from 'react';
import {
  TECHNOLOGIES,
  type TechCategory,
  type TechId,
  type ThemeMode,
} from '../data/portfolio';
import {TechIcon} from './Icons';
import {SpotlightCard} from './SpotlightCard';

type FilterValue = 'all' | TechCategory;

const FILTER_OPTIONS: {id: FilterValue; label: string}[] = [
  {id: 'all', label: 'Todas'},
  {id: 'frontend', label: 'Front-end'},
  {id: 'backend', label: 'Back-end & Dados'},
  {id: 'tools', label: 'Ferramentas'},
];

const CATEGORY_LABELS: Record<TechCategory, string> = {
  frontend: 'Front-end',
  backend: 'Back-end & Dados',
  tools: 'Ferramentas',
};

function getGridColumnsClass(count: number): string {
  if (count <= 2) return 'grid-cols-2';
  if (count === 3) return 'grid-cols-2 sm:grid-cols-3';
  return 'grid-cols-2 lg:grid-cols-4';
}

export function TechGrid({theme}: {theme: ThemeMode}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [selectedId, setSelectedId] = useState<TechId | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredTechs = useMemo(
    () =>
      activeFilter === 'all'
        ? TECHNOLOGIES
        : TECHNOLOGIES.filter((tech) => tech.category === activeFilter),
    [activeFilter],
  );

  const handleFilterChange = (filter: FilterValue) => {
    setActiveFilter(filter);
    setSelectedId(null);
  };

  const handleToggle = (id: TechId) => {
    setSelectedId((current) => (current === id ? null : id));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <div
          role="tablist"
          aria-label="Filtrar tecnologias por categoria"
          className="grid w-full grid-cols-2 gap-1 rounded-2xl bg-[var(--surface)]/85 p-1 backdrop-blur-sm sm:inline-flex sm:w-auto sm:flex-nowrap sm:rounded-full"
        >
          {FILTER_OPTIONS.map((option) => {
            const isSelected = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(option.id)}
                className={`min-h-9 shrink-0 whitespace-nowrap rounded-xl px-3 py-1.5 text-center text-xs font-medium transition-colors duration-150 sm:min-h-0 sm:rounded-full sm:px-4 sm:text-[13px] ${
                  isSelected
                    ? 'bg-[var(--fg)]/[0.1] text-[var(--fg)]'
                    : 'text-[var(--muted)] hover:bg-[var(--fg)]/[0.05] hover:text-[var(--fg)]'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <motion.div
        key={activeFilter}
        role="tabpanel"
        aria-label={`Tecnologias em ${
          FILTER_OPTIONS.find((item) => item.id === activeFilter)?.label ??
          'Todas'
        }`}
        initial={prefersReducedMotion ? false : {opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.26, ease: [0.22, 1, 0.36, 1]}}
        className={`grid gap-3 sm:gap-4 ${getGridColumnsClass(filteredTechs.length)}`}
      >
        {filteredTechs.map((tech) => {
          const isActive = selectedId === tech.id;
          const hasProjects = Boolean(tech.usedIn && tech.usedIn.length > 0);

          return (
            <SpotlightCard
              key={tech.id}
              theme={theme}
              intensity={theme === 'dark' ? 0.065 : 0.05}
              spotlightSize={210}
              softness={0.78}
              shape="circle"
              borderGlow={theme === 'dark' ? 0.3 : 0.22}
              proximity={70}
              smoothing={0.32}
              flare={false}
              grain={0}
              restingBorder={false}
              className="h-full"
            >
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => handleToggle(tech.id)}
                className="group relative flex min-h-[146px] w-full flex-1 cursor-pointer flex-col justify-center overflow-hidden rounded-[1.5rem] text-left select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent)] sm:min-h-[164px]"
              >
                {/* Estado padrão: ícone circular + nome + categoria (limpo, sem rodapé de contagem) */}
                <motion.div
                  aria-hidden={isActive}
                  initial={false}
                  animate={
                    isActive
                      ? {opacity: 0, y: -10, scale: 0.96}
                      : {opacity: 1, y: 0, scale: 1}
                  }
                  transition={
                    prefersReducedMotion
                      ? {duration: 0}
                      : {duration: 0.28, ease: [0.22, 1, 0.36, 1]}
                  }
                  className={`flex h-full w-full flex-col justify-center p-4 sm:p-6 ${
                    isActive ? 'pointer-events-none' : ''
                  }`}
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--fg)]/[0.06] ring-1 ring-[var(--fg)]/[0.06] transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.05] sm:h-12 sm:w-12">
                    <div className="relative h-5 w-5 sm:h-6 sm:w-6">
                      <TechIcon
                        id={tech.id}
                        colored={false}
                        className="h-full w-full text-[var(--muted)] opacity-90 transition-opacity duration-250 group-hover:opacity-0"
                      />
                      <TechIcon
                        id={tech.id}
                        colored
                        className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-250 group-hover:opacity-100"
                      />
                    </div>
                  </div>

                  <h3 className="font-display mt-3.5 truncate text-[15.5px] font-bold tracking-tight text-[var(--fg)] sm:mt-4 sm:text-lg">
                    {tech.name}
                  </h3>
                  <p className="mt-0.5 truncate text-xs text-[var(--muted)] sm:text-[13px]">
                    {CATEGORY_LABELS[tech.category]}
                  </p>
                </motion.div>

                {/* Estado ativo: cores integradas à paleta verde musgo com cross-fade simultâneo */}
                <motion.div
                  aria-hidden={!isActive}
                  initial={false}
                  animate={
                    isActive
                      ? {opacity: 1, y: 0, scale: 1}
                      : {opacity: 0, y: 10, scale: 0.96}
                  }
                  transition={
                    prefersReducedMotion
                      ? {duration: 0}
                      : {duration: 0.3, ease: [0.22, 1, 0.36, 1]}
                  }
                  className={`absolute inset-0 flex flex-col justify-between bg-[var(--accent-soft)] p-4 sm:p-6 ${
                    isActive ? '' : 'pointer-events-none'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold tracking-[0.1em] text-[var(--accent)] uppercase">
                        {hasProjects ? 'Usado em' : 'Em estudo'}
                      </p>
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                    </div>

                    <h3 className="font-display mt-1 truncate text-[15px] font-bold tracking-tight text-[var(--fg)] sm:text-base">
                      {tech.name}
                    </h3>

                    {hasProjects && tech.usedIn ? (
                      <ul className="mt-2 space-y-1 text-xs leading-snug font-medium text-[var(--fg)]/90 sm:mt-2.5 sm:text-[13px]">
                        {tech.usedIn.map((projectName) => (
                          <li key={projectName} className="truncate">
                            {projectName}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-xs leading-snug text-[var(--muted)] sm:mt-2.5 sm:text-[13px]">
                        Estudando para futuros projetos.
                      </p>
                    )}
                  </div>

                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 bottom-0 h-[2px] rounded-full bg-[var(--accent)]/80 sm:inset-x-6"
                  />
                </motion.div>
              </button>
            </SpotlightCard>
          );
        })}
      </motion.div>
    </div>
  );
}
