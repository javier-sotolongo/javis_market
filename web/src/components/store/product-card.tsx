import Link from "next/link";
import type { ProductCard as ProductCardData } from "@javis-market/api";
import { formatMoney } from "@javis-market/shared";
import { addToCartAction } from "@/app/(store)/cart/actions";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductImage } from "./product-image";

const CARD_IMAGE_SIZES = "(min-width: 1536px) 18vw, (min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw";

/**
 * Tarjeta de producto sin caja: baldosa de foto, marca, nombre y precio en tipografía de titular.
 * La baldosa y el nombre enlazan a la ficha; la acción de compra ("Add" u "Options") es un control hermano
 * superpuesto a la baldosa, nunca anidado dentro del enlace. Sin stock no hay acción de compra.
 */
export function ProductCard({
  product,
  priority = false,
}: {
  readonly product: ProductCardData;
  readonly priority?: boolean;
}) {
  const href = `/products/${product.slug}`;
  const detail = product.presentation ?? (product.variantCount > 1 ? `${product.variantCount} sizes` : null);

  return (
    <article className="group flex h-full flex-col">
      <div className="relative">
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden
          className={`relative block aspect-[4/5] overflow-hidden bg-tile ${product.inStock ? "" : "opacity-60 grayscale"}`}
        >
          <ProductImage
            image={product.image}
            sizes={CARD_IMAGE_SIZES}
            priority={priority}
            className="p-[13%] transition-transform duration-700 ease-expo group-hover:scale-[1.06]"
          />
        </Link>
        {!product.inStock ? (
          <span className="absolute top-3 left-3 bg-paper px-2.5 py-1 text-[0.6875rem] font-bold tracking-[0.14em] text-ink uppercase">
            Sold out
          </span>
        ) : null}
        <div className="absolute right-3 bottom-3">
          {!product.inStock ? null : product.quickAddVariantId ? (
            <AddToCartButton
              action={addToCartAction}
              variantId={product.quickAddVariantId}
              productName={product.name}
            />
          ) : (
            <Link href={href} aria-label={`Choose a size for ${product.name}`} className="btn btn-light min-h-10 px-4">
              Options
            </Link>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        {product.brand ? (
          <p className="truncate text-[0.6875rem] font-bold tracking-[0.16em] text-ink-subtle uppercase">
            {product.brand}
          </p>
        ) : null}
        <h3 className="mt-1 line-clamp-2 text-[0.9375rem] leading-snug font-semibold text-ink">
          <Link href={href} className="decoration-brand decoration-1 underline-offset-4 hover:underline">
            {product.name}
          </Link>
        </h3>
        {detail ? <p className="mt-0.5 truncate text-small text-ink-subtle">{detail}</p> : null}
        <p className="mt-auto pt-3 font-headline text-[1.625rem] leading-none text-ink lining-nums tabular-nums">
          {product.hasPriceRange ? (
            <span className="mr-1.5 font-sans text-xs font-semibold tracking-wide text-ink-subtle uppercase">From</span>
          ) : null}
          {formatMoney(product.price)}
        </p>
      </div>
    </article>
  );
}

export function ProductGrid({
  products,
  priorityCount = 0,
  columns = "catalog",
}: {
  readonly products: readonly ProductCardData[];
  readonly priorityCount?: number;
  /** "catalog": junto a la barra lateral; "wide": a todo el ancho (portada, relacionados). */
  readonly columns?: "catalog" | "wide";
}) {
  const grid =
    columns === "wide"
      ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5"
      : "grid-cols-2 md:grid-cols-3 2xl:grid-cols-4";
  return (
    <ul className={`grid ${grid} gap-x-3 gap-y-12 sm:gap-x-5 lg:gap-x-6 lg:gap-y-16`}>
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
