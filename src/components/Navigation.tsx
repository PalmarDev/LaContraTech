"use client";

import { useEffect, useRef, useState } from "react";

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      header.current?.classList.toggle("scrolled", window.scrollY > 25);
      const range = Math.max(
        1,
        document.documentElement.scrollHeight - innerHeight,
      );
      const value = Math.max(0, Math.min(1, scrollY / range));
      if (progress.current)
        progress.current.style.transform = `scaleX(${value})`;
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    const resize = () => {
      if (desktop.matches) setMenuOpen(false);
    };
    desktop.addEventListener("change", resize);
    return () => desktop.removeEventListener("change", resize);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const escape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>
      <div className="scroll-track" aria-hidden="true">
        <div ref={progress} />
      </div>
      <header ref={header} className="site-header" id="inicio">
        <nav className="nav-wrap container" aria-label="Principal">
          <a
            href="#inicio"
            className="brand"
            aria-label="La Contra Tech, inicio"
          >
            <span className="brand-logo" aria-hidden="true">
              <span className="brand-logo-l">L</span>
              <span className="brand-logo-c">C</span>
              <span className="brand-spark" />
            </span>
            <span className="brand-words">
              LA CONTRA <b>TECH</b>
              <small>C.A. · VENEZUELA</small>
            </span>
          </a>
          <button
            ref={toggle}
            type="button"
            id="menu-toggle"
            className="mobile-toggle"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
            <span />
          </button>
          <div
            id="main-nav"
            className={menuOpen ? "nav-links open" : "nav-links"}
            onBlur={(event) => {
              if (!header.current?.contains(event.relatedTarget))
                setMenuOpen(false);
            }}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest("a"))
                setMenuOpen(false);
            }}
          >
            <a href="#pendiente">Pendiente</a>
            <a href="#urbanai">UrbanAI</a>
            <a href="#abel">Abel</a>
            <a href="#desarrollo">Desarrollo</a>
            <a href="#nosotros">Empresa</a>
            <a href="#contacto" className="nav-contact">
              Conversemos <span aria-hidden="true">↗</span>
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
