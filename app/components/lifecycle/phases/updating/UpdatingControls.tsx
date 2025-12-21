'use client';

type UpdatingControlsProps = {
  当前值: number;
  触发更新: () => void;
};

export function UpdatingControls({ 当前值, 触发更新 }: UpdatingControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-col">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">更新控制面板</p>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          当前依赖值：<span className="font-mono">{当前值}</span>
        </p>
      </div>

      <button
        type="button"
        onClick={触发更新}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-500"
      >
        触发更新（+1）
      </button>
    </div>
  );
}
