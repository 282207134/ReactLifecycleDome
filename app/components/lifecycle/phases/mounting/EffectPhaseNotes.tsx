export function EffectPhaseNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">3）副作用阶段（Effects）发生了什么？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          <code>useEffect</code> 通常在浏览器绘制之后运行，更适合：请求数据、订阅事件、写日志/埋点等。
        </li>
        <li>
          <code>useEffect</code> 的返回值是“清理函数”，在依赖变化前或组件卸载时调用。
        </li>
        <li>
          常见误区：把清理逻辑忘记写，导致重复订阅、定时器泄漏或请求竞态。
        </li>
      </ul>
    </div>
  );
}
