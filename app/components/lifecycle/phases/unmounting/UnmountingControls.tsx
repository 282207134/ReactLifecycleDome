'use client';

type UnmountingControlsProps = {
  已挂载: boolean;
  切换挂载: () => void;
};

export function UnmountingControls({ 已挂载, 切换挂载 }: UnmountingControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex flex-col">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">卸载控制面板</p>
        <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
          当前状态：{已挂载 ? (
            <span className="font-semibold text-emerald-700 dark:text-emerald-300">已挂载</span>
          ) : (
            <span className="font-semibold text-zinc-500 dark:text-zinc-400">未挂载</span>
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={切换挂载}
        className={
          已挂载
            ? "rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-rose-500"
            : "rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-emerald-500"
        }
      >
        {已挂载 ? "卸载示例组件" : "挂载示例组件"}
      </button>
    </div>
  );
}
