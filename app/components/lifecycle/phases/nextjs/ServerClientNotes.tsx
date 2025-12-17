export function ServerClientNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">1）Next.js（App Router）里“生命周期”发生在哪里？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          默认情况下，<span className="font-semibold">app 目录下的组件是服务端组件</span>：它们在服务器上渲染，不会在浏览器里运行 Hook。
        </li>
        <li>
          只有标记了 <code>{'"use client"'}</code> 的组件才会进入浏览器执行，从而拥有 <code>useEffect</code> 等生命周期行为。
        </li>
        <li>
          因此：如果你要演示/实现“挂载、更新、卸载”，请把相关逻辑放在客户端组件中（本示例即如此）。
        </li>
      </ul>
    </div>
  );
}
