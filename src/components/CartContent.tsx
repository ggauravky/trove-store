"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/format";
import { FREE_SHIPPING_THRESHOLD } from "@/utils/pricing";

export function CartContent() {
  const hydrated = useCartHydrated();
  const items = useCartStore((state) => state.items);
  const promoCode = useCartStore((state) => state.promoCode);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const applyPromo = useCartStore((state) => state.applyPromo);
  const clearPromo = useCartStore((state) => state.clearPromo);
  const getTotals = useCartStore((state) => state.getTotals);

  const [promoInput, setPromoInput] = useState("");
  const [promoError, setPromoError] = useState<string | null>(null);

  if (!hydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
          Cart
        </h1>
        <div className="h-48 animate-pulse rounded-lg bg-[#F4F5F7]" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
          Cart
        </h1>
        <div className="rounded-lg bg-[#F4F5F7] px-6 py-16 text-center">
          <ShoppingBag
            className="mx-auto h-10 w-10 text-[#CBD5E1]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <p className="mt-3 text-base font-semibold text-[#14171A]">
            Your cart is empty
          </p>
          <p className="mt-1 text-sm text-[#5B6470]">
            Add electronics, clothing, or home essentials to get started.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
            >
              Continue shopping
            </Link>
            <Link
              href="/wishlist"
              className="rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
            >
              View wishlist
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totals = getTotals();
  const progress = Math.min(
    100,
    ((totals.subtotal - totals.discount) / FREE_SHIPPING_THRESHOLD) * 100,
  );

  function handlePromoSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const res = applyPromo(promoInput);
    if (res.ok) {
      setPromoError(null);
      setPromoInput("");
    } else {
      setPromoError(res.error ?? "Invalid promo code.");
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-4">
        <div className="flex items-baseline gap-2.5">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
            Cart
          </h1>
          <span className="text-sm tabular-nums text-[#5B6470]">
            {totals.totalQuantity}{" "}
            {totals.totalQuantity === 1 ? "item" : "items"}
          </span>
        </div>

        <button
          type="button"
          onClick={clearCart}
          className="cursor-pointer text-xs font-medium text-[#5B6470] hover:text-[#B91C1C]"
        >
          Clear cart
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:items-start">
        <div className="lg:col-span-2">
          <div className="mb-6 rounded-lg bg-[#F4F5F7] px-4 py-3.5">
            <p className="text-xs text-[#5B6470]">
              {totals.remainingForFreeShipping > 0 ? (
                <>
                  Add{" "}
                  <span className="font-semibold tabular-nums text-[#14171A]">
                    {formatPrice(totals.remainingForFreeShipping)}
                  </span>{" "}
                  more to qualify for free shipping.
                </>
              ) : (
                <span className="font-medium text-[#047857]">
                  Your order qualifies for free shipping.
                </span>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
              <div
                className="h-full rounded-full bg-[#0047AB] transition-all duration-300"
                style={{ width: `${Math.max(0, progress)}%` }}
              />
            </div>
          </div>

          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {items.map((item) => (
              <article
                key={item.key}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <Link
                    href={`/product/${item.product.id}`}
                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-[#F4F5F7] p-2.5"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={96}
                      height={96}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </Link>

                  <div>
                    <p className="text-xs text-[#5B6470]">
                      {item.product.category}
                    </p>
                    <Link
                      href={`/product/${item.product.id}`}
                      className="mt-0.5 block text-sm font-semibold text-[#14171A] hover:text-[#0047AB]"
                    >
                      {item.product.name}
                    </Link>
                    {item.variant && (
                      <p className="mt-0.5 text-xs text-[#5B6470]">
                        {item.variant}
                      </p>
                    )}
                    <p className="mt-1.5 text-sm font-medium tabular-nums text-[#14171A]">
                      {formatPrice(item.product.price)}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  <div className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-white">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                      aria-label={`Decrease quantity of ${item.product.name}`}
                      className="cursor-pointer p-2 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-medium tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      disabled={item.quantity >= item.product.stock}
                      aria-label={`Increase quantity of ${item.product.name}`}
                      className="cursor-pointer p-2 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                  </div>

                  <p className="min-w-16 text-right text-sm font-semibold tabular-nums text-[#14171A]">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>

                  <button
                    type="button"
                    onClick={() => removeItem(item.key)}
                    aria-label={`Remove ${item.product.name} from cart`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-md p-2 text-xs text-[#5B6470] hover:bg-[#F4F5F7] hover:text-[#B91C1C]"
                  >
                    <Trash2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span className="sm:hidden">Remove</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="rounded-lg bg-[#F4F5F7] p-6 lg:sticky lg:top-24">
          <h2 className="text-base font-semibold text-[#14171A]">
            Order summary
          </h2>

          <form onSubmit={handlePromoSubmit} className="mt-4">
            <label
              htmlFor="promo-code"
              className="block text-xs font-medium text-[#14171A]"
            >
              Promo code{" "}
              <span className="font-normal text-[#5B6470]">
                (SAVE10 or WELCOME15)
              </span>
            </label>
            <div className="mt-1.5 flex gap-2">
              <input
                id="promo-code"
                type="text"
                value={promoInput}
                onChange={(e) => {
                  setPromoInput(e.target.value);
                  if (promoError) setPromoError(null);
                }}
                placeholder="SAVE10"
                className="flex-1 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] placeholder:text-[#5B6470]/70 focus:border-[#0047AB] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-medium text-[#14171A] hover:border-[#14171A]"
              >
                Apply
              </button>
            </div>
            {promoError && (
              <p className="mt-1.5 text-xs text-[#B91C1C]">{promoError}</p>
            )}
            {promoCode && (
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-medium text-[#0047AB] ring-1 ring-[#E5E7EB]">
                <Tag className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                <span>
                  {promoCode} — {totals.appliedPromoLabel}
                </span>
                <button
                  type="button"
                  onClick={clearPromo}
                  aria-label="Remove promo code"
                  className="cursor-pointer text-[#5B6470] hover:text-[#14171A]"
                >
                  <X className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            )}
          </form>

          <dl className="mt-5 space-y-3 border-t border-[#E5E7EB] pt-5 text-sm">
            <div className="flex items-center justify-between text-[#5B6470]">
              <dt>Subtotal</dt>
              <dd className="font-medium tabular-nums text-[#14171A]">
                {formatPrice(totals.subtotal)}
              </dd>
            </div>

            {totals.discount > 0 && (
              <div className="flex items-center justify-between text-[#047857]">
                <dt>Discount ({promoCode})</dt>
                <dd className="font-medium tabular-nums">
                  -{formatPrice(totals.discount)}
                </dd>
              </div>
            )}

            <div className="flex items-center justify-between text-[#5B6470]">
              <dt>Shipping</dt>
              <dd className="font-medium tabular-nums text-[#14171A]">
                {totals.shipping === 0 ? "Free" : formatPrice(totals.shipping)}
              </dd>
            </div>

            <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-3 text-base font-semibold text-[#14171A]">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
            </div>
          </dl>

          <div className="mt-6 space-y-2.5">
            <Link
              href="/checkout"
              className="block w-full rounded-md bg-[#14171A] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-[#272C32]"
            >
              Proceed to checkout
            </Link>
            <Link
              href="/"
              className="block w-full rounded-md border border-[#E5E7EB] bg-white px-4 py-2.5 text-center text-sm font-medium text-[#14171A] hover:bg-slate-50"
            >
              Continue shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
