export function CommonCleanupChecklist() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">2）常见清理清单（建议对照自查）</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>事件监听：<code>addEventListener</code> 对应 <code>removeEventListener</code></li>
        <li>定时器：<code>setInterval</code>/<code>setTimeout</code> 对应 <code>clearInterval</code>/<code>clearTimeout</code></li>
        <li>请求：使用 <code>AbortController</code> 中止未完成请求，避免竞态与无效 setState</li>
        <li>订阅：RxJS、store、WebSocket、BroadcastChannel 等都需要取消订阅/关闭连接</li>
        <li>外部库：第三方 SDK 初始化后往往也需要显式销毁（如图表库、编辑器等）</li>
      </ul>
    </div>
  );
}
