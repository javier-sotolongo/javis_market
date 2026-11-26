import { ArrowRight, ChevronRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreProduct, listStoreProducts } from "@javis-market/api";
import { ProductGrid } from "@/components/store/product-card";
import { ProductGallery } from "@/components/store/product-gallery";
import { ProductPurchase } from "@/components/store/product-purchase";
import { SectionHead } from "@/components/store/section-head";
import { addToCartAction } from "../../cart/actions";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getStoreProduct((await params).slug);
  if (!product) return { title: "Product not found" };
  const image = product.images[0];
  return {
    title: product.name,
    description: product.description.slice(0, 160) || undefined,
    ...(image ? { openGraph: { images: [{ url: image.url, width: image.width, height: image.height }] } } : {}),
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await getStoreProduct((await params).slug);
  if (!product) notFound();
  const category = product.categories[0];
  const related = category
    ? await listStoreProducts({ categorySlug: category.slug, excludeId: product.id, pageSize: 5 })
    : null;

  return (
    <div className="mx-auto max-w-shop px-page pt-6 lg:pt-10">
      <nav aria-label="Breadcrumb" className="mb-8 lg:mb-12">
        <ol className="flex flex-wrap items-center gap-1.5 text-small text-ink-muted">
          <li className="flex items-center gap-1.5">
            <Link href="/" className="link-u">
              Home
            </Link>
            <ChevronRight aria-hidden className="size-3.5 text-ink-subtle" />
          </li>
          <li className="flex items-center gap-1.5">
            <Link href={category ? `/categories/${category.slug}` : "/products"} className="link-u">
              {category ? category.name : "All products"}
            </Link>
            <ChevronRight aria-hidden className="size-3.5 text-ink-subtle" />
          </li>
          <li aria-current="page" className="max-w-[16rem] truncate font-semibold text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} name={product.name} />
        </div>
        <div className="min-w-0 lg:col-span-5 lg:pl-8 xl:col-span-4 xl:col-start-9 xl:pl-0">
          {product.brand ? <p className="eyebrow">{product.brand}</p> : null}
          <h1 className="mt-4 font-headline text-[clamp(2.25rem,1.6rem+2.2vw,3.75rem)] leading-[1.02] text-ink">
            {product.name}
          </h1>
          {product.variants.length === 1 && product.variants[0]!.title !== "Default" ? (
            <p className="mt-3 text-body text-ink-muted">{product.variants[0]!.title}</p>
          ) : null}
          <div className="mt-8 border-t border-hair pt-8">
            <ProductPurchase variants={product.variants} addToCart={addToCartAction} />
          </div>
          {product.description ? (
            <section aria-labelledby="description-title" className="mt-10 border-t border-hair pt-8">
              <h2 id="description-title" className="text-xs font-bold tracking-[0.18em] text-ink-subtle uppercase">
                About this product
              </h2>
              <div className="mt-4 text-body leading-relaxed whitespace-pre-line text-ink-muted">
                {product.description}
              </div>
            </section>
          ) : null}
        </div>
      </div>

      {related && related.items.length > 0 ? (
        <section aria-labelledby="related-title" className="pt-28 lg:pt-40">
          <SectionHead
            id="related-title"
            eyebrow="Same aisle"
            title={
              <>
                More in <em>{category!.name}</em>
              </>
            }
            action={
              <Link href={`/categories/${category!.slug}`} className="btn btn-outline">
                View the aisle
                <ArrowRight aria-hidden className="size-4" />
              </Link>
            }
          />
          <div className="mt-14">
            <ProductGrid products={related.items} columns="wide" />
          </div>
        </section>
      ) : null}
    </div>
  );
}
