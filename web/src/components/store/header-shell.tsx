"use client";

import { type ReactNode, useEffect, useState } from "react";

/**
 * Cabecera fija: se oculta al bajar (deja todo el espacio al contenido) y reaparece al subir.
 * Gana un separador al despegarse de la parte superior. Si recibe el foco, siempre está visible.
 */
export function HeaderShell({ children }: { readonly children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 4);
      // Umbral para no parpadear con desplazamientos mínimos.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 160);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`sticky top-0 z-30 border-b bg-paper/92 backdrop-blur-md transition-[transform,border-color] duration-700 ease-expo focus-within:translate-y-0 ${
        scrolled ? "border-hair" : "border-transparent"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      {children}
    </header>
  );
}
