import { PhaseSection } from "../ui/PhaseSection";

export function IntroPhase() {
  return (
    <PhaseSection
      标题="本页目标：用“生命周期”思维组织主程序"
      子标题="主程序只负责按生命周期串联流程；每个生命周期内部再拆分为更小的子组件（便于维护与复用）"
    >
      <div className="text-sm leading-7 text-zinc-800 dark:text-zinc-200">
        <p>
          在 React 函数组件里，我们不再使用类组件的 <code>componentDidMount</code>、
          <code>componentDidUpdate</code>、<code>componentWillUnmount</code>，而是通过
          <code>useEffect</code> / <code>useLayoutEffect</code> 等 Hook 来表达“挂载、更新、卸载”的逻辑。
        </p>
        <p className="mt-2">
          这份示例用一个“日志面板”把每次副作用的运行与清理记录下来，帮助你观察不同生命周期步骤的执行顺序。
        </p>
      </div>

      <ul className="list-disc pl-5 text-sm leading-7 text-zinc-800 dark:text-zinc-200">
        <li>
          <span className="font-semibold">渲染阶段</span>：计算要渲染什么（应尽量保持纯函数，不做副作用）。
        </li>
        <li>
          <span className="font-semibold">提交阶段</span>：把渲染结果提交到 DOM（此时可以用 <code>useLayoutEffect</code> 做同步 DOM 读写）。
        </li>
        <li>
          <span className="font-semibold">副作用阶段</span>：浏览器绘制后执行副作用（通常使用 <code>useEffect</code>）。
        </li>
        <li>
          <span className="font-semibold">卸载阶段</span>：在清理函数中释放资源（取消订阅、清除定时器、中止请求）。
        </li>
      </ul>

      <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        重要提示：开发模式下为了帮助你发现不安全的副作用，React 可能会出现“重复执行 Effect / 清理”的现象。
        因此请把本页的日志当作“理解顺序”的辅助，而不是把每条日志当作严格的一次性承诺。
      </p>
    </PhaseSection>
  );
}
