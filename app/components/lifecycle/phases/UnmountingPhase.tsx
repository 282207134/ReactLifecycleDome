import { UnmountCleanupExample } from "../examples/UnmountCleanupExample";
import { PhaseSection } from "../ui/PhaseSection";
import { CleanupNotes } from "./unmounting/CleanupNotes";
import { CommonCleanupChecklist } from "./unmounting/CommonCleanupChecklist";
import { UnmountingControls } from "./unmounting/UnmountingControls";

type UnmountingPhaseProps = {
  已挂载: boolean;
  切换挂载: () => void;
};

export function UnmountingPhase({ 已挂载, 切换挂载 }: UnmountingPhaseProps) {
  return (
    <PhaseSection
      标题="卸载阶段：清理副作用，避免资源泄漏"
      子标题="卸载时不会“自动回收你创建的东西”，清理应该写在 effect 的 return 中"
    >
      <CleanupNotes />
      <CommonCleanupChecklist />

      <UnmountingControls 已挂载={已挂载} 切换挂载={切换挂载} />
      {已挂载 ? <UnmountCleanupExample 组件名称="卸载清理示例组件" /> : null}
    </PhaseSection>
  );
}
