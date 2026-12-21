"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  X,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Sidebar } from "@/components/Sidebar";
import { products } from "@/data/products";
import {
  SORT_OPTIONS,
  countActiveFilters,
  filterProducts,
  parseFilters,
  updateUrlFilters,
  type CategoryFilter,
  type SortOption,
} from "@/utils/filters";
import { formatPrice } from "@/utils/format";

const CATEGORY_SHOWCASE = [
  {
    category: "Electronics" as const,
    summary: "Audio, watches, cameras, and phones",
    image: "/images/wireless-headphones.jpg",
    count: products.filter((p) => p.category === "Electronics").length,
  },
  {
    category: "Clothing" as const,
    summary: "Footwear, eyewear, and cotton staples",
    image: "/images/running-shoes.jpg",
    count: products.filter((p) => p.category === "Clothing").length,
  },
  {
    category: "Home" as const,
    summary: "Lighting, drinkware, and daily bags",
    image: "/images/desk-lamp.jpg",
    count: products.filter((p) => p.category === "Home").length,
  },
];

export function Storefront() {
  const searchParams = useSearchParams();
  const filters = parseFilters(searchParams);
  const filteredProducts = filterProducts(products, filters);
  const activeFilterCount = countActiveFilters(filters);

  const featuredProduct = products.find((p) => p.featured) ?? products[0];
  const heroAudio =
    products.find((p) => p.id === "wireless-headphones") ?? products[1];
  const heroLamp = products.find((p) => p.id === "desk-lamp") ?? products[2];

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileFiltersOpen]);

  function handleCategoryChange(category: CategoryFilter) {
    updateUrlFilters({ ...filters, category }, "push");
  }

  function handlePriceChange(maxPrice: number | null) {
    updateUrlFilters({ ...filters, maxPrice }, "replace");
  }

  function handleSaleChange(onSale: boolean) {
    updateUrlFilters({ ...filters, onSale }, "push");
  }

  function handleSortChange(sort: SortOption) {
    updateUrlFilters({ ...filters, sort }, "push");
  }

  function handleClearSearch() {
    updateUrlFilters({ ...filters, search: "" }, "push");
  }

  function handleResetFilters() {
    updateUrlFilters(
      {
        search: "",
        category: "All",
        maxPrice: null,
        sort: "featured",
        onSale: false,
      },
      "push",
    );
  }

  const showEditorial = activeFilterCount === 0 && filters.sort === "featured";

  return (
    <div className="space-y-12">
      {showEditorial && featuredProduct && (
        <>
          <section className="grid grid-cols-1 items-center gap-8 border-b border-[#E5E7EB] pb-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h1 className="text-4xl font-bold leading-[1.06] tracking-[-0.035em] text-[#14171A] sm:text-5xl">
                Everyday tech, apparel, and carry.
              </h1>
              <p className="mt-4 max-w-[42ch] text-sm leading-relaxed text-[#5B6470] sm:text-base">
                Twelve essentials chosen for solid materials, quiet proportions,
                and daily reliability.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/product/${featuredProduct.id}`}
                  className="inline-flex items-center justify-center rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272C32] active:scale-[0.98]"
                >
                  Shop {featuredProduct.name}
                </Link>
                <a
                  href="#catalog"
                  className="text-sm font-medium text-[#0047AB] underline-offset-4 hover:underline"
                >
                  Browse catalog
                </a>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:col-span-7">
              <Link
                href={`/product/${featuredProduct.id}`}
                className="group col-span-2 flex flex-col justify-between rounded-lg bg-[#F4F5F7] p-5 sm:p-7"
              >
                <div className="flex flex-1 items-center justify-center py-2">
                  <Image
                    src={featuredProduct.image}
                    alt={featuredProduct.name}
                    width={360}
                    height={360}
                    priority
                    className="h-52 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03] sm:h-64"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2 text-sm">
                  <span className="font-medium text-[#14171A] group-hover:text-[#0047AB]">
                    {featuredProduct.name}
                  </span>
                  <span className="font-semibold tabular-nums text-[#14171A]">
                    {formatPrice(featuredProduct.price)}
                  </span>
                </div>
              </Link>

              <div className="flex flex-col gap-3 sm:gap-4">
                {[heroAudio, heroLamp].map((item) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.id}`}
                    className="group flex flex-1 flex-col justify-between rounded-lg bg-[#F4F5F7] p-3.5 sm:p-4"
                  >
                    <div className="flex flex-1 items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={180}
                        height={180}
                        className="h-24 w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.05] sm:h-28"
                      />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-[#14171A] group-hover:text-[#0047AB]">
                      {item.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section aria-label="Browse by category">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {CATEGORY_SHOWCASE.map((entry) => (
                <button
                  key={entry.category}
                  type="button"
                  onClick={() => {
                    handleCategoryChange(entry.category);
                    document
                      .getElementById("catalog")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex cursor-pointer items-center justify-between gap-4 rounded-lg bg-[#F4F5F7] p-4 text-left transition-colors hover:bg-[#ECEEF2]"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#14171A] group-hover:text-[#0047AB]">
                      {entry.category}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5B6470]">
                      {entry.summary}
                    </p>
                    <p className="mt-2 text-xs font-medium tabular-nums text-[#14171A]">
                      {entry.count} items
                    </p>
                  </div>
                  <div className="h-16 w-16 shrink-0 rounded-md bg-white/80 p-1.5">
                    <Image
                      src={entry.image}
                      alt={entry.category}
                      width={64}
                      height={64}
                      className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </button>
              ))}
            </div>
          </section>
        </>
      )}

      <div
        id="catalog"
        className="flex flex-col gap-8 lg:flex-row lg:items-start"
      >
        <aside className="hidden w-60 shrink-0 lg:sticky lg:top-24 lg:block">
          <Sidebar
            filters={filters}
            hasActiveFilters={activeFilterCount > 0}
            onCategoryChange={handleCategoryChange}
            onPriceChange={handlePriceChange}
            onSaleChange={handleSaleChange}
            onResetFilters={handleResetFilters}
          />
        </aside>

        <section className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7] lg:hidden"
              >
                <SlidersHorizontal
                  className="h-4 w-4"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="inline-flex min-w-4 items-center justify-center rounded-full bg-[#0047AB] px-1 text-[11px] font-semibold leading-4 tabular-nums text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <h2 className="text-lg font-semibold tracking-tight text-[#14171A]">
                {filters.category === "All" ? "All products" : filters.category}
              </h2>
              <span className="text-sm tabular-nums text-[#5B6470]">
                {filteredProducts.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-xs font-medium text-[#5B6470]"
              >
                Sort
              </label>
              <select
                id="sort-select"
                value={filters.sort}
                onChange={(e) => handleSortChange(e.target.value as SortOption)}
                className="cursor-pointer rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {activeFilterCount > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {filters.search.trim() && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>Search: {filters.search.trim()}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.category !== "All" && (
                <button
                  type="button"
                  onClick={() => handleCategoryChange("All")}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>{filters.category}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.maxPrice !== null && (
                <button
                  type="button"
                  onClick={() => handlePriceChange(null)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium tabular-nums text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>Under {formatPrice(filters.maxPrice)}</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              {filters.onSale && (
                <button
                  type="button"
                  onClick={() => handleSaleChange(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#14171A] hover:bg-[#E5E7EB]"
                >
                  <span>On sale</span>
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              )}
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-1 cursor-pointer text-xs font-medium text-[#0047AB] hover:underline"
              >
                Reset all
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-lg bg-[#F4F5F7] px-6 py-16 text-center">
              <p className="text-base font-semibold text-[#14171A]">
                No products match your filters
              </p>
              <p className="mt-1 text-sm text-[#5B6470]">
                Remove a filter or try a broader search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-md bg-[#14171A] px-4 py-2 text-sm font-medium text-white hover:bg-[#272C32]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>

      {showEditorial && (
        <section
          aria-label="Store commitments"
          className="grid grid-cols-1 gap-6 border-t border-[#E5E7EB] pt-10 sm:grid-cols-3"
        >
          <div className="flex items-start gap-3">
            <Truck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0047AB]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#14171A]">
                Free shipping over $150
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5B6470]">
                Flat $12 shipping below the threshold, updated live in your cart.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <RotateCcw
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0047AB]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#14171A]">
                Easy 30-day returns
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5B6470]">
                Simple exchanges and returns across sizes, colors, and finishes.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#0047AB]"
              strokeWidth={1.6}
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-semibold text-[#14171A]">
                Persistent local demo
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#5B6470]">
                Cart, wishlist, and demo orders stay saved right in your browser.
              </p>
            </div>
          </div>
        </section>
      )}

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 cursor-pointer bg-[#14171A]/40"
          />
          <div className="relative z-10 flex h-full w-full max-w-xs flex-col overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-semibold text-[#14171A]">
                Filter products
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filter drawer"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#5B6470] hover:bg-[#F4F5F7]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <Sidebar
              filters={filters}
              hasActiveFilters={activeFilterCount > 0}
              onCategoryChange={handleCategoryChange}
              onPriceChange={handlePriceChange}
              onSaleChange={handleSaleChange}
              onResetFilters={handleResetFilters}
            />
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full cursor-pointer rounded-md bg-[#14171A] px-4 py-2.5 text-sm font-medium text-white"
            >
              Show {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
