import { LifecycleProbe } from "../examples/LifecycleProbe";
import { PhaseSection } from "../ui/PhaseSection";
import { EffectReRunNotes } from "./updating/EffectReRunNotes";
import { UpdateTriggersNotes } from "./updating/UpdateTriggersNotes";
import { UpdatingControls } from "./updating/UpdatingControls";

type UpdatingPhaseProps = {
  当前值: number;
  触发更新: () => void;
};

export function UpdatingPhase({ 当前值, 触发更新 }: UpdatingPhaseProps) {
  return (
    <PhaseSection
      标题="更新阶段：状态变化如何驱动重新渲染"
      子标题="更新并不是“只改 DOM”，而是再次经历 Render → Commit → Effects（并伴随清理）"
    >
      <UpdateTriggersNotes />
      <EffectReRunNotes />

      <UpdatingControls 当前值={当前值} 触发更新={触发更新} />
      <LifecycleProbe 组件名称="更新探针组件" 依赖值={当前值} />
    </PhaseSection>
  );
}
