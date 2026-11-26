import type { ReactNode } from "react";

/**
 * Cabecera de sección editorial sobre la retícula de 12 columnas: antetítulo y titular grande a la izquierda,
 * texto de apoyo (y acción opcional) a la derecha, alineados por la base.
 */
export function SectionHead({
  id,
  eyebrow,
  title,
  children,
  action,
  as: Heading = "h2",
}: {
  readonly id?: string;
  readonly eyebrow?: string;
  readonly title: ReactNode;
  readonly children?: ReactNode;
  readonly action?: ReactNode;
  readonly as?: "h1" | "h2";
}) {
  return (
    <div className="grid gap-x-6 gap-y-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        {eyebrow ? <p className="eyebrow mb-5">{eyebrow}</p> : null}
        <Heading id={id} className="font-headline text-head text-ink">
          {title}
        </Heading>
      </div>
      {children || action ? (
        <div className="grid justify-items-start gap-6 lg:col-span-4 lg:col-start-9">
          {children ? <div className="max-w-md text-body text-ink-muted">{children}</div> : null}
          {action}
        </div>
      ) : null}
    </div>
  );
}
