import { PackageOpen, SearchX, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { listStoreCategories, listStoreProducts, parseStoreSort } from "@javis-market/api";
import { Pagination } from "@/components/ui/pagination";
import { EmptyState } from "../empty-state";
import { ProductGrid } from "../product-card";
import { ActiveFilters } from "./active-filters";
import { CatalogFilters } from "./catalog-filters";
import type { CatalogParams } from "./catalog-url";
import { SortControl } from "./sort-control";

/**
 * Vista de catálogo compartida por /products y /categories/[slug]: filtros reales (categoría, disponibilidad),
 * búsqueda y orden aplicados en la base de datos sobre todo el catálogo, con paginación.
 */
export async function CatalogView({
  params,
  category,
}: {
  readonly params: CatalogParams;
  readonly category: { readonly name: string; readonly slug: string; readonly description: string } | null;
}) {
  const basePath = category ? `/categories/${category.slug}` : "/products";
  const sort = parseStoreSort(params.sort);
  const [result, categories] = await Promise.all([
    listStoreProducts({
      ...(category ? { categorySlug: category.slug } : {}),
      ...(params.q ? { search: params.q } : {}),
      sort,
      inStockOnly: params.stock === "in",
      page: params.page,
    }),
    listStoreCategories(),
  ]);
  const filtered = Boolean(params.q || params.stock === "in" || category);
  const firstItem = (result.page - 1) * result.pageSize + 1;
  const lastItem = firstItem + result.items.length - 1;
  const countText =
    result.totalItems === 0
      ? "No products"
      : result.totalPages > 1
        ? `Showing ${firstItem}–${lastItem} of ${result.totalItems} products`
        : `${result.totalItems} ${result.totalItems === 1 ? "product" : "products"}`;

  const eyebrow = category ? "Aisle" : params.q ? "Search" : "The catalog";

  return (
    <div className="mx-auto max-w-shop px-page">
      <header className="grid gap-x-6 gap-y-6 border-b border-hair pt-12 pb-10 lg:grid-cols-12 lg:items-end lg:pt-20 lg:pb-14">
        <div className="min-w-0 lg:col-span-8">
          <p className="eyebrow">{eyebrow}</p>
          <h1
            id="catalog-title"
            className={`mt-5 font-headline text-ink ${params.q ? "text-head break-words" : "text-display"}`}
          >
            {category ? (
              category.name
            ) : params.q ? (
              <>
                Results for <em>“{params.q}”</em>
              </>
            ) : (
              <>
                All <em>products</em>
              </>
            )}
          </h1>
        </div>
        <div className="max-w-md text-body text-ink-muted lg:col-span-4">
          <p aria-live="polite" className="font-semibold text-ink">
            {countText}
          </p>
          {category?.description ? <p className="mt-2">{category.description}</p> : null}
        </div>
      </header>

      <div className="pt-8 lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-14 lg:pt-12 xl:gap-20">
        <aside className="hidden lg:block" aria-label="Filters">
          <div className="sticky top-28">
            <CatalogFilters
              categories={categories}
              activeSlug={category?.slug ?? null}
              basePath={basePath}
              params={params}
              idPrefix="desktop"
            />
          </div>
        </aside>

        <section aria-labelledby="catalog-title" className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair pb-5">
            <div className="min-w-0 flex-1 empty:hidden">
              <ActiveFilters basePath={basePath} params={params} category={category} />
            </div>
            <div className="ml-auto flex items-center gap-2">
              <details className="relative lg:hidden">
                <summary className="flex h-11 cursor-pointer list-none items-center gap-2 border border-hair-strong px-4 text-small font-bold text-ink transition-colors hover:border-ink [&::-webkit-details-marker]:hidden">
                  <SlidersHorizontal aria-hidden className="size-4" />
                  Filters
                </summary>
                <div className="absolute right-0 z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] border border-hair bg-paper p-5 shadow-raised sm:right-auto sm:left-0">
                  <CatalogFilters
                    categories={categories}
                    activeSlug={category?.slug ?? null}
                    basePath={basePath}
                    params={params}
                    idPrefix="mobile"
                  />
                </div>
              </details>
              <SortControl basePath={basePath} params={params} />
            </div>
          </div>

          <div className="mt-10">
            {result.items.length > 0 ? (
              <ProductGrid products={result.items} priorityCount={4} />
            ) : filtered ? (
              <EmptyState
                icon={SearchX}
                title="No products match your filters"
                action={
                  <Link href="/products" className="btn btn-primary">
                    Clear filters
                  </Link>
                }
              >
                Try a different search term, another category or include out-of-stock items.
              </EmptyState>
            ) : (
              <EmptyState icon={PackageOpen} title="No products available yet">
                Our catalog is being prepared. Please check back soon.
              </EmptyState>
            )}
          </div>

          <Pagination
            page={result.page}
            totalPages={result.totalPages}
            basePath={basePath}
            className="mt-20 border-t border-hair pt-8"
            params={{
              q: params.q,
              sort: sort === "newest" ? undefined : sort,
              stock: params.stock === "in" ? "in" : undefined,
            }}
          />
        </section>
      </div>
    </div>
  );
}
