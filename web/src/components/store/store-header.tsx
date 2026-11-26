import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { CategoryNav } from "./category-nav";
import { HeaderShell } from "./header-shell";
import { SearchForm } from "./search-form";

/** Logo enlazado a la portada. `tone="reversed"` para fondos oscuros. */
export function Wordmark({
  tone = "color",
  variant = "wordmark",
  className = "h-10 w-auto md:h-12",
}: {
  readonly tone?: "color" | "reversed";
  readonly variant?: "wordmark" | "full";
  readonly className?: string;
}) {
  return (
    <Link href="/" className="flex shrink-0 items-center" aria-label="Javis Market home">
      <Logo tone={tone} variant={variant} className={className} priority={tone === "color"} />
    </Link>
  );
}

export function StoreHeader({
  categories,
  cartCount,
}: {
  readonly categories: readonly { readonly id: string; readonly name: string; readonly slug: string }[];
  readonly cartCount: number;
}) {
  return (
    <HeaderShell>
      <div className="mx-auto max-w-shop px-page">
        <div className="flex h-[4.5rem] items-center gap-6 md:h-20 xl:gap-10">
          <Wordmark />
          {categories.length > 0 ? (
            <div className="hidden min-w-0 xl:block">
              <CategoryNav categories={categories} variant="inline" />
            </div>
          ) : null}
          <div className="ml-auto hidden w-[min(24rem,32vw)] md:block">
            <SearchForm />
          </div>
          <Link
            href="/cart"
            className="btn btn-dark btn-sm ml-auto gap-2.5 px-4 md:ml-0 md:px-5"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          >
            <ShoppingBag aria-hidden className="size-[1.125rem]" strokeWidth={2} />
            <span className="hidden sm:inline">Cart</span>
            <span
              aria-hidden
              className={`flex h-[1.375rem] min-w-[1.375rem] items-center justify-center rounded-full px-1.5 text-[0.6875rem] font-extrabold tracking-normal tabular-nums ${
                cartCount > 0 ? "bg-brand text-navy" : "bg-white/15 text-white"
              }`}
            >
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>
        </div>
        <div className="pb-3 md:hidden">
          <SearchForm />
        </div>
      </div>
      {categories.length > 0 ? (
        <div className="border-t border-hair xl:hidden">
          <div className="mx-auto max-w-shop px-page">
            <CategoryNav categories={categories} variant="scroll" />
          </div>
        </div>
      ) : null}
    </HeaderShell>
  );
}
