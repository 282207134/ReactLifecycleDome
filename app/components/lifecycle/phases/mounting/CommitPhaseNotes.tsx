export function CommitPhaseNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">2）提交阶段（Commit）发生了什么？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          React 把本次渲染计算出来的变化“提交”到真实 DOM（你会看到页面内容更新）。
        </li>
        <li>
          <code>useLayoutEffect</code> 在提交后、浏览器绘制前运行，适合做需要同步读写布局的事情（如测量尺寸）。
        </li>
        <li>
          如果 <code>useLayoutEffect</code> 做了耗时操作，会阻塞绘制并导致卡顿；因此尽量保持它轻量。
        </li>
      </ul>
    </div>
  );
}
