import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F4F5F7] text-[#14171A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <svg
                viewBox="0 0 24 22"
                className="h-4 w-auto shrink-0"
                aria-hidden="true"
              >
                <rect x="2" y="2" width="20" height="4.5" fill="#14171A" />
                <rect x="9.75" y="8" width="4.5" height="12" fill="#0047AB" />
              </svg>
              <span className="text-base font-bold tracking-[-0.03em]">
                Trove
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5B6470]">
              Curated electronics, apparel, and everyday objects built for daily
              use.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#14171A]">Shop</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#5B6470]">
              <li>
                <Link href="/" className="hover:text-[#14171A]">
                  All products
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=Electronics"
                  className="hover:text-[#14171A]"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=Clothing"
                  className="hover:text-[#14171A]"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link href="/?category=Home" className="hover:text-[#14171A]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/?sale=1" className="hover:text-[#14171A]">
                  On sale
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#14171A]">Company</h2>
            <ul className="mt-3 space-y-2 text-sm text-[#5B6470]">
              <li>
                <Link href="/about" className="hover:text-[#14171A]">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#14171A]">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-[#14171A]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#14171A]">
                  Cart
                </Link>
              </li>
              <li>
                <Link href="/checkout" className="hover:text-[#14171A]">
                  Checkout
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-[#14171A]">Updates</h2>
            <p className="mt-3 text-sm text-[#5B6470]">
              Use code <span className="font-semibold text-[#14171A]">SAVE10</span>{" "}
              for 10% off or{" "}
              <span className="font-semibold text-[#14171A]">WELCOME15</span>{" "}
              for 15% off.
            </p>
            <p className="mt-2 text-xs text-[#5B6470]">
              Free shipping on orders over $150.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E5E7EB] pt-6 text-xs text-[#5B6470] sm:flex-row sm:items-center">
          <p>
            © 2026 Trove. Built by{" "}
            <Link
              href="/about#developer"
              className="font-medium text-[#14171A] hover:text-[#0047AB]"
            >
              Gaurav Kumar Yadav
            </Link>
            .
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ggauravky/trove-store"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#14171A]"
            >
              Source
            </a>
            <span>Client-side demo storefront</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
