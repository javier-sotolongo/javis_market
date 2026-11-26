"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavCategory {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
}

/**
 * Categorías como enlaces de texto: la activa en tinta con el punto naranja del logo.
 *   inline  junto al logo (escritorio ancho).
 *   scroll  fila propia bajo la cabecera, con desplazamiento horizontal y fundido (móvil y tableta).
 */
export function CategoryNav({
  categories,
  variant,
}: {
  readonly categories: readonly NavCategory[];
  readonly variant: "inline" | "scroll";
}) {
  const pathname = usePathname();
  const links = [
    { id: "all", name: "Shop all", href: "/products" },
    ...categories.map((c) => ({ id: c.id, name: c.name, href: `/categories/${c.slug}` })),
  ];
  return (
    <nav aria-label="Categories">
      <ul
        className={
          variant === "inline"
            ? "flex items-center gap-x-6 2xl:gap-x-8"
            : "flex scrollbar-none gap-6 overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-3rem),transparent)] pr-10"
        }
      >
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.id} className="shrink-0">
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-11 items-center gap-2 text-small font-semibold whitespace-nowrap transition-colors duration-300 ${
                  active ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`size-1.5 rounded-full bg-brand transition-transform duration-500 ease-expo ${
                    active ? "scale-100" : "-ml-3.5 scale-0"
                  }`}
                />
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
