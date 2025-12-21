import { PhaseSection } from "../ui/PhaseSection";
import { CommitPhaseNotes } from "./mounting/CommitPhaseNotes";
import { EffectPhaseNotes } from "./mounting/EffectPhaseNotes";
import { RenderPhaseNotes } from "./mounting/RenderPhaseNotes";

export function MountingPhase() {
  return (
    <PhaseSection
      标题="挂载阶段：从“首次渲染”到“副作用启动”"
      子标题="挂载 ≈ 首次渲染（Render）→ 提交到 DOM（Commit）→ 执行副作用（Effects）"
    >
      <RenderPhaseNotes />
      <CommitPhaseNotes />
      <EffectPhaseNotes />

      <p className="text-xs leading-6 text-zinc-600 dark:text-zinc-400">
        建议：如果你把“初始化数据准备、订阅/监听、UI 渲染”清晰地分层到上述阶段中，组件会更容易测试、更可预期。
      </p>
    </PhaseSection>
  );
}
