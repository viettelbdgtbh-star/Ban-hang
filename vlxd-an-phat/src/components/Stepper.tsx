const STEPS = ["Giỏ hàng", "Thông tin giao hàng", "Xác nhận"];

export function Stepper({ current }: { current: 0 | 1 | 2 }) {
  return (
    <ol className="mb-6 flex items-center gap-2 text-sm" aria-label="Các bước đặt hàng">
      {STEPS.map((s, i) => (
        <li key={s} className="flex flex-1 items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${i <= current ? "bg-brand-600 text-white" : "bg-surface-50 text-ink-muted ring-1 ring-line"}`}>{i + 1}</span>
          <span className={`hidden font-medium sm:inline ${i === current ? "text-ink" : "text-ink-muted"}`}>{s}</span>
          {i < STEPS.length - 1 && <span className={`h-px flex-1 ${i < current ? "bg-brand-600" : "bg-line"}`} aria-hidden />}
        </li>
      ))}
    </ol>
  );
}
