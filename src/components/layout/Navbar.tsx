"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { MAIN_NAV_ITEMS } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const menuOpen = openForPath === pathname;

  const setMenuOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    setOpenForPath((currentOpenPath) => {
      const currentlyOpen = currentOpenPath === pathname;
      const shouldOpen = typeof next === "function" ? next(currentlyOpen) : next;
      return shouldOpen ? pathname : null;
    });
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpenForPath(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      "hero",
      "events",
      "competitions",
      "cinedex",
      "members",
      "join-us",
    ];

    const updateActiveSection = () => {
      const headerBottom =
        wrapperRef.current?.querySelector("header")?.getBoundingClientRect()
          .bottom ?? 62;
      const marker = headerBottom + 48;
      let current = "hero";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("hashchange", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("hashchange", updateActiveSection);
    };
  }, [pathname]);

  const isActiveRoute = (href: string) => {
    if (href === "/join-us") {
      return pathname === "/join-us" || (isHome && activeSection === "join-us");
    }

    if (href.startsWith("/#")) {
      const sectionId = href.split("#")[1];
      if (pathname !== "/") {
        const routeForSection: Record<string, string> = {
          events: "/events",
          competitions: "/competitions",
          cinedex: "/cinedex",
          members: "/members",
        };
        const route = routeForSection[sectionId];
        return Boolean(route && (pathname === route || pathname.startsWith(`${route}/`)));
      }
      return activeSection === sectionId;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isHome = pathname === "/";
  const isSolid = scrolled || menuOpen || !isHome;

  return (
    <div
      ref={wrapperRef}
      className={`fixed inset-x-0 top-0 z-50 ${
        isHome ? "navbar-slide-down" : ""
      }`}
    >
      <header
        className={`h-[48px] w-full transition-colors duration-300 md:h-[62px] ${
          isSolid
            ? "bg-cinema-black"
            : "bg-gradient-to-b from-cinema-black/95 via-cinema-black/70 to-transparent"
        }`}
      >
        <div className="editorial-container flex h-full items-center justify-between gap-4">
          <BrandMark size="md" />

          {/* Tablet & Desktop Horizontal Navigation */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            <nav aria-label="Main navigation">
              <ul className="flex items-center gap-5 lg:gap-8">
                {MAIN_NAV_ITEMS.map((item) => {
                  const active = isActiveRoute(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        data-active={active ? "true" : "false"}
                        aria-current={active ? "page" : undefined}
                        className={`editorial-link-underline inline-block origin-center font-sans text-[13px] font-medium transition-all duration-200 lg:text-[14px] ${
                          active
                            ? "text-film-white hover:text-film-white"
                            : "text-muted-grey hover:scale-[1.08] hover:text-film-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <Link
              href="/#join-us"
              className={`group inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-[3px] border px-4 font-sans text-[13px] font-semibold transition-colors duration-200 lg:px-5 lg:text-[14px] ${
                isActiveRoute("/join-us")
                  ? "border-cinema-red bg-cinema-red text-film-white"
                  : "border-cinema-red bg-transparent text-warm-ivory hover:bg-cinema-red hover:text-white"
              }`}
            >
              <span>Join Us</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-[3px]"
              >
                →
              </span>
            </Link>
          </div>

          {/* Mobile 44x44 Menu Trigger */}
          <button
            ref={triggerRef}
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-dropdown"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-border-subtle bg-cinema-black/80 text-warm-ivory transition-colors duration-200 hover:border-border-strong md:hidden"
          >
            {menuOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3.5 3.5L14.5 14.5M14.5 3.5L3.5 14.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 5H15.5M2.5 9H15.5M2.5 13H15.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
              </svg>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Below Navbar (Not Full-Screen Overlay) */}
      {menuOpen ? (
        <div
          id="mobile-navigation-dropdown"
          className="border-b border-border-strong bg-charcoal shadow-2xl md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="editorial-container py-5"
          >
            <ul className="flex flex-col divide-y divide-border-subtle">
              {MAIN_NAV_ITEMS.map((item) => {
                const active = isActiveRoute(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-[48px] items-center justify-between font-sans text-[15px] font-medium transition-colors duration-200 ${
                        active
                          ? "text-film-white"
                          : "text-muted-grey hover:text-film-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={
                          active ? "text-cinema-red" : "text-muted-grey"
                        }
                      >
                        →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 pt-2">
              <Link
                href="/#join-us"
                onClick={() => setMenuOpen(false)}
                aria-current={
                  isActiveRoute("/join-us") ? "location" : undefined
                }
                className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[3px] border border-cinema-red px-5 font-sans text-[15px] font-semibold transition-colors duration-200 ${
                  isActiveRoute("/join-us")
                    ? "bg-cinema-red text-film-white"
                    : "bg-transparent text-warm-ivory hover:bg-cinema-red hover:text-white"
                }`}
              >
                <span>Join Us</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
