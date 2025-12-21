export function CleanupNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">1）卸载阶段为什么重要？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          组件卸载时，React 不会自动替你清理你创建的资源（例如：订阅、定时器、WebSocket 连接）。
        </li>
        <li>
          清理缺失会导致：内存泄漏、重复事件响应、后台持续请求、甚至性能持续下降。
        </li>
        <li>
          规范做法：把“创建资源”与“释放资源”写在同一个 effect 里（运行 + return 清理）。
        </li>
      </ul>
    </div>
  );
}
