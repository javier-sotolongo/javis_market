"use client";

import { useState } from "react";
import type { StoreImage } from "@javis-market/api";
import { ProductImage } from "./product-image";

/** Galería de la ficha: imagen principal en proporción fija y miniaturas accesibles por teclado. */
export function ProductGallery({ images, name }: { readonly images: readonly StoreImage[]; readonly name: string }) {
  const [index, setIndex] = useState(0);
  const current = images[index] ?? null;
  return (
    <div className="lg:sticky lg:top-28">
      <div className="relative aspect-square overflow-hidden bg-tile lg:aspect-[6/5]">
        <ProductImage image={current} sizes="(min-width: 1024px) 45vw, 100vw" priority className="p-[12%]" />
      </div>
      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-3 sm:grid-cols-6" aria-label={`${name} images`}>
          {images.map((image, i) => (
            <li key={image.url}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show image ${i + 1} of ${images.length}`}
                aria-pressed={i === index}
                className={`relative block aspect-square w-full overflow-hidden bg-tile transition-opacity duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-brand after:transition-transform after:duration-500 ${
                  i === index ? "after:scale-x-100" : "opacity-60 after:scale-x-0 hover:opacity-100"
                }`}
              >
                <ProductImage image={{ ...image, alt: "" }} sizes="120px" className="p-2" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
