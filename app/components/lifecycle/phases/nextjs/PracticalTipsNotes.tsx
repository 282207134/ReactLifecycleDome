export function PracticalTipsNotes() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-zinc-50 p-4 text-sm leading-7 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
      <h4 className="font-semibold">2）实践建议：如何用“生命周期”组织工程？</h4>
      <ul className="mt-2 list-disc pl-5">
        <li>
          <span className="font-semibold">主程序只做编排</span>：按生命周期把页面拆成“挂载/更新/卸载”等区块，减少单文件复杂度。
        </li>
        <li>
          <span className="font-semibold">生命周期内部再拆子组件/自定义 Hook</span>：例如“请求数据”“事件订阅”“缓存同步”等各自独立。
        </li>
        <li>
          <span className="font-semibold">明确依赖</span>：effect 的依赖数组要与“使用到的变量”一致，避免隐藏的陈旧闭包问题。
        </li>
        <li>
          <span className="font-semibold">优先把副作用写成可清理的</span>：不清理的副作用会在更新/卸载时成为隐患。
        </li>
      </ul>
    </div>
  );
}
