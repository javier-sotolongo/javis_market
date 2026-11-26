import { formatMoney, type Money } from "@javis-market/shared";

/** Precio en USD. `from` indica que hay variantes con precios distintos (se muestra el mínimo). */
export function Price({
  price,
  from = false,
  compareAt = null,
  size = "md",
}: {
  readonly price: Money;
  readonly from?: boolean;
  readonly compareAt?: Money | null;
  readonly size?: "md" | "lg";
}) {
  const showCompare = compareAt !== null && compareAt.amountCents > price.amountCents;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      {from ? <span className="text-xs font-semibold tracking-wide text-ink-subtle uppercase">From</span> : null}
      <span
        className={`font-headline text-ink lining-nums tabular-nums ${size === "lg" ? "text-[2.75rem] leading-none" : "text-2xl"}`}
      >
        {formatMoney(price)}
      </span>
      {showCompare ? (
        <span className="text-lg text-ink-subtle">
          <span className="sr-only">Regular price </span>
          <s>{formatMoney(compareAt)}</s>
        </span>
      ) : null}
    </p>
  );
}
