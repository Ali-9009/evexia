"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  UserRound,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "@/context/CartContext";
import HeaderSearch from "./HeaderSearch";

const navLinks = [
  { name: "Shop", href: "/shop" },
  { name: "COA", href: "/coa" },
  { name: "Partner Program", href: "/partner-program" },
  { name: "Track Order", href: "/track-order" },
];

/* ==========================================
   HEADER ICON BUTTONS
========================================== */

const circle =
  "group relative inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white hover:shadow-[0_5px_15px_rgba(0,0,0,0.10)] active:scale-95 sm:size-11 lg:size-12";

const iconStyle =
  "size-[18px] transition-transform duration-300 sm:size-5 lg:size-[21px]";

/* ==========================================
   LOGO
========================================== */

function Logo() {
  return (
    <Image
      src="/assets-v/evexia.png"
      alt="EVEXIA"
      width={200}
      height={65}
      priority
      className="h-auto w-[clamp(55px,16vw,70px)] object-contain sm:w-[80px] lg:w-[90px]"
    />
  );
}

/* ==========================================
   HEADER
========================================== */

export default function Header() {
  const pathname = usePathname();

  const drawer = useRef<HTMLDialogElement>(null);

  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const { openCart, itemCount, hydrated } = useCart();

  const cartCount = hydrated ? itemCount : 0;

  /* ==========================================
     SMART HEADER SCROLL
  ========================================== */

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    let frameId: number | null = null;

    function updateHeader() {
      const currentY = Math.max(0, window.scrollY);
      const difference = currentY - lastY;

      setScrolled(currentY > 80);

      if (currentY <= 80) {
        setHidden(false);
        lastY = currentY;
      } else if (Math.abs(difference) >= 10) {
        setHidden(difference > 0);
        lastY = currentY;
      }

      frameId = null;
    }

    function handleScroll() {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(updateHeader);
    }

    updateHeader();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, []);

  /* ==========================================
     RESET ON PAGE CHANGE
  ========================================== */

  useEffect(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setHidden(false);
  }, [pathname]);

  const isHidden = hidden && !menuOpen && !searchOpen;

  /* ==========================================
     PRODUCT GALLERY STICKY POSITION
  ========================================== */

  useEffect(() => {
    document.documentElement.style.setProperty(
      "--gallery-sticky-top",
      isHidden ? "24px" : "90px"
    );

    return () => {
      document.documentElement.style.removeProperty("--gallery-sticky-top");
    };
  }, [isHidden]);

  /* ==========================================
     SIDEBAR SCROLL LOCK
  ========================================== */

  useEffect(() => {
    const dialog = drawer.current;

    if (!dialog || !menuOpen) return;

    const previous = document.body.style.overflow;

    dialog.showModal();

    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <>
      {/* ==========================================
          FIXED TRANSPARENT HEADER
      ========================================== */}

      <header
        className={[
          "smart-header fixed inset-x-0 top-0 z-50 w-full",
          isHidden ? "smart-header-hidden" : "",
          scrolled || searchOpen
            ? "bg-white/85 shadow-[0_4px_30px_rgba(0,0,0,0.045)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent shadow-none backdrop-blur-none",
        ].join(" ")}
      >
        {/* Header Container */}
        <div
          className={[
            "mx-auto grid w-full max-w-[1360px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center px-4 transition-[padding] duration-300 ease-in-out motion-reduce:transition-none sm:px-6 lg:px-10",
            scrolled ? "py-2 sm:py-1.5 lg:py-1" : "py-4 sm:py-5 lg:py-6",
          ].join(" ")}
        >
          {/* ==========================================
              LEFT — MENU & SEARCH
          ========================================== */}

          <div className="flex items-center justify-self-start gap-1.5 sm:gap-3">
            {/* Menu Button */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-controls="site-menu"
              aria-expanded={menuOpen}
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen(true);
              }}
              className={circle}
            >
              <Menu
                strokeWidth={1.6}
                aria-hidden="true"
                className={iconStyle}
              />
            </button>

            {/* Search Button */}
            <button
              type="button"
              data-header-search-trigger
              aria-label={searchOpen ? "Close search" : "Open search"}
              aria-controls="header-search"
              aria-expanded={searchOpen}
              onClick={() => {
                setMenuOpen(false);
                setSearchOpen((current) => !current);
              }}
              className={circle}
            >
              {searchOpen ? (
                <X strokeWidth={1.6} aria-hidden="true" className={iconStyle} />
              ) : (
                <Search
                  strokeWidth={1.6}
                  aria-hidden="true"
                  className={`${iconStyle} group-hover:scale-105`}
                />
              )}
            </button>
          </div>

          {/* ==========================================
              CENTER — EVEXIA LOGO
          ========================================== */}

          <Link
            href="/"
            aria-label="EVEXIA home"
            onClick={() => {
              setSearchOpen(false);
              setMenuOpen(false);
            }}
            className="flex shrink-0 items-center justify-center justify-self-center transition-opacity duration-300 hover:opacity-75"
          >
            <Logo />
          </Link>

          {/* ==========================================
              RIGHT — CART & ACCOUNT
          ========================================== */}

          <div className="flex items-center justify-self-end gap-1.5 sm:gap-3">
            {/* Cart Button */}
            <button
              type="button"
              aria-label={`Open shopping cart, ${cartCount} items`}
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen(false);
                openCart();
              }}
              className={circle}
            >
              <ShoppingBag
                strokeWidth={1.6}
                aria-hidden="true"
                className={iconStyle}
              />

              {/* Cart Count */}
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 grid h-[17px] min-w-[17px] place-items-center rounded-full bg-primary px-1 font-sans text-[9px] leading-none font-semibold text-white ring-2 ring-white sm:h-[19px] sm:min-w-[19px] sm:text-[10px]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            {/* Account Button */}
            <Link
              href="/account"
              aria-label="My account"
              onClick={() => {
                setSearchOpen(false);
                setMenuOpen(false);
              }}
              className={circle}
            >
              <UserRound
                strokeWidth={1.6}
                aria-hidden="true"
                className={iconStyle}
              />
            </Link>
          </div>
        </div>

        {/* ==========================================
            SEARCH DROPDOWN
        ========================================== */}

        <HeaderSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
      </header>

      {/* ==========================================
          SIDEBAR NAVIGATION
      ========================================== */}

      <dialog
        ref={drawer}
        id="site-menu"
        aria-label="EVEXIA navigation"
        onCancel={() => setMenuOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setMenuOpen(false);
          }
        }}
        className="evexia-menu fixed inset-0 m-0 h-dvh max-h-none w-[min(400px,90vw)] max-w-none overflow-hidden bg-white text-primary shadow-2xl backdrop:bg-black/30 backdrop:backdrop-blur-sm"
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="flex shrink-0 items-center justify-between bg-surface px-6 py-5">
            <Link
              href="/"
              aria-label="EVEXIA home"
              onClick={() => setMenuOpen(false)}
            >
              <Logo />
            </Link>

            {/* Close Button */}
            <button
              type="button"
              aria-label="Close menu"
              className={circle}
              onClick={() => setMenuOpen(false)}
            >
              <X
                strokeWidth={1.6}
                aria-hidden="true"
                className={`${iconStyle} motion-safe:group-hover:rotate-90`}
              />
            </button>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Main navigation"
            className="flex-1 overflow-y-auto overscroll-contain px-6 py-5"
          >
            {/* Navigation Links */}
            {navLinks.map(({ href, name }) => {
              const active =
                pathname === href || pathname.startsWith(href + "/");

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "group flex items-center justify-between border-b border-border py-5 font-heading text-sm tracking-[0.04em] uppercase transition-all duration-300 hover:text-primary",
                    active
                      ? "font-semibold text-primary"
                      : "font-medium text-muted",
                  ].join(" ")}
                >
                  <span className="transition-transform duration-300 motion-safe:group-hover:translate-x-1">
                    {name}
                  </span>

                  <ChevronRight
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                  />
                </Link>
              );
            })}

            {/* My Account */}
            <Link
              href="/account"
              onClick={() => setMenuOpen(false)}
              className="group mt-8 flex items-center gap-3 font-heading text-sm font-medium tracking-[0.04em] text-primary uppercase"
            >
              <span className="flex size-10 items-center justify-center rounded-full bg-surface transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <UserRound size={19} strokeWidth={1.6} aria-hidden="true" />
              </span>
              My Account
              <ChevronRight
                size={18}
                strokeWidth={1.5}
                aria-hidden="true"
                className="ml-auto text-muted transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </nav>
        </div>
      </dialog>

      {/* ==========================================
          HEADER ANIMATIONS
      ========================================== */}

      <style jsx global>{`
        /* Sidebar Animation */

        @media (prefers-reduced-motion: no-preference) {
          .evexia-menu[open] {
            animation: evexia-slide-in 350ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .evexia-menu[open]::backdrop {
            animation: evexia-backdrop-in 300ms ease;
          }

          @keyframes evexia-slide-in {
            from {
              transform: translateX(-100%);
            }

            to {
              transform: translateX(0);
            }
          }

          @keyframes evexia-backdrop-in {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }
        }

        /* Smart Header */

        .smart-header {
          transform: translate3d(0, 0, 0);

          transition:
            transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
            background-color 0.35s ease,
            backdrop-filter 0.35s ease,
            box-shadow 0.35s ease;
        }

        /* Hide on Scroll Down */

        .smart-header-hidden {
          transform: translate3d(0, -110%, 0);
          pointer-events: none;
        }

        /* Keyboard Navigation */

        .smart-header:has(:focus-visible) {
          transform: translate3d(0, 0, 0);
          pointer-events: auto;
        }

        /* Announcement Animation */

        @keyframes spectrum-announcement-scroll {
          from {
            transform: translate3d(0, 0, 0);
          }

          to {
            transform: translate3d(-50%, 0, 0);
          }
        }

        .announcement-track {
          animation: spectrum-announcement-scroll 45s linear infinite;
          will-change: transform;
        }

        @media (max-width: 640px) {
          .announcement-track {
            animation-duration: 35s;
          }
        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {
          .smart-header {
            transition: none;
          }

          .announcement-track {
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
