import { ArrowDown, ArrowRight, ArrowUpRight, PackageOpen } from "lucide-react";
import Link from "next/link";
import { type ProductCard, type StoreImage, listStoreCategories, listStoreProducts } from "@javis-market/api";
import { formatMoney } from "@javis-market/shared";
import { EmptyState } from "@/components/store/empty-state";
import { ProductGrid } from "@/components/store/product-card";
import { ProductImage } from "@/components/store/product-image";
import { SectionHead } from "@/components/store/section-head";

/** Imagen decorativa (el texto del enlace ya nombra el producto o la categoría). */
const decorative = (image: StoreImage | null) => (image ? { ...image, alt: "" } : null);

const PROMISES = [
  {
    title: "Live stock",
    body: "Availability on every product is real. When only a few units are left, we tell you before you add them.",
  },
  {
    title: "Prices in US dollars",
    body: "Every price is listed in USD, and each size or option shows its own price. No guessing at the shelf.",
  },
  {
    title: "Your cart, kept",
    body: "Your cart is saved on this device, so you can build your list over the week and come back to it anytime.",
  },
] as const;

// Portada editorial: portada a pantalla completa, índice de pasillos, novedades y compromisos de la tienda.
export default async function HomePage() {
  const [categories, latest] = await Promise.all([listStoreCategories(), listStoreProducts({ pageSize: 10 })]);
  const aisles = await Promise.all(
    categories.map(async (category) => ({
      category,
      products: (await listStoreProducts({ categorySlug: category.slug, pageSize: 3 })).items,
    })),
  );
  // Collage de portada: productos con foto, primero los disponibles.
  const featured = [...latest.items]
    .filter((p) => p.image)
    .sort((a, b) => Number(b.inStock) - Number(a.inStock))
    .slice(0, 3);

  return (
    <>
      <Hero featured={featured} categoryNames={categories.map((c) => c.name)} />

      {aisles.length > 0 ? (
        <section id="aisles" aria-labelledby="aisles-title" className="mx-auto max-w-shop px-page pt-28 lg:pt-40">
          <SectionHead
            id="aisles-title"
            eyebrow="The aisles"
            title={
              <>
                Shop by <em>aisle</em>
              </>
            }
          >
            {categories.length} aisles, from pantry staples to personal care. Pick one and browse everything it holds.
          </SectionHead>

          <ol className="mt-14 border-t border-hair lg:mt-20">
            {aisles.map(({ category, products }, index) => (
              <li key={category.id} className="border-b border-hair">
                <Link
                  href={`/categories/${category.slug}`}
                  className="group grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-x-4 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_auto_auto] sm:gap-x-8 lg:grid-cols-[5rem_minmax(0,1fr)_14rem_auto_auto] lg:py-8"
                >
                  <span className="text-small font-semibold text-ink-subtle tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 truncate font-headline text-[clamp(1.875rem,1.2rem+2.6vw,3.75rem)] leading-none text-ink transition-[color,translate] duration-700 ease-expo group-hover:translate-x-3 group-hover:text-brand-ink">
                    {category.name}
                  </span>
                  <span aria-hidden className="hidden items-center lg:flex">
                    {products
                      .filter((p) => p.image)
                      .slice(0, 3)
                      .map((product, i) => (
                        <span
                          key={product.id}
                          className="relative -ml-3 size-16 overflow-hidden rounded-full border-2 border-paper bg-tile transition-transform duration-700 ease-expo group-hover:-translate-y-1 first:ml-0"
                          style={{ transitionDelay: `${i * 60}ms` }}
                        >
                          <ProductImage image={decorative(product.image)} sizes="64px" className="p-[14%]" />
                        </span>
                      ))}
                  </span>
                  <span className="hidden text-small text-ink-muted sm:block">
                    {category.productCount} {category.productCount === 1 ? "product" : "products"}
                  </span>
                  <span
                    aria-hidden
                    className="flex size-11 items-center justify-center rounded-full border border-hair-strong text-ink transition-colors duration-500 group-hover:border-brand group-hover:bg-brand group-hover:text-navy lg:size-14"
                  >
                    <ArrowUpRight className="size-5 transition-transform duration-500 ease-expo group-hover:rotate-45" />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <section
        aria-labelledby="promise-title"
        className="mt-28 bg-night text-white [--eyebrow-color:var(--color-brand)] [--headline-accent:var(--color-brand)] on-dark lg:mt-40"
      >
        <div className="mx-auto max-w-shop px-page py-24 lg:py-36">
          <div className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow">How we shop</p>
              <h2 id="promise-title" className="mt-6 font-headline text-head">
                Your best <em>choice</em>, every day.
              </h2>
            </div>
            <p className="text-body text-steel lg:col-span-4 lg:col-start-9">
              A neighborhood market, online: clear prices, honest stock and a cart that waits for you.
            </p>
          </div>
          <ol className="mt-16 grid gap-px bg-night-line md:grid-cols-3 lg:mt-24">
            {PROMISES.map((promise, index) => (
              <li key={promise.title} className="bg-night pt-8 pb-2 md:pr-10 md:pl-0 md:[&:not(:first-child)]:pl-10">
                <span className="font-headline text-lead text-brand italic">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-lg font-bold">{promise.title}</h3>
                <p className="mt-3 max-w-sm text-body text-steel">{promise.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="latest-title" className="mx-auto max-w-shop px-page pt-28 lg:pt-40">
        {latest.items.length > 0 ? (
          <>
            <SectionHead
              id="latest-title"
              eyebrow="Just in"
              title={
                <>
                  New on the <em>shelf</em>
                </>
              }
              action={
                <Link href="/products" className="btn btn-outline">
                  See all {latest.totalItems} products
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              }
            >
              The latest additions to the catalog, with live availability.
            </SectionHead>
            <div className="mt-14 lg:mt-20">
              <ProductGrid products={latest.items} columns="wide" />
            </div>
          </>
        ) : (
          <EmptyState icon={PackageOpen} title="No products available yet">
            Our catalog is being prepared. Please check back soon.
          </EmptyState>
        )}
      </section>
    </>
  );
}

/** Portada a pantalla completa: titular, acciones y un collage con productos reales del catálogo. */
function Hero({
  featured,
  categoryNames,
}: {
  readonly featured: readonly ProductCard[];
  readonly categoryNames: readonly string[];
}) {
  const lines = ["Everyday groceries,", "home essentials,"];
  return (
    <section className="relative overflow-hidden bg-night text-white [--eyebrow-color:var(--color-brand)] [--headline-accent:var(--color-brand)] on-dark">
      <div className="relative mx-auto grid max-w-shop gap-x-6 gap-y-16 px-page pt-14 pb-16 lg:min-h-[calc(100svh-5rem-4.75rem)] lg:grid-cols-12 lg:items-center lg:pt-16 lg:pb-20">
        <div className="lg:col-span-7">
          <p className="eyebrow animate-fade">Your best choice</p>
          <h1 className="mt-7 font-headline text-display">
            {lines.map((line, i) => (
              <span key={line} className="reveal-line">
                <span className="block animate-rise" style={{ animationDelay: `${120 + i * 90}ms` }}>
                  {line}
                </span>
              </span>
            ))}
            <span className="reveal-line">
              <em className="block animate-rise" style={{ animationDelay: "300ms" }}>
                one cart.
              </em>
            </span>
          </h1>
          <p
            className="mt-8 max-w-[34rem] animate-fade text-body text-steel sm:text-lg"
            style={{ animationDelay: "450ms" }}
          >
            Pantry staples, drinks, snacks, household and personal care products, with live stock and every price in US
            dollars.
          </p>
          <div
            className="mt-10 flex animate-fade flex-wrap items-center gap-x-8 gap-y-5"
            style={{ animationDelay: "560ms" }}
          >
            <Link href="/products" className="btn btn-primary">
              Shop all products
              <ArrowRight aria-hidden className="size-4" />
            </Link>
            {categoryNames.length > 0 ? (
              <a
                href="#aisles"
                className="link-u inline-flex items-center gap-2 text-small font-bold tracking-[0.05em]"
              >
                Browse the aisles
                <ArrowDown aria-hidden className="size-4" />
              </a>
            ) : null}
          </div>
        </div>

        {featured.length > 0 ? <Collage products={featured} /> : null}
      </div>

      {categoryNames.length > 0 ? <Marquee items={categoryNames} /> : null}
    </section>
  );
}

/**
 * Tres productos en baldosas flotantes alrededor del punto naranja de la "i" del logo. Decorativo para lectores de
 * pantalla y teclado: los mismos productos están enlazados en "New on the shelf".
 */
function Collage({ products }: { readonly products: readonly ProductCard[] }) {
  const slots = [
    "right-[2%] top-0 w-[56%] rotate-[2.5deg]",
    "left-0 top-[47%] w-[44%] -rotate-[3.5deg]",
    "right-[4%] bottom-0 w-[40%] rotate-[-1deg]",
  ];
  return (
    <div className="relative mx-auto aspect-[5/6] w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
      <span aria-hidden className="absolute top-[20%] left-[8%] size-[50%] rounded-full bg-brand" />
      <span aria-hidden className="absolute top-[6%] left-[30%] size-[11%] rounded-full bg-leaf-bright/80" />
      {products.map((product, i) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
          aria-hidden
          tabIndex={-1}
          className={`group absolute block animate-fade ${slots[i]}`}
          style={{ animationDelay: `${380 + i * 140}ms` }}
        >
          <span className="block bg-paper p-2 shadow-float transition-transform duration-700 ease-expo group-hover:-translate-y-2 sm:p-2.5">
            <span className="relative block aspect-square overflow-hidden bg-tile">
              <ProductImage
                image={product.image}
                sizes="(min-width: 1024px) 22vw, 50vw"
                priority
                className="p-[12%] transition-transform duration-700 ease-expo group-hover:scale-105"
              />
            </span>
            <span className="flex items-baseline justify-between gap-3 px-1 pt-2.5 pb-0.5 text-ink">
              <span className="truncate text-xs font-semibold sm:text-sm">{product.name}</span>
              <span className="shrink-0 font-headline text-base tabular-nums sm:text-lg">
                {formatMoney(product.price)}
              </span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Cinta con los nombres de las categorías desplazándose en bucle (decorativa: la navegación real está arriba). */
function Marquee({ items }: { readonly items: readonly string[] }) {
  // Se repite hasta llenar holgadamente una pantalla; la animación desplaza la mitad exacta del contenido.
  const run = Array.from({ length: Math.max(2, Math.ceil(10 / items.length)) }, () => items).flat();
  const half = (
    <span className="flex shrink-0 items-center">
      {run.map((name, i) => (
        <span key={i} className="flex items-center">
          <span className="px-8 font-headline text-[clamp(1.75rem,1.2rem+1.8vw,3rem)] italic">{name}</span>
          <span className="size-2.5 rounded-full bg-brand" />
        </span>
      ))}
    </span>
  );
  return (
    <div aria-hidden className="overflow-hidden border-t border-night-line py-5 text-white/85">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {half}
        {half}
      </div>
    </div>
  );
}
