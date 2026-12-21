"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Package } from "lucide-react";
import { useCartHydrated, useCartStore } from "@/store/cartStore";
import { useOrderStore, useOrdersHydrated } from "@/store/orderStore";
import type { OrderRecord, ShippingDetails } from "@/types";
import { formatPrice } from "@/utils/format";

const EMPTY_FORM: ShippingDetails = {
  name: "",
  email: "",
  address: "",
  city: "",
  postalCode: "",
};

export function CheckoutContent() {
  const cartHydrated = useCartHydrated();
  const ordersHydrated = useOrdersHydrated();
  const items = useCartStore((state) => state.items);
  const promoCode = useCartStore((state) => state.promoCode);
  const clearCart = useCartStore((state) => state.clearCart);
  const getTotals = useCartStore((state) => state.getTotals);
  const orders = useOrderStore((state) => state.orders);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [form, setForm] = useState<ShippingDetails>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingDetails, string>>>({});
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  function validate(): boolean {
    const next: Partial<Record<keyof ShippingDetails, string>> = {};
    if (!form.name.trim()) next.name = "Enter your full name.";
    if (!form.email.trim() || !form.email.includes("@")) {
      next.email = "Enter a valid email address.";
    }
    if (!form.address.trim()) next.address = "Enter a street address.";
    if (!form.city.trim()) next.city = "Enter your city.";
    if (!form.postalCode.trim()) next.postalCode = "Enter a postal code.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate() || items.length === 0) return;

    const totals = getTotals();
    const order: OrderRecord = {
      id: `TRV-${String(Date.now()).slice(-6)}`,
      createdAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
      items: items.map((item) => ({ ...item })),
      subtotal: totals.subtotal,
      discount: totals.discount,
      shipping: totals.shipping,
      total: totals.total,
      promoCode,
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        address: form.address.trim(),
        city: form.city.trim(),
        postalCode: form.postalCode.trim(),
      },
    };

    addOrder(order);
    clearCart();
    setLatestOrder(order);
    setForm(EMPTY_FORM);
  }

  if (!cartHydrated || !ordersHydrated) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
          Checkout
        </h1>
        <div className="h-56 animate-pulse rounded-lg bg-[#F4F5F7]" />
      </div>
    );
  }

  const totals = getTotals();

  return (
    <div className="space-y-12">
      {latestOrder ? (
        <section className="rounded-lg bg-[#F4F5F7] p-8 sm:p-10">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]"
              strokeWidth={2}
              aria-hidden="true"
            />
            <div>
              <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
                Order confirmed
              </h1>
              <p className="mt-1 text-sm text-[#5B6470]">
                Demo order{" "}
                <span className="font-semibold tabular-nums text-[#14171A]">
                  {latestOrder.id}
                </span>{" "}
                placed on {latestOrder.createdAt} for {latestOrder.customer.name}.
                No real charge was made.
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {latestOrder.items.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <span className="font-medium text-[#14171A]">
                    {item.product.name}
                  </span>
                  {item.variant && (
                    <span className="ml-2 text-xs text-[#5B6470]">
                      ({item.variant})
                    </span>
                  )}
                  <span className="ml-2 text-xs tabular-nums text-[#5B6470]">
                    × {item.quantity}
                  </span>
                </div>
                <span className="font-medium tabular-nums text-[#14171A]">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between text-base font-semibold text-[#14171A]">
            <span>Total paid (demo)</span>
            <span className="tabular-nums">{formatPrice(latestOrder.total)}</span>
          </div>

          <Link
            href="/"
            className="mt-6 inline-block rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
          >
            Continue shopping
          </Link>
        </section>
      ) : items.length === 0 ? (
        <section className="space-y-4">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
            Checkout
          </h1>
          <div className="rounded-lg bg-[#F4F5F7] px-6 py-12 text-center">
            <p className="text-base font-semibold text-[#14171A]">
              No items ready for checkout
            </p>
            <p className="mt-1 text-sm text-[#5B6470]">
              Add products to your cart before placing a demo order.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link
                href="/"
                className="rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
              >
                Browse products
              </Link>
              <Link
                href="/wishlist"
                className="rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#14171A] hover:bg-[#F4F5F7]"
              >
                View wishlist
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <section className="space-y-6">
          <div className="border-b border-[#E5E7EB] pb-4">
            <h1 className="text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
              Checkout
            </h1>
            <p className="mt-1 text-sm text-[#5B6470]">
              Demo checkout — no real payment is collected and orders are saved
              locally in your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:items-start">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 lg:col-span-2"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-name"
                    className="block text-sm font-medium text-[#14171A]"
                  >
                    Full name
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#B91C1C]">{errors.name}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-email"
                    className="block text-sm font-medium text-[#14171A]"
                  >
                    Email
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#B91C1C]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="checkout-address"
                  className="block text-sm font-medium text-[#14171A]"
                >
                  Street address
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  value={form.address}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, address: e.target.value }))
                  }
                  className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
                />
                {errors.address && (
                  <p className="text-xs text-[#B91C1C]">{errors.address}</p>
                )}
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-city"
                    className="block text-sm font-medium text-[#14171A]"
                  >
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, city: e.target.value }))
                    }
                    className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#B91C1C]">{errors.city}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="checkout-postal"
                    className="block text-sm font-medium text-[#14171A]"
                  >
                    Postal code
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    value={form.postalCode}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        postalCode: e.target.value,
                      }))
                    }
                    className="w-full rounded-md border border-[#E5E7EB] bg-white px-3 py-2 text-sm text-[#14171A] focus:border-[#0047AB] focus:outline-none focus:ring-2 focus:ring-[#0047AB]/15"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-[#B91C1C]">
                      {errors.postalCode}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-md bg-[#14171A] px-6 py-3 text-sm font-medium text-white hover:bg-[#272C32] sm:w-auto"
              >
                Place demo order
              </button>
            </form>

            <aside className="rounded-lg bg-[#F4F5F7] p-6">
              <h2 className="text-base font-semibold text-[#14171A]">
                Order summary
              </h2>

              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div key={item.key} className="flex items-center gap-3 text-sm">
                    <div className="h-12 w-12 shrink-0 rounded-md bg-white p-1.5">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        width={48}
                        height={48}
                        className="h-full w-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-[#14171A]">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-[#5B6470]">
                        {item.variant ? `${item.variant} · ` : ""}Qty{" "}
                        {item.quantity}
                      </p>
                    </div>
                    <span className="font-medium tabular-nums text-[#14171A]">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-4 text-sm">
                <div className="flex justify-between text-[#5B6470]">
                  <dt>Subtotal</dt>
                  <dd className="font-medium tabular-nums text-[#14171A]">
                    {formatPrice(totals.subtotal)}
                  </dd>
                </div>
                {totals.discount > 0 && (
                  <div className="flex justify-between text-[#047857]">
                    <dt>Discount ({promoCode})</dt>
                    <dd className="font-medium tabular-nums">
                      -{formatPrice(totals.discount)}
                    </dd>
                  </div>
                )}
                <div className="flex justify-between text-[#5B6470]">
                  <dt>Shipping</dt>
                  <dd className="font-medium tabular-nums text-[#14171A]">
                    {totals.shipping === 0
                      ? "Free"
                      : formatPrice(totals.shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E5E7EB] pt-3 text-base font-semibold text-[#14171A]">
                  <dt>Total</dt>
                  <dd className="tabular-nums">{formatPrice(totals.total)}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </section>
      )}

      {orders.length > 0 && (
        <section className="border-t border-[#E5E7EB] pt-10">
          <div className="mb-4 flex items-center gap-2">
            <Package
              className="h-4 w-4 text-[#5B6470]"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <h2 className="text-base font-semibold text-[#14171A]">
              Recent orders
            </h2>
          </div>

          <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
              >
                <div>
                  <p className="font-semibold tabular-nums text-[#14171A]">
                    {order.id}
                  </p>
                  <p className="text-xs text-[#5B6470]">
                    {order.createdAt} —{" "}
                    {order.items.reduce((sum, i) => sum + i.quantity, 0)} items
                    to {order.customer.city}
                  </p>
                </div>
                <span className="font-semibold tabular-nums text-[#14171A]">
                  {formatPrice(order.total)}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
