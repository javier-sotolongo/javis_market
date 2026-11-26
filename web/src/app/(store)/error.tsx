"use client";

import { RotateCcw, TriangleAlert } from "lucide-react";
import Link from "next/link";

/** Error inesperado en una página de la tienda: mensaje claro y opción de reintentar. */
export default function StoreError({
  reset,
}: {
  readonly error: Error & { digest?: string };
  readonly reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-shop px-page py-20">
      <div className="mx-auto flex max-w-xl flex-col items-center border border-hair px-6 py-16 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-danger-soft text-danger">
          <TriangleAlert aria-hidden className="size-7" strokeWidth={1.5} />
        </span>
        <h1 className="mt-6 font-headline text-head text-ink">
          Something went <em>wrong</em>
        </h1>
        <p className="mt-4 text-body text-ink-muted">We couldn’t load this page. Please try again in a moment.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn btn-primary">
            <RotateCcw aria-hidden className="size-4" />
            Try again
          </button>
          <Link href="/" className="btn btn-outline">
            Go to home
          </Link>
        </div>
      </div>
    </div>
  );
}
