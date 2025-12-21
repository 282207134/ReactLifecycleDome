'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type 生命周期日志阶段 =
  | "渲染阶段"
  | "提交阶段"
  | "副作用阶段"
  | "交互/事件"
  | "卸载阶段"
  | "提示";

export type 生命周期日志 = {
  id: number;
  时间戳: number;
  阶段: 生命周期日志阶段;
  标题: string;
  详情?: string;
};

type 生命周期日志上下文值 = {
  日志: 生命周期日志[];
  追加日志: (输入: Omit<生命周期日志, "id" | "时间戳">) => void;
  清空日志: () => void;
};

const 生命周期日志上下文 = createContext<生命周期日志上下文值 | null>(null);

export function LifecycleLogProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [日志, 设置日志] = useState<生命周期日志[]>([]);
  const 自增ID = useRef(1);

  const 追加日志 = useCallback(
    (输入: Omit<生命周期日志, "id" | "时间戳">) => {
      const 新日志: 生命周期日志 = {
        id: 自增ID.current++,
        时间戳: Date.now(),
        ...输入,
      };
      设置日志((旧) => [...旧, 新日志]);
    },
    [],
  );

  const 清空日志 = useCallback(() => {
    设置日志([]);
  }, []);

  const 值 = useMemo<生命周期日志上下文值>(
    () => ({ 日志, 追加日志, 清空日志 }),
    [日志, 追加日志, 清空日志],
  );

  return <生命周期日志上下文.Provider value={值}>{children}</生命周期日志上下文.Provider>;
}

export function useLifecycleLog() {
  const 上下文 = useContext(生命周期日志上下文);
  if (!上下文) {
    throw new Error("useLifecycleLog 必须在 <LifecycleLogProvider> 内使用");
  }
  return 上下文;
}
