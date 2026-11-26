import { ArrowLeft, CircleAlert, Info, ShoppingBag, Trash2 } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MAX_QUANTITY_PER_LINE, getCart } from "@javis-market/api";
import { formatMoney } from "@javis-market/shared";
import { CartLineQuantity } from "@/components/store/cart-line-quantity";
import { EmptyState } from "@/components/store/empty-state";
import { ProductImage } from "@/components/store/product-image";
import { ActionButton } from "@/components/ui/action-button";
import { getCartToken } from "@/lib/server/cart-cookie";
import { removeCartLineAction, updateCartLineAction } from "./actions";

export const metadata: Metadata = { title: "Your cart", robots: { index: false } };

export default async function CartPage() {
  const cart = await getCart(await getCartToken());

  if (cart.lines.length === 0) {
    return (
      <div className="mx-auto max-w-shop px-page pt-12 lg:pt-20">
        <h1 className="sr-only">Your cart</h1>
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          action={
            <Link href="/products" className="btn btn-primary">
              Browse products
            </Link>
          }
        >
          Add products from the catalog and they will appear here.
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-shop px-page">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-hair pt-12 pb-10 lg:mb-14 lg:pt-20 lg:pb-14">
        <div>
          <p className="eyebrow">
            {cart.itemCount} {cart.itemCount === 1 ? "item" : "items"}
          </p>
          <h1 className="mt-5 font-headline text-display text-ink">
            Your <em>cart</em>
          </h1>
        </div>
        <Link href="/products" className="link-u inline-flex min-h-11 items-center gap-2 text-small font-bold text-ink">
          <ArrowLeft aria-hidden className="size-4" />
          Continue shopping
        </Link>
      </div>

      {cart.hasIssues ? (
        <p
          role="status"
          className="mb-8 flex items-start gap-2 border-l-2 border-warning bg-warning-soft px-4 py-3 text-small font-semibold text-warning"
        >
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          Some items in your cart changed availability. Please review them below.
        </p>
      ) : null}

      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_26rem] xl:gap-20">
        <ul className="divide-y divide-hair border-y border-hair">
          {cart.lines.map((line) => {
            const max = Math.max(1, Math.min(MAX_QUANTITY_PER_LINE, line.available));
            const unavailable = line.issue === "unavailable";
            return (
              <li key={line.id} className="flex gap-4 py-6 sm:gap-8">
                <Link
                  href={`/products/${line.productSlug}`}
                  tabIndex={-1}
                  aria-hidden
                  className={`relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-tile sm:w-32 ${unavailable ? "opacity-50 grayscale" : ""}`}
                >
                  <ProductImage
                    image={line.imageUrl ? { url: line.imageUrl, alt: "", width: 0, height: 0 } : null}
                    sizes="112px"
                    className="p-[8%]"
                  />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <Link
                        href={`/products/${line.productSlug}`}
                        className="line-clamp-2 text-body font-semibold text-ink decoration-brand underline-offset-4 hover:underline"
                      >
                        {line.productName}
                      </Link>
                      <p className="mt-1 text-small text-ink-subtle">
                        {line.variantTitle !== "Default" ? `${line.variantTitle} · ` : ""}
                        {formatMoney(line.unitPrice)} each
                      </p>
                    </div>
                    <p className="shrink-0 font-headline text-2xl leading-none text-ink lining-nums tabular-nums">
                      {unavailable ? "—" : formatMoney(line.lineTotal)}
                    </p>
                  </div>

                  {unavailable ? (
                    <p className="flex items-center gap-1.5 text-sm font-medium text-danger">
                      <CircleAlert aria-hidden className="size-4" />
                      No longer available. Please remove it.
                    </p>
                  ) : null}
                  {line.issue === "insufficient_stock" ? (
                    <p className="flex items-center gap-1.5 text-sm font-medium text-warning">
                      <CircleAlert aria-hidden className="size-4" />
                      Only {line.available} left. Please reduce the quantity.
                    </p>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    {unavailable ? (
                      <span />
                    ) : (
                      <CartLineQuantity
                        key={`${line.id}-${line.quantity}`}
                        action={updateCartLineAction.bind(null, line.id)}
                        lineId={line.id}
                        quantity={line.quantity}
                        max={max}
                        productName={line.productName}
                      />
                    )}
                    <ActionButton
                      action={removeCartLineAction.bind(null, line.id)}
                      variant="ghost"
                      className="-mr-2 min-h-10 px-2 text-sm"
                      title={`Remove ${line.productName}`}
                    >
                      <Trash2 aria-hidden className="size-4" />
                      <span className="sr-only sm:not-sr-only">Remove</span>
                    </ActionButton>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside aria-labelledby="summary-title" className="bg-night p-7 text-white on-dark lg:sticky lg:top-28 lg:p-9">
          <h2 id="summary-title" className="font-headline text-lead">
            Order summary
          </h2>
          <dl className="mt-8 space-y-3.5 text-small">
            <div className="flex justify-between gap-4">
              <dt className="text-steel">Items ({cart.itemCount})</dt>
              <dd className="font-semibold tabular-nums">{formatMoney(cart.subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-steel">Shipping</dt>
              <dd className="text-steel">Calculated at checkout</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-steel">Taxes</dt>
              <dd className="text-steel">Calculated at checkout</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-night-line pt-6">
              <dt className="font-semibold">Subtotal</dt>
              <dd className="font-headline text-[2.5rem] leading-none lining-nums tabular-nums">
                {formatMoney(cart.subtotal)}
              </dd>
            </div>
          </dl>
          <button type="button" disabled className="btn btn-light mt-8 w-full">
            Checkout
          </button>
          <p className="mt-4 flex items-start gap-2 text-xs text-steel">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
            Online checkout is not available yet. Your cart is saved on this device.
          </p>
        </aside>
      </div>
    </div>
  );
}
