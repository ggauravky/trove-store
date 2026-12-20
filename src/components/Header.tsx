"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import { useWishlistHydrated, useWishlistStore } from "@/store/wishlistStore";
import {
  buildFilterUrl,
  parseFilters,
  updateUrlFilters,
} from "@/utils/filters";

const NAV_LINKS = [
  { href: "/", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

function SearchBarField({ onNavigate }: { onNavigate?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseFilters(searchParams);
  const [draftSearch, setDraftSearch] = useState<string | null>(null);

  useEffect(() => {
    const clearDraft = () => setDraftSearch(null);
    window.addEventListener("popstate", clearDraft);
    return () => window.removeEventListener("popstate", clearDraft);
  }, []);

  const inputValue = draftSearch ?? filters.search;

  function handleChange(nextValue: string) {
    setDraftSearch(nextValue);
    const nextFilters = { ...filters, search: nextValue };

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.replace(buildFilterUrl(nextFilters), { scroll: false });
    }
  }

  function handleClear() {
    setDraftSearch(null);
    const nextFilters = { ...filters, search: "" };

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.replace(buildFilterUrl(nextFilters), { scroll: false });
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextFilters = { ...filters, search: inputValue };
    setDraftSearch(null);
    onNavigate?.();

    if (pathname === "/") {
      updateUrlFilters(nextFilters, "replace");
    } else {
      router.push(buildFilterUrl(nextFilters));
    }
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="relative w-full">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6470]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <input
        type="search"
        value={inputValue}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={() => setDraftSearch(null)}
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-md border border-transparent bg-[#F4F5F7] py-2 pl-9 pr-8 text-sm text-[#14171A] placeholder:text-[#5B6470] transition-colors focus:border-[#0047AB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
      />
      {inputValue && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer rounded p-0.5 text-[#5B6470] hover:text-[#14171A]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}

function SearchBarFallback() {
  return (
    <div className="relative w-full">
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6470]"
        strokeWidth={1.75}
        aria-hidden="true"
      />
      <input
        type="search"
        readOnly
        placeholder="Search products..."
        aria-label="Search products"
        className="w-full rounded-md border border-transparent bg-[#F4F5F7] py-2 pl-9 pr-4 text-sm text-[#14171A] placeholder:text-[#5B6470]"
      />
    </div>
  );
}

function HeaderActions() {
  const cartHydrated = useCartHydrated();
  const wishlistHydrated = useWishlistHydrated();
  const totalQuantity = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const openDrawer = useCartStore((state) => state.openDrawer);
  const wishlistCount = useWishlistStore((state) => state.ids.length);

  return (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <Link
        href="/wishlist"
        aria-label="Wishlist"
        className="relative inline-flex h-9 w-9 items-center justify-center rounded-md text-[#14171A] transition-colors hover:bg-[#F4F5F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047AB]"
      >
        <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden="true" />
        {wishlistHydrated && wishlistCount > 0 && (
          <span
            aria-label={`${wishlistCount} saved items`}
            className="absolute -right-0.5 -top-0.5 inline-flex min-w-4 items-center justify-center rounded-full bg-[#0047AB] px-1 text-[10px] font-semibold leading-4 tabular-nums text-white"
          >
            {wishlistCount}
          </span>
        )}
      </Link>

      <button
        type="button"
        onClick={openDrawer}
        aria-label="Open cart"
        className="relative inline-flex h-9 cursor-pointer items-center gap-2 rounded-md bg-[#14171A] px-3 text-sm font-medium text-white transition-colors hover:bg-[#272C32] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047AB]"
      >
        <ShoppingBag className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        <span className="hidden sm:inline">Cart</span>
        {cartHydrated && totalQuantity > 0 && (
          <span
            aria-label={`${totalQuantity} items in cart`}
            className="inline-flex min-w-5 items-center justify-center rounded-full bg-[#0047AB] px-1.5 py-0.5 text-[11px] font-semibold leading-none tabular-nums text-white"
          >
            {totalQuantity}
          </span>
        )}
      </button>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileMenuOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5E7EB] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-[#14171A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0047AB]"
          >
            <svg
              viewBox="0 0 24 22"
              className="h-[18px] w-auto shrink-0"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="4.5" fill="#14171A" />
              <rect x="9.75" y="8" width="4.5" height="12" fill="#0047AB" />
            </svg>
            <span className="text-[19px] font-bold tracking-[-0.03em]">
              Trove
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium whitespace-nowrap transition-colors ${
                    active
                      ? "text-[#0047AB]"
                      : "text-[#5B6470] hover:text-[#14171A]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden max-w-sm flex-1 md:block">
          <Suspense fallback={<SearchBarFallback />}>
            <SearchBarField />
          </Suspense>
        </div>

        <div className="flex items-center gap-1.5">
          <HeaderActions />
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-[#14171A] hover:bg-[#F4F5F7] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#E5E7EB] bg-white px-4 pb-4 pt-3 md:hidden"
        >
          <Suspense fallback={<SearchBarFallback />}>
            <SearchBarField onNavigate={() => setMobileMenuOpen(false)} />
          </Suspense>
          <nav aria-label="Mobile navigation" className="mt-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/wishlist"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
            >
              Wishlist
            </Link>
            <Link
              href="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md px-3 py-2 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
            >
              Cart
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
