"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Heart, Minus, Plus, RotateCcw, Tag, Truck } from "lucide-react";
import { StarRating } from "@/components/StarRating";
import { useCartStore } from "@/store/cartStore";
import { useToastStore } from "@/store/toastStore";
import { useWishlistHydrated, useWishlistStore } from "@/store/wishlistStore";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const [activeImage, setActiveImage] = useState(gallery[0]);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () =>
      (product.variants ?? []).reduce<Record<string, string>>((acc, group) => {
        acc[group.name] = group.options[0];
        return acc;
      }, {}),
  );
  const [quantity, setQuantity] = useState(1);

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
  const variantLabel = product.variants?.length
    ? product.variants.map((group) => selectedOptions[group.name]).join(" / ")
    : undefined;

  function handleAddToCart() {
    addItem(product, quantity, variantLabel);
    showToast(
      `Added ${quantity} × ${product.name}`,
      { label: "View cart", href: "/cart" },
    );
    openDrawer();
  }

  function handleToggleWishlist() {
    const added = toggleWishlist(product.id);
    showToast(
      added ? `Saved ${product.name}` : `Removed ${product.name}`,
      added ? { label: "Wishlist", href: "/wishlist" } : undefined,
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
      <div className="space-y-3">
        <div className="flex aspect-square items-center justify-center rounded-lg bg-[#F4F5F7] p-8 sm:p-12">
          <Image
            src={activeImage}
            alt={product.name}
            width={520}
            height={520}
            priority
            className="h-full w-full object-contain mix-blend-multiply"
          />
        </div>

        {gallery.length > 1 && (
          <div className="flex gap-3">
            {gallery.map((imgUrl, index) => (
              <button
                key={`${imgUrl}-${index}`}
                type="button"
                onClick={() => setActiveImage(imgUrl)}
                aria-label={`View image ${index + 1}`}
                className={`h-20 w-20 cursor-pointer overflow-hidden rounded-md bg-[#F4F5F7] p-2 ${
                  activeImage === imgUrl
                    ? "ring-2 ring-[#0047AB]"
                    : "ring-1 ring-[#E5E7EB]"
                }`}
              >
                <Image
                  src={imgUrl}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  width={80}
                  height={80}
                  className="h-full w-full object-contain mix-blend-multiply"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col">
        <p className="text-sm font-medium text-[#0047AB]">{product.category}</p>

        <h1 className="mt-1.5 text-3xl font-bold tracking-[-0.03em] text-[#14171A]">
          {product.name}
        </h1>

        <div className="mt-3 flex items-center gap-3">
          <StarRating rating={product.rating} />
          <span className="text-xs tabular-nums text-[#5B6470]">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>

        <div className="mt-4 flex items-baseline gap-3">
          <p
            className={`text-2xl font-bold tabular-nums ${
              isOnSale ? "text-[#B91C1C]" : "text-[#14171A]"
            }`}
          >
            {formatPrice(product.price)}
          </p>
          {isOnSale && product.originalPrice && (
            <>
              <span className="text-base tabular-nums text-[#5B6470] line-through">
                {formatPrice(product.originalPrice)}
              </span>
              <span className="rounded-full bg-[#B91C1C]/10 px-2.5 py-0.5 text-xs font-medium tabular-nums text-[#B91C1C]">
                Save {formatPrice(product.originalPrice - product.price)}
              </span>
            </>
          )}
        </div>

        <p className="mt-4 max-w-[60ch] text-sm leading-relaxed text-[#5B6470]">
          {product.description}
        </p>

        <p
          className={`mt-4 inline-flex items-center gap-1.5 text-xs font-medium ${
            product.stock <= 5 ? "text-[#B91C1C]" : "text-[#047857]"
          }`}
        >
          <span
            className={`h-2 w-2 rounded-full ${
              product.stock <= 5 ? "bg-[#B91C1C]" : "bg-[#047857]"
            }`}
            aria-hidden="true"
          />
          {product.stock <= 5
            ? `Low stock — ${product.stock} left`
            : "In stock, ships within 24 hours"}
        </p>

        {product.variants && product.variants.length > 0 && (
          <div className="mt-6 space-y-4 border-t border-[#E5E7EB] pt-5">
            {product.variants.map((group) => (
              <div key={group.name}>
                <p className="text-xs font-medium text-[#14171A]">
                  {group.name}:{" "}
                  <span className="font-normal text-[#5B6470]">
                    {selectedOptions[group.name]}
                  </span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {group.options.map((option) => {
                    const selected = selectedOptions[group.name] === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [group.name]: option,
                          }))
                        }
                        aria-pressed={selected}
                        className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                          selected
                            ? "border-[#14171A] bg-[#14171A] text-white"
                            : "border-[#E5E7EB] bg-white text-[#14171A] hover:border-[#14171A]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-6">
          <div className="inline-flex h-11 items-center rounded-md border border-[#E5E7EB] bg-white">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="cursor-pointer px-3 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="min-w-10 text-center text-sm font-medium tabular-nums"
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
              disabled={quantity >= product.stock}
              aria-label="Increase quantity"
              className="cursor-pointer px-3 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="h-11 flex-1 cursor-pointer rounded-md bg-[#14171A] px-6 text-sm font-medium text-white transition-colors hover:bg-[#272C32] active:scale-[0.98] sm:min-w-[200px]"
          >
            Add to cart
          </button>

          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
            aria-pressed={saved}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[#14171A] transition-colors hover:bg-[#F4F5F7]"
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

        <div className="mt-5 grid grid-cols-1 gap-2.5 text-xs text-[#5B6470] sm:grid-cols-3">
          <div className="flex items-center gap-2">
            <Truck className="h-3.5 w-3.5 shrink-0 text-[#0047AB]" strokeWidth={1.75} aria-hidden="true" />
            <span>Free shipping over $150</span>
          </div>
          <div className="flex items-center gap-2">
            <RotateCcw className="h-3.5 w-3.5 shrink-0 text-[#0047AB]" strokeWidth={1.75} aria-hidden="true" />
            <span>30-day returns</span>
          </div>
          <div className="flex items-center gap-2">
            <Tag className="h-3.5 w-3.5 shrink-0 text-[#0047AB]" strokeWidth={1.75} aria-hidden="true" />
            <span>Code SAVE10 at cart</span>
          </div>
        </div>

        {product.highlights && product.highlights.length > 0 && (
          <div className="mt-8 border-t border-[#E5E7EB] pt-6">
            <h2 className="text-sm font-semibold text-[#14171A]">Highlights</h2>
            <ul className="mt-3 space-y-2">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#5B6470]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0047AB]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {product.specs && product.specs.length > 0 && (
          <div className="mt-8 border-t border-[#E5E7EB] pt-6">
            <h2 className="text-sm font-semibold text-[#14171A]">
              Specifications
            </h2>
            <dl className="mt-3 grid grid-cols-2 gap-3">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg bg-[#F4F5F7] px-3.5 py-3"
                >
                  <dt className="text-xs text-[#5B6470]">{spec.label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#14171A]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>
    </div>
  );
}
