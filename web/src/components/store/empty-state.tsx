import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyState({
  icon: Icon,
  title,
  children,
  action,
}: {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly children?: ReactNode;
  readonly action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center border border-hair px-6 py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-paper-deep text-ink-muted">
        <Icon aria-hidden className="size-7" strokeWidth={1.5} />
      </span>
      <h2 className="mt-6 font-headline text-lead text-ink">{title}</h2>
      {children ? <div className="mt-3 max-w-md text-body text-ink-muted">{children}</div> : null}
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
