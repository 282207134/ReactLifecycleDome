export function EffectReRunNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">2）更新时 Effect 的“清理 → 重新运行”顺序</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          当依赖变化时，React 会先执行上一轮 effect 的 <span className="font-semibold">清理函数</span>。
        </li>
        <li>
          然后在新的提交/绘制时机到来后，再执行新的 effect 回调。
        </li>
        <li>
          这样做的目的是：保证你不会同时持有两份订阅、两个定时器、或对同一资源的重复占用。
        </li>
      </ul>
      <p className="mt-2 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        在下方示例中，你每点一次“触发更新”，都会看到上一轮的清理日志先出现，然后才是新一轮的运行日志。
      </p>
    </div>
  );
}
