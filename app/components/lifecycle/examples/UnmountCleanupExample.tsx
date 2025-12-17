'use client';

import { useEffect, useRef } from "react";
import { useLifecycleLog } from "../LifecycleLogger";

type UnmountCleanupExampleProps = {
  组件名称: string;
};

export function UnmountCleanupExample({ 组件名称 }: UnmountCleanupExampleProps) {
  const { 追加日志 } = useLifecycleLog();
  const 心跳次数 = useRef(0);

  useEffect(() => {
    追加日志({
      阶段: "副作用阶段",
      标题: `${组件名称}：挂载后开始订阅`,
      详情: "启动定时器 + 绑定窗口 resize 事件（用于演示卸载清理）",
    });

    const 定时器ID = window.setInterval(() => {
      心跳次数.current += 1;
      追加日志({
        阶段: "交互/事件",
        标题: `${组件名称}：定时器心跳`,
        详情: `第 ${心跳次数.current} 次`,
      });
    }, 1500);

    const onResize = () => {
      追加日志({
        阶段: "交互/事件",
        标题: `${组件名称}：收到 resize 事件`,
        详情: `窗口大小：${window.innerWidth}×${window.innerHeight}`,
      });
    };

    window.addEventListener("resize", onResize);

    return () => {
      追加日志({
        阶段: "卸载阶段",
        标题: `${组件名称}：执行清理`,
        详情: "移除事件监听 + 清除定时器（避免内存泄漏/重复订阅）",
      });

      window.removeEventListener("resize", onResize);
      window.clearInterval(定时器ID);
    };
  }, [组件名称, 追加日志]);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
      <p className="font-semibold">示例组件：{组件名称}</p>
      <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
        此组件在挂载后创建 setInterval 并监听 window.resize。
        当你卸载该组件时（点击“卸载示例组件”），useEffect 的清理函数会运行，从而释放资源。
      </p>
    </div>
  );
}
