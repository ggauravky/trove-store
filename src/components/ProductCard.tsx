"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus, Star } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useToastStore } from "@/store/toastStore";
import { useWishlistHydrated, useWishlistStore } from "@/store/wishlistStore";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

interface ProductCardProps {
  product: Product;
}

export function getDefaultVariant(product: Product): string | undefined {
  if (!product.variants || product.variants.length === 0) return undefined;
  return product.variants.map((group) => group.options[0]).join(" / ");
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const openDrawer = useCartStore((state) => state.openDrawer);
  const showToast = useToastStore((state) => state.show);
  const wishlistHydrated = useWishlistHydrated();
  const isWishlisted = useWishlistStore((state) =>
    state.ids.includes(product.id),
  );
  const toggleWishlist = useWishlistStore((state) => state.toggle);

  const saved = wishlistHydrated && isWishlisted;
  const isOnSale =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;
  const discountPercent =
    isOnSale && product.originalPrice
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;
  const variantSummary = product.variants?.length
    ? product.variants[0].options.length > 1
      ? `${product.variants[0].options.length} ${product.variants[0].name.toLowerCase()} options`
      : null
    : null;

  function handleQuickAdd() {
    const defaultVariant = getDefaultVariant(product);
    addItem(product, 1, defaultVariant);
    showToast(`Added ${product.name}`, {
      label: "View cart",
      href: "/cart",
    });
    openDrawer();
  }

  function handleToggleWishlist() {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `Saved ${product.name} to wishlist`
        : `Removed ${product.name} from wishlist`,
      added ? { label: "Wishlist", href: "/wishlist" } : undefined,
    );
  }

  return (
    <article className="group flex flex-col">
      <div className="relative mb-3 aspect-square overflow-hidden rounded-lg bg-[#F4F5F7]">
        <Link
          href={`/product/${product.id}`}
          className="flex h-full w-full items-center justify-center p-6"
        >
          <Image
            src={product.image}
            alt={product.name}
            width={320}
            height={320}
            className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </Link>

        {isOnSale && (
          <span className="absolute left-3 top-3 rounded-full bg-[#B91C1C] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-white">
            -{discountPercent}%
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={
            saved
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          aria-pressed={saved}
          className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#14171A] shadow-xs transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047AB]"
        >
          <Heart
            className={`h-4 w-4 ${
              saved ? "fill-[#0047AB] text-[#0047AB]" : "text-[#14171A]"
            }`}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs text-[#5B6470]">
            {variantSummary ? `${product.category} / ${variantSummary}` : product.category}
          </p>
          <Link
            href={`/product/${product.id}`}
            className="mt-0.5 block truncate text-sm font-medium text-[#14171A] hover:text-[#0047AB]"
          >
            {product.name}
          </Link>
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1 pt-0.5 text-xs tabular-nums text-[#5B6470]"
          aria-label={`Rated ${product.rating} out of 5`}
        >
          <Star
            className="h-3 w-3 fill-[#14171A] text-[#14171A]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          {product.rating}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-2">
          <span
            className={`text-sm font-semibold tabular-nums ${
              isOnSale ? "text-[#B91C1C]" : "text-[#14171A]"
            }`}
          >
            {formatPrice(product.price)}
          </span>
          {isOnSale && product.originalPrice && (
            <span className="text-xs tabular-nums text-[#5B6470] line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to cart`}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#14171A] transition-colors hover:border-[#14171A] hover:bg-[#14171A] hover:text-white active:scale-[0.98]"
        >
          <Plus className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span>Add</span>
        </button>
      </div>
    </article>
  );
}
