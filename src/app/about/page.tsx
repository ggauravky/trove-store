import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Globe, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Trove and Gaurav Kumar Yadav, the full-stack developer behind the storefront.",
};

const PRINCIPLES = [
  {
    title: "Small, considered catalog",
    body: "Twelve focused essentials across electronics, clothing, and home instead of endless near-duplicate listings.",
  },
  {
    title: "Clear pricing",
    body: "Free-shipping thresholds, active discounts, and stock levels stay visible before you open the cart.",
  },
  {
    title: "Fast, calm interface",
    body: "Built around legible typography, studio product imagery, and predictable URL-driven search and filtering.",
  },
];

const SHOWCASE_IMAGES = [
  {
    id: "digital-camera",
    src: "/images/digital-camera.jpg",
    alt: "Mirrorless Camera",
  },
  {
    id: "desk-lamp",
    src: "/images/desk-lamp.jpg",
    alt: "Aluminum Desk Lamp",
  },
  {
    id: "backpack",
    src: "/images/backpack.jpg",
    alt: "Everyday Backpack",
  },
];

const STACK = [
  "Next.js 16",
  "React 19",
  "TypeScript",
  "Tailwind CSS v4",
  "Zustand",
  "Vercel",
];

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <section className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.035em] text-[#14171A] sm:text-5xl">
            Fewer things, chosen well.
          </h1>
          <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#5B6470]">
            Trove is a modern storefront designed for everyday electronics,
            apparel, and home objects. The layout stays quiet so product
            details, materials, and pricing remain easy to scan on any screen.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <Link
            href="/"
            className="rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#272C32]"
          >
            Browse catalog
          </Link>
          <a
            href="#developer"
            className="rounded-md border border-[#E5E7EB] bg-white px-5 py-2.5 text-sm font-medium text-[#14171A] transition-colors hover:bg-[#F4F5F7]"
          >
            Meet the developer
          </a>
        </div>
      </section>

      <section
        aria-label="Featured studio goods"
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        {SHOWCASE_IMAGES.map((item) => (
          <Link
            key={item.id}
            href={`/product/${item.id}`}
            className="group flex aspect-[4/3] items-center justify-center rounded-lg bg-[#F4F5F7] p-6"
          >
            <Image
              src={item.src}
              alt={item.alt}
              width={280}
              height={210}
              className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.04]"
            />
          </Link>
        ))}
      </section>

      <section className="grid grid-cols-1 gap-8 border-t border-[#E5E7EB] pt-10 md:grid-cols-3">
        {PRINCIPLES.map((item) => (
          <div key={item.title}>
            <h2 className="text-base font-semibold text-[#14171A]">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#5B6470]">
              {item.body}
            </p>
          </div>
        ))}
      </section>

      <section
        id="developer"
        className="scroll-mt-24 border-t border-[#E5E7EB] pt-12"
      >
        <div className="grid grid-cols-1 items-start gap-8 rounded-lg bg-[#F4F5F7] p-6 sm:p-10 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-start lg:col-span-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-[#14171A] text-2xl font-bold tracking-[-0.04em] text-white">
              GK
            </div>
            <div className="mt-4 h-1 w-10 bg-[#0047AB]" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[#14171A]">
              Gaurav Kumar Yadav
            </h2>
            <p className="mt-1 text-sm text-[#5B6470]">Full-Stack Developer</p>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="max-w-[62ch] text-sm leading-relaxed text-[#14171A] sm:text-base">
              I designed and built Trove end-to-end as a practical, responsive
              storefront application — focusing on clean visual hierarchy,
              URL-synchronized search and filtering, variant-aware cart state,
              local persistence, and reliable TypeScript architecture.
            </p>

            <div>
              <p className="text-xs font-medium text-[#5B6470]">
                Built with
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E7EB] bg-white px-3 py-1 text-xs font-medium text-[#14171A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://ggauravky.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#14171A] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#272C32]"
              >
                <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Portfolio</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="https://github.com/ggauravky"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#14171A] transition-colors hover:border-[#14171A]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>

              <a
                href="mailto:kumar.gaurav.yadav2007@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-4 py-2 text-sm font-medium text-[#14171A] transition-colors hover:border-[#14171A]"
              >
                <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
