import { Check } from "lucide-react";

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-24 z-[60] flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      <div className="animate-slide-up inline-flex items-center gap-2.5 rounded-lg border-2 border-volt bg-arena px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-xl">
        <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-volt text-arena">
          <Check className="h-3 w-3 stroke-[3]" />
        </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
