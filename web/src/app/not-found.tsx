import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { BRAND_NAME } from "@javis-market/shared";
import { Logo } from "@/components/brand/logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col bg-paper px-page">
      <div className="flex h-20 items-center">
        <Link href="/" aria-label={`${BRAND_NAME} home`}>
          <Logo className="h-12 w-auto" priority />
        </Link>
      </div>
      <div className="mx-auto flex w-full max-w-shop flex-1 flex-col justify-center border-t border-hair py-20">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-6 max-w-[12ch] font-headline text-display text-ink">
          This aisle is <em>empty.</em>
        </h1>
        <p className="mt-8 max-w-md text-body text-ink-muted">
          The page you are looking for doesn’t exist or is no longer available.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/products" className="btn btn-primary">
            Browse products
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <Link href="/" className="link-u text-small font-bold text-ink">
            Go to home
          </Link>
        </div>
      </div>
    </main>
  );
}
