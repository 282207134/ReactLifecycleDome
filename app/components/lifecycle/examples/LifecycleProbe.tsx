'use client';

import { useEffect, useLayoutEffect } from "react";
import { useLifecycleLog } from "../LifecycleLogger";

type LifecycleProbeProps = {
  组件名称: string;
  依赖值: number;
};

export function LifecycleProbe({ 组件名称, 依赖值 }: LifecycleProbeProps) {
  const { 追加日志 } = useLifecycleLog();

  // 说明：为了遵循 React 19 的 eslint 规则（react-hooks/refs），本示例不在 render 中读写 ref。
  // 我们用“依赖值”来驱动更新，并用一个可推导的序号帮助观察：每次依赖变化都会触发一次新的提交与副作用。
  const 更新序号 = 依赖值 + 1;

  // 说明：useLayoutEffect 发生在“提交阶段”之后、浏览器绘制之前。
  // 常见用途：测量 DOM、同步读写布局；不建议在其中做耗时任务。
  useLayoutEffect(() => {
    追加日志({
      阶段: "提交阶段",
      标题: `${组件名称}：useLayoutEffect 运行`,
      详情: `依赖值=${依赖值}，更新序号=${更新序号}`,
    });

    return () => {
      追加日志({
        阶段: "提交阶段",
        标题: `${组件名称}：useLayoutEffect 清理`,
        详情: "下一次提交前或卸载时触发（用于撤销上一次的同步副作用）",
      });
    };
  }, [组件名称, 依赖值, 更新序号, 追加日志]);

  // 说明：useEffect 发生在浏览器绘制之后（更接近“副作用阶段”）。
  // 常见用途：请求数据、订阅事件、写日志、上报埋点等。
  useEffect(() => {
    追加日志({
      阶段: "副作用阶段",
      标题: `${组件名称}：useEffect 运行`,
      详情: `依赖值=${依赖值}（注意：开发模式下可能出现重复触发，用于帮助发现副作用问题）`,
    });

    return () => {
      追加日志({
        阶段: "副作用阶段",
        标题: `${组件名称}：useEffect 清理`,
        详情: "依赖变化或卸载时触发（用于取消订阅/中止请求/清理定时器等）",
      });
    };
  }, [组件名称, 依赖值, 追加日志]);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold">示例组件：{组件名称}</p>
        <p className="text-zinc-600 dark:text-zinc-400">
          当前依赖值：<span className="font-mono">{依赖值}</span> ｜ 更新序号：
          <span className="font-mono">{更新序号}</span>
        </p>
      </div>
      <p className="mt-2 text-xs leading-5 text-zinc-600 dark:text-zinc-400">
        提示：此组件通过 useLayoutEffect / useEffect 的“运行 + 清理”来展示更新顺序。你可以多次点击“触发更新”并观察日志。
      </p>
    </div>
  );
}
