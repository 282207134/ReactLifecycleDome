import type { ReactNode } from "react";

type PhaseSectionProps = {
  标题: string;
  子标题?: string;
  children: ReactNode;
};

export function PhaseSection({ 标题, 子标题, children }: PhaseSectionProps) {
  return (
    <section className="w-full rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <header className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {标题}
        </h2>
        {子标题 ? (
          <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">{子标题}</p>
        ) : null}
      </header>
      <div className="mt-4 flex flex-col gap-4">{children}</div>
    </section>
  );
}
