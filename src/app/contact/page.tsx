import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach out about Trove products, sizing, or demo orders.",
};

const FAQS = [
  {
    q: "Are real payments processed at checkout?",
    a: "No. Trove runs as a client-side demo storefront. Orders are validated in the browser and saved to localStorage without charging any card.",
  },
  {
    q: "Which promo codes work in the cart?",
    a: "Use SAVE10 for 10% off or WELCOME15 for 15% off on the cart page. Discounts apply immediately before shipping.",
  },
  {
    q: "How does shipping pricing work?",
    a: "Orders at or above $150 after discounts ship free. Orders below $150 carry a flat $12 shipping rate.",
  },
  {
    q: "Will my cart and wishlist survive a refresh?",
    a: "Yes. Cart items (including selected variants), saved wishlist items, and placed demo orders persist locally in your browser via Zustand.",
  },
];

export default function ContactPage() {
  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-3xl font-bold tracking-[-0.03em] text-[#14171A] sm:text-4xl">
            Contact
          </h1>
          <p className="mt-3 max-w-[46ch] text-sm leading-relaxed text-[#5B6470] sm:text-base">
            Questions about product specifications, sizing, or how Trove is
            built? Send a message or reach the developer directly.
          </p>

          <dl className="mt-8 space-y-5 border-t border-[#E5E7EB] pt-6 text-sm">
            <div>
              <dt className="font-medium text-[#14171A]">Developer email</dt>
              <dd className="mt-0.5">
                <a
                  href="mailto:kumar.gaurav.yadav2007@gmail.com"
                  className="text-[#0047AB] hover:underline"
                >
                  kumar.gaurav.yadav2007@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#14171A]">Developer profile</dt>
              <dd className="mt-0.5">
                <Link
                  href="/about#developer"
                  className="text-[#0047AB] hover:underline"
                >
                  Gaurav Kumar Yadav — About & links
                </Link>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-[#14171A]">Source code</dt>
              <dd className="mt-0.5">
                <a
                  href="https://github.com/ggauravky/trove-store"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0047AB] hover:underline"
                >
                  github.com/ggauravky/trove-store
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg bg-[#F4F5F7] p-6 sm:p-8">
          <ContactForm />
        </div>
      </div>

      <section className="border-t border-[#E5E7EB] pt-12">
        <h2 className="text-xl font-bold tracking-[-0.02em] text-[#14171A]">
          Common questions
        </h2>
        <div className="mt-6 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-[#14171A]">
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className="text-base text-[#5B6470] transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-[#5B6470]">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
