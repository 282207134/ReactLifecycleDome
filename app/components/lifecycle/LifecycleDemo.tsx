'use client';

import { useEffect, useState } from "react";
import { LogPanel } from "./LogPanel";
import { LifecycleLogProvider, useLifecycleLog } from "./LifecycleLogger";
import { IntroPhase } from "./phases/IntroPhase";
import { MountingPhase } from "./phases/MountingPhase";
import { NextJsPhase } from "./phases/NextJsPhase";
import { UnmountingPhase } from "./phases/UnmountingPhase";
import { UpdatingPhase } from "./phases/UpdatingPhase";

export function LifecycleDemo() {
  return (
    <LifecycleLogProvider>
      <LifecycleDemoContent />
    </LifecycleLogProvider>
  );
}

function LifecycleDemoContent() {
  const { 追加日志 } = useLifecycleLog();

  const [依赖值, 设置依赖值] = useState(0);
  const [已挂载示例组件, 设置已挂载示例组件] = useState(false);

  useEffect(() => {
    追加日志({
      阶段: "提示",
      标题: "页面客户端部分已挂载",
      详情: "你现在看到的生命周期日志来自浏览器端执行的 Hook",
    });
  }, [追加日志]);

  const 触发更新 = () => {
    设置依赖值((旧) => {
      const 新值 = 旧 + 1;
      追加日志({
        阶段: "交互/事件",
        标题: "点击：触发更新",
        详情: `依赖值 ${旧} → ${新值}`,
      });
      return 新值;
    });
  };

  const 切换挂载 = () => {
    设置已挂载示例组件((旧) => {
      const 新值 = !旧;
      追加日志({
        阶段: "交互/事件",
        标题: 新值 ? "点击：挂载示例组件" : "点击：卸载示例组件",
        详情: "用于观察卸载时清理函数的执行",
      });
      return 新值;
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-12 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            React 组件生命周期（Next.js）——详细拆分示例
          </h1>
          <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
            主程序（本组件）按生命周期顺序组织页面；每个生命周期内部的细分内容拆到独立组件中（见
            <code className="mx-1 rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-900">
              app/components/lifecycle
            </code>
            目录）。
          </p>
        </header>

        <LogPanel />

        <IntroPhase />
        <MountingPhase />
        <UpdatingPhase 当前值={依赖值} 触发更新={触发更新} />
        <UnmountingPhase 已挂载={已挂载示例组件} 切换挂载={切换挂载} />
        <NextJsPhase />

        <footer className="pb-8 text-xs leading-6 text-zinc-600 dark:text-zinc-400">
          备注：如果你想进一步扩展，可以继续增加“错误边界/异常恢复”“数据请求生命周期（请求→成功→失败→重试）”等阶段，并保持同样的拆分方式。
        </footer>
      </main>
    </div>
  );
}
