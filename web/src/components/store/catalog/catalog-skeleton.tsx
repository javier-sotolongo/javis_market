/** Esqueleto del catálogo mientras se cargan los resultados (misma geometría que las tarjetas reales). */
export function CatalogSkeleton() {
  const pulse = "bg-tile animate-pulse motion-reduce:animate-none";
  const heading = "bg-paper-deep animate-pulse motion-reduce:animate-none";
  return (
    <div className="mx-auto max-w-shop px-page pt-12 lg:pt-20" aria-busy="true">
      <span className="sr-only" role="status">
        Loading products…
      </span>
      <div className={`${heading} h-4 w-28`} />
      <div className={`${heading} mt-6 h-16 w-2/3 max-w-xl lg:h-24`} />
      <div className="mt-10 border-b border-hair lg:mt-14" />
      <ul className="mt-12 grid grid-cols-2 gap-x-3 gap-y-12 sm:gap-x-5 md:grid-cols-3 lg:gap-x-6 xl:grid-cols-4 2xl:grid-cols-5">
        {Array.from({ length: 10 }, (_, i) => (
          <li key={i}>
            <div className={`${pulse} aspect-[4/5]`} />
            <div>
              <div className={`${pulse} mt-4 h-3 w-16`} />
              <div className={`${pulse} mt-2 h-4 w-4/5`} />
              <div className={`${pulse} mt-4 h-6 w-1/3`} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
