export function UpdateTriggersNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">1）什么会触发更新（Update）？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          <span className="font-semibold">状态变化</span>：<code>setState</code> / <code>setXxx</code> 被调用。
        </li>
        <li>
          <span className="font-semibold">属性变化</span>：父组件重新渲染并传入新 props。
        </li>
        <li>
          <span className="font-semibold">Context 变化</span>：使用了某个 context 的组件会跟随更新。
        </li>
        <li>
          <span className="font-semibold">订阅类数据源变化</span>：例如外部 store（需配合相应的订阅 Hook）。
        </li>
      </ul>
      <p className="mt-2 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        关键点：一次“更新”通常仍然会经历 Render → Commit → Effects，只是并非首次挂载。
      </p>
    </div>
  );
}
