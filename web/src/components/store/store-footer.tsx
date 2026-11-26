import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { BRAND_NAME } from "@javis-market/shared";
import { Wordmark } from "./store-header";

/** Pie: llamada final, enlaces en columnas y la marca a todo el ancho como cierre. */
export function StoreFooter({
  categories,
}: {
  readonly categories: readonly { readonly id: string; readonly name: string; readonly slug: string }[];
}) {
  const link = "inline-flex min-h-9 items-center text-steel transition-colors duration-300 hover:text-white";
  const heading = "text-xs font-bold tracking-[0.18em] text-white/50 uppercase";
  return (
    <footer className="mt-32 overflow-hidden bg-night text-white [--eyebrow-color:var(--color-brand)] [--headline-accent:var(--color-brand)] on-dark">
      <div className="mx-auto grid max-w-shop gap-x-6 gap-y-14 px-page pt-24 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow">Your best choice</p>
          <p className="mt-6 max-w-[14ch] font-headline text-head">
            Your pantry, <em>one search</em> away.
          </p>
          <Link href="/products" className="btn btn-light mt-10">
            Start shopping
            <ArrowUpRight aria-hidden className="size-4" />
          </Link>
        </div>

        <nav aria-label="Shop" className="lg:col-span-3 lg:col-start-8">
          <h2 className={heading}>Shop</h2>
          <ul className="mt-5 grid gap-0.5 text-body">
            <li>
              <Link href="/products" className={link}>
                All products
              </Link>
            </li>
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/categories/${category.slug}`} className={link}>
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid content-start gap-12 lg:col-span-2">
          <nav aria-label="Your order">
            <h2 className={heading}>Your order</h2>
            <ul className="mt-5 grid gap-0.5 text-body">
              <li>
                <Link href="/cart" className={link}>
                  Cart
                </Link>
              </li>
            </ul>
          </nav>
          <div>
            <h2 className={heading}>Currency</h2>
            <p className="mt-5 text-body text-steel">US dollars (USD)</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-shop px-page">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-night-line py-6 text-small text-steel">
          <Wordmark tone="reversed" className="h-9 w-auto" />
          <p>
            © {new Date().getFullYear()} {BRAND_NAME} · Online store for the United States
          </p>
        </div>
      </div>

      {/* Marca monumental de cierre, en contorno fino y entera dentro del pie. */}
      <p
        aria-hidden
        className="mx-auto max-w-shop px-page pt-6 pb-10 text-center font-headline text-[11.5vw] leading-[1.05] whitespace-nowrap text-transparent select-none [-webkit-text-stroke:1px_rgb(255_255_255/0.22)] 2xl:text-[10rem]"
      >
        Javis <em className="text-transparent! [-webkit-text-stroke:1px_var(--color-brand)]">Market</em>
      </p>
    </footer>
  );
}
