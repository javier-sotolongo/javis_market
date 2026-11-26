"use client";

import { Check, LoaderCircle, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { startTransition, useActionState, useState } from "react";
import type { Money } from "@javis-market/shared";
import { type ActionState, IDLE } from "@/lib/action-state";
import { Price } from "./price";
import { QuantityStepper } from "./quantity-stepper";
import { StockStatus } from "./stock-status";

interface PurchasableVariant {
  readonly id: string;
  readonly title: string;
  readonly sku: string;
  readonly price: Money;
  readonly compareAtPrice: Money | null;
  readonly available: number;
}

const MAX_PER_LINE = 20;

/** Precio, opción, cantidad y acción principal de la ficha. Solo envía variante y cantidad; el servidor valida. */
export function ProductPurchase({
  variants,
  addToCart,
}: {
  readonly variants: readonly PurchasableVariant[];
  readonly addToCart: (state: ActionState, formData: FormData) => Promise<ActionState>;
}) {
  const firstAvailable = variants.find((v) => v.available > 0) ?? variants[0]!;
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [quantity, setQuantity] = useState(1);
  const [state, action, pending] = useActionState(addToCart, IDLE);
  const selected = variants.find((v) => v.id === variantId) ?? firstAvailable;
  const maxQuantity = Math.max(1, Math.min(selected.available, MAX_PER_LINE));
  const soldOut = selected.available === 0;
  const hasOptions = variants.length > 1;

  return (
    <form
      className="space-y-8"
      onSubmit={(event) => {
        event.preventDefault();
        startTransition(() => action(new FormData(event.currentTarget)));
      }}
    >
      <div>
        <Price price={selected.price} compareAt={selected.compareAtPrice} size="lg" />
        <StockStatus inStock={!soldOut} available={selected.available} className="mt-4" />
      </div>

      {hasOptions ? (
        <fieldset>
          <legend className="mb-3 text-xs font-bold tracking-[0.18em] text-ink-subtle uppercase">
            Size / option · <span className="text-ink">{selected.title}</span>
          </legend>
          <div className="flex flex-wrap gap-2">
            {variants.map((variant) => (
              <label
                key={variant.id}
                className={`flex min-h-12 cursor-pointer flex-col justify-center border px-5 py-1.5 text-small transition-colors duration-300 has-checked:border-ink has-checked:bg-ink has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand ${
                  variant.available === 0
                    ? "border-hair text-ink-subtle line-through decoration-1"
                    : "border-hair-strong text-ink hover:border-ink"
                }`}
              >
                <input
                  type="radio"
                  name="variantId"
                  value={variant.id}
                  checked={variant.id === variantId}
                  onChange={() => {
                    setVariantId(variant.id);
                    setQuantity(1);
                  }}
                  className="sr-only"
                />
                <span className="font-semibold">{variant.title}</span>
                {variant.available === 0 ? <span className="text-xs no-underline">Out of stock</span> : null}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <input type="hidden" name="variantId" value={selected.id} />
      )}

      {soldOut ? (
        <button type="button" disabled className="btn btn-outline w-full">
          {hasOptions ? "This option is unavailable" : "Currently unavailable"}
        </button>
      ) : (
        <div className="flex flex-wrap items-stretch gap-3">
          <QuantityStepper
            id="quantity"
            name="quantity"
            value={Math.min(quantity, maxQuantity)}
            max={maxQuantity}
            onChange={setQuantity}
          />
          <button type="submit" disabled={pending} className="btn btn-primary min-h-12 min-w-48 flex-1">
            {pending ? (
              <LoaderCircle aria-hidden className="size-5 animate-spin" />
            ) : (
              <ShoppingCart aria-hidden className="size-5" />
            )}
            {pending ? "Adding…" : "Add to cart"}
          </button>
        </div>
      )}

      <div aria-live="polite">
        {state.status === "error" ? (
          <p
            role="alert"
            className="border-l-2 border-danger bg-danger-soft px-4 py-3 text-small font-semibold text-danger"
          >
            {state.message}
          </p>
        ) : null}
        {state.status === "success" ? (
          <p className="flex flex-wrap items-center justify-between gap-2 border-l-2 border-success bg-success-soft px-4 py-3 text-small font-semibold text-success">
            <span className="flex items-center gap-2">
              <Check aria-hidden className="size-4" />
              Added to your cart.
            </span>
            <Link href="/cart" className="link-u font-bold">
              View cart
            </Link>
          </p>
        ) : null}
      </div>

      <p className="text-xs tracking-wide text-ink-subtle">SKU {selected.sku}</p>
    </form>
  );
}
