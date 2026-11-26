import { ArrowRight, Search } from "lucide-react";

/** Buscador del catálogo: formulario GET a /products, funciona sin JavaScript. */
export function SearchForm({
  defaultValue = "",
  id = "site-search",
}: {
  readonly defaultValue?: string;
  readonly id?: string;
}) {
  return (
    <form action="/products" role="search" className="group relative w-full">
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <Search
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3.5 size-[1.125rem] -translate-y-1/2 text-ink-subtle transition-colors group-focus-within:text-ink"
      />
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search products and brands"
        autoComplete="off"
        enterKeyHint="search"
        className="h-11 w-full border border-hair bg-white/55 pr-12 pl-10 text-small text-ink transition-[border-color,background-color] duration-300 placeholder:text-ink-subtle hover:border-hair-strong focus:border-ink focus:bg-white focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute top-1 right-1 flex size-9 items-center justify-center bg-ink text-white transition-colors duration-300 hover:bg-brand hover:text-navy"
      >
        <ArrowRight aria-hidden className="size-4" />
      </button>
    </form>
  );
}
