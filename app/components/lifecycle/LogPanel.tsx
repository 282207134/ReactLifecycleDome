'use client';

import { useLifecycleLog } from "./LifecycleLogger";

function 格式化时间(时间戳: number) {
  const 时间 = new Date(时间戳);
  return 时间.toLocaleTimeString("zh-CN", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function LogPanel() {
  const { 日志, 清空日志 } = useLifecycleLog();

  return (
    <div className="w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
          生命周期事件日志（用于观察执行顺序）
        </h3>
        <button
          type="button"
          onClick={清空日志}
          className="rounded-md border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-900 shadow-sm hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50 dark:hover:bg-zinc-800"
        >
          清空
        </button>
      </div>

      <div className="mt-3 max-h-64 overflow-auto rounded-lg bg-white p-3 font-mono text-xs leading-5 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        {日志.length === 0 ? (
          <p className="text-zinc-500 dark:text-zinc-400">
            暂无日志。点击下方按钮触发更新，或挂载/卸载示例组件后再观察。
          </p>
        ) : (
          <ol className="flex flex-col gap-1">
            {日志.map((条目) => (
              <li key={条目.id} className="whitespace-pre-wrap">
                <span className="text-zinc-500 dark:text-zinc-400">
                  [{格式化时间(条目.时间戳)}]
                </span>{" "}
                <span className="text-indigo-700 dark:text-indigo-300">{条目.阶段}</span>
                {" · "}
                <span className="font-semibold">{条目.标题}</span>
                {条目.详情 ? <span className="text-zinc-600 dark:text-zinc-300"> — {条目.详情}</span> : null}
              </li>
            ))}
          </ol>
        )}
      </div>

      <p className="mt-3 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
        说明：此面板记录的是示例组件在不同生命周期钩子（useLayoutEffect / useEffect）的运行与清理。
        实际渲染/提交/副作用的具体时机会受 React 版本、浏览器调度以及开发模式影响。
      </p>
    </div>
  );
}
