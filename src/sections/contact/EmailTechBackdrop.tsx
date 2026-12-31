import {useMemo} from 'react';
import {TechIcon} from '../../components/Icons';
import {type LogoItem, LogoLoop} from '../../components/LogoLoop';
import {TECHNOLOGIES, type TechItem} from '../../data/portfolio';

function rotateTechs(items: TechItem[], shift: number): TechItem[] {
  const count = items.length;
  const offset = ((shift % count) + count) % count;
  return [...items.slice(offset), ...items.slice(0, offset)];
}

function toLogoItems(items: TechItem[]): LogoItem[] {
  return items.map((tech) => ({
    title: tech.name,
    node: (
      <TechIcon
        id={tech.id}
        colored={false}
        className="h-[38px] w-[38px] text-[var(--muted)]/35 dark:text-[var(--muted)]/40"
      />
    ),
  }));
}

const LOOP_ROWS = [
  {direction: 'right' as const, speed: 22, shift: 0},
  {direction: 'left' as const, speed: 25, shift: 3},
  {direction: 'right' as const, speed: 20, shift: 6},
];

export function EmailTechBackdrop() {
  const rowLogos = useMemo(
    () => LOOP_ROWS.map((row) => toLogoItems(rotateTechs(TECHNOLOGIES, row.shift))),
    [],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-5 overflow-hidden select-none"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.55) 14%, black 30%, black 70%, rgba(0, 0, 0, 0.55) 86%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.55) 14%, black 30%, black 70%, rgba(0, 0, 0, 0.55) 86%, transparent 100%)',
      }}
    >
      {LOOP_ROWS.map((row, index) => (
        <LogoLoop
          key={`${row.direction}-${index}`}
          logos={rowLogos[index]}
          speed={row.speed}
          direction={row.direction}
          logoHeight={38}
          gap={40}
          fadeOut
          fadeOutWidth={0.045}
          pauseOnHover={false}
          draggable={false}
          intro={false}
          ariaHidden
        />
      ))}
    </div>
  );
}
