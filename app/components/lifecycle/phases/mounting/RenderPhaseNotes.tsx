export function RenderPhaseNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">1）渲染阶段（Render）发生了什么？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          React 调用你的函数组件，计算 JSX（此时还没有把变化写入 DOM）。
        </li>
        <li>
          <code>useState</code> 的初始化（包括函数初始化器）会在首次渲染阶段发生。
        </li>
        <li>
          渲染阶段应尽量保持“纯”：不要在这里发请求、写本地存储、订阅事件或修改全局变量。
        </li>
        <li>
          React 可能因为并发/中断/重试而多次执行渲染逻辑，所以把副作用放在渲染阶段会导致难以排查的问题。
        </li>
      </ul>
    </div>
  );
}
