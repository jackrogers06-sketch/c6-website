/** Shown on /preview next to content that must be approved before publication. */
export function ApprovalTag({ label = "Awaiting approval: hidden on the live site" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-current px-3 py-1 font-display text-[11px] uppercase tracking-[0.18em] opacity-80">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-current" />
      {label}
    </span>
  );
}
