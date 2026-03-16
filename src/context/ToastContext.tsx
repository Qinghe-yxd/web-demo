/** 本文件提供全局 Toast 能力，用于承载加购、删除、结算等轻反馈消息。 */
/* eslint-disable react-refresh/only-export-components */

import { CheckCircle2, Info, TriangleAlert, X } from "lucide-react";
import { createContext, useCallback, useMemo, useState, type ReactNode } from "react";
import type { ToastPayload } from "../types/store";

interface ToastItem extends Required<ToastPayload> {
  id: string;
}

interface ToastContextValue {
  showToast: (payload: ToastPayload) => void;
}

export const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toneMap = {
  success: {
    icon: CheckCircle2,
    className: "border-emerald-200 bg-emerald-50/90 text-emerald-900",
  },
  info: {
    icon: Info,
    className: "border-white/50 bg-white/90 text-slate-900",
  },
  warning: {
    icon: TriangleAlert,
    className: "border-amber-200 bg-amber-50/90 text-amber-950",
  },
} as const;

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const removeToast = useCallback((toastId: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== toastId));
  }, []);

  const showToast = useCallback(
    ({ tone = "info", ...payload }: ToastPayload) => {
      const id =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random()}`;

      setToasts((current) => [...current.slice(-2), { id, tone, ...payload }]);

      window.setTimeout(() => removeToast(id), 3200);
    },
    [removeToast],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-5 z-50 flex flex-col items-center gap-3 px-4">
        {toasts.map((toast) => {
          const tone = toneMap[toast.tone];
          const Icon = tone.icon;

          return (
            <div
              key={toast.id}
              className={`pointer-events-auto toast-enter flex w-full max-w-sm items-start gap-3 rounded-3xl border px-4 py-3 shadow-[0_20px_50px_rgba(15,23,42,0.16)] backdrop-blur ${tone.className}`}
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{toast.title}</p>
                <p className="mt-1 text-sm opacity-80">{toast.description}</p>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="rounded-full p-1 text-current/70 transition hover:bg-black/5 hover:text-current"
                aria-label="关闭提示"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
