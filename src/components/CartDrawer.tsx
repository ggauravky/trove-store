"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/format";
import { FREE_SHIPPING_THRESHOLD } from "@/utils/pricing";

export function CartDrawer() {
  const hydrated = useCartHydrated();
  const isOpen = useCartStore((state) => state.isDrawerOpen);
  const closeDrawer = useCartStore((state) => state.closeDrawer);
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const getTotals = useCartStore((state) => state.getTotals);

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeDrawer();
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeDrawer]);

  if (!isOpen) return null;

  const totals = hydrated ? getTotals() : null;
  const progress = totals
    ? Math.min(
        100,
        Math.max(
          0,
          ((totals.subtotal - totals.discount) / FREE_SHIPPING_THRESHOLD) *
            100,
        ),
      )
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <button
        type="button"
        aria-label="Close cart drawer"
        onClick={closeDrawer}
        className="fixed inset-0 cursor-pointer bg-[#14171A]/40 backdrop-blur-[1px]"
      />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
          <h2 className="text-base font-semibold text-[#14171A]">
            Cart {totals && totals.totalQuantity > 0 ? `(${totals.totalQuantity})` : ""}
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close cart"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md text-[#5B6470] hover:bg-[#F4F5F7] hover:text-[#14171A]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {!hydrated || items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag
              className="h-10 w-10 text-[#E5E7EB]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <p className="mt-3 text-sm font-semibold text-[#14171A]">
              Your cart is empty
            </p>
            <p className="mt-1 text-sm text-[#5B6470]">
              Add products to review them here or check out.
            </p>
            <button
              type="button"
              onClick={closeDrawer}
              className="mt-5 cursor-pointer rounded-md bg-[#14171A] px-4 py-2 text-sm font-medium text-white hover:bg-[#272C32]"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="border-b border-[#E5E7EB] bg-[#F4F5F7]/60 px-5 py-3">
              <p className="text-xs text-[#5B6470]">
                {totals && totals.remainingForFreeShipping > 0 ? (
                  <>
                    Add{" "}
                    <span className="font-semibold tabular-nums text-[#14171A]">
                      {formatPrice(totals.remainingForFreeShipping)}
                    </span>{" "}
                    more for free shipping
                  </>
                ) : (
                  <span className="font-medium text-[#047857]">
                    Free shipping unlocked on this order
                  </span>
                )}
              </p>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <div
                  className="h-full rounded-full bg-[#0047AB] transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 divide-y divide-[#E5E7EB] overflow-y-auto px-5">
              {items.map((item) => (
                <div key={item.key} className="flex gap-4 py-4">
                  <Link
                    href={`/product/${item.product.id}`}
                    onClick={closeDrawer}
                    className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#F4F5F7] p-2"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      className="h-full w-full object-contain mix-blend-multiply"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.product.id}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium text-[#14171A] hover:text-[#0047AB]"
                        >
                          {item.product.name}
                        </Link>
                        {item.variant && (
                          <p className="mt-0.5 text-xs text-[#5B6470]">
                            {item.variant}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.product.name}`}
                        className="cursor-pointer rounded p-1 text-[#5B6470] hover:bg-[#F4F5F7] hover:text-[#B91C1C]"
                      >
                        <Trash2
                          className="h-3.5 w-3.5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="inline-flex items-center rounded-md border border-[#E5E7EB]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          disabled={item.quantity <= 1}
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          className="cursor-pointer p-1.5 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Minus className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                        <span className="min-w-7 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          disabled={item.quantity >= item.product.stock}
                          aria-label={`Increase quantity of ${item.product.name}`}
                          className="cursor-pointer p-1.5 text-[#14171A] hover:bg-[#F4F5F7] disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <Plus className="h-3 w-3" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-semibold tabular-nums text-[#14171A]">
                        {formatPrice(item.product.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totals && (
              <div className="border-t border-[#E5E7EB] px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5B6470]">Subtotal</span>
                  <span className="font-semibold tabular-nums text-[#14171A]">
                    {formatPrice(totals.subtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5B6470]">
                  Promo codes and shipping calculated on cart or checkout.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    href="/cart"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center rounded-md border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
                  >
                    View cart
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={closeDrawer}
                    className="inline-flex items-center justify-center rounded-md bg-[#14171A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
