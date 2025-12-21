import { PhaseSection } from "../ui/PhaseSection";
import { PracticalTipsNotes } from "./nextjs/PracticalTipsNotes";
import { ServerClientNotes } from "./nextjs/ServerClientNotes";

export function NextJsPhase() {
  return (
    <PhaseSection
      标题="补充：Next.js 与客户端生命周期"
      子标题="本项目使用 App Router，因此需要区分“服务端渲染”与“浏览器生命周期”"
    >
      <ServerClientNotes />
      <PracticalTipsNotes />

      <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        你可以把本项目的目录结构当作一种范式：<span className="font-semibold">页面（page）只负责组合</span>，
        具体实现细节拆到 <code>app/components</code> 下。
      </p>
    </PhaseSection>
  );
}
