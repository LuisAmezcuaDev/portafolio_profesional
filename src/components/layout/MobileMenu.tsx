"use client";

import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

interface MobileMenuProps {
  items: ReadonlyArray<{ href: string; label: string }>;
  cta: { href: string; label: string };
  openLabel: string;
  closeLabel: string;
  menuLabel: string;
  localeSwitcher: ReactNode;
  /** Datos de contacto visibles al final del menú. */
  contact?: ReactNode;
}

/** Menú desplegable para móviles: accesible con teclado, se cierra con Escape, al elegir un enlace o al pasar a escritorio. */
export function MobileMenu({ items, cta, openLabel, closeLabel, menuLabel, localeSwitcher, contact }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) close(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panelRef.current?.contains(target) && !buttonRef.current?.contains(target)) close(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onBreakpoint);
    panelRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open, close]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-ice transition-colors hover:border-accent/50"
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>

      <div
        ref={panelRef}
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full h-[calc(100svh-4rem)] overflow-y-auto border-t border-white/10 bg-ink"
      >
        <nav aria-label={menuLabel} className="container-page py-4">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  className="flex min-h-12 items-center border-b border-white/5 text-base font-medium text-ice transition-colors hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-4">
            {localeSwitcher}
            <a
              href={cta.href}
              onClick={() => close(false)}
              className="inline-flex h-11 items-center rounded-full bg-accent px-5 text-sm font-semibold text-ink transition-colors hover:bg-[#ff3345]"
            >
              {cta.label}
            </a>
          </div>
          {contact ? <div className="mt-6 border-t border-white/10 pt-5">{contact}</div> : null}
        </nav>
      </div>
    </div>
  );
}
