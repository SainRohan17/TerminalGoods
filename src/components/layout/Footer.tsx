import { shopConfig } from "@/config/shop";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[var(--color-line)] bg-[var(--color-paper)] py-14 select-none">
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start pb-10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 bg-[var(--color-ink)] rounded-full"></span>
              <span className="font-sans font-extrabold text-sm tracking-wider uppercase">
                Terminal
                <span className="text-neutral-400">.</span>Goods
              </span>
            </div>
            <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed max-w-xs">
              A curated list of computer hardware for serious setups.
            </p>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-sans font-semibold text-xs text-[var(--color-ink)] mb-4">
              Catalog
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
              <li>
                <a href="#catalog" className="hover:text-[var(--color-ink)] transition-colors">
                  Keyboards
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[var(--color-ink)] transition-colors">
                  Audio
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[var(--color-ink)] transition-colors">
                  Desk Gear
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-[var(--color-ink)] transition-colors">
                  All Hardware
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-sans font-semibold text-xs text-[var(--color-ink)] mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
              <li>
                <a href="/" className="hover:text-[var(--color-ink)] transition-colors">
                  Our story
                </a>
              </li>
              <li>
                <a href="/support" className="hover:text-[var(--color-ink)] transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="/support" className="hover:text-[var(--color-ink)] transition-colors">
                  Affiliates
                </a>
              </li>
              <li>
                <a href="/support" className="hover:text-[var(--color-ink)] transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-sans font-semibold text-xs text-[var(--color-ink)] mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-sm text-[var(--color-ink-muted)]">
              <li>
                <a href="/support" className="hover:text-[var(--color-ink)] transition-colors">
                  Help Desk
                </a>
              </li>
              <li>
                <a
                  href="mailto:fulfillment@terminalgoods.dev"
                  className="hover:text-[var(--color-ink)] transition-colors"
                >
                  fulfillment@terminalgoods.dev
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[var(--color-line)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[11px] text-[var(--color-ink-faint)]">
            &copy; {currentYear} {shopConfig.name}. All hardware subject to local warranty.
          </div>

          <div className="flex items-center gap-6 text-[11px] text-[var(--color-ink-faint)]">
            <a href="#" className="hover:text-[var(--color-ink)] transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-[var(--color-ink)] transition-colors">
              Shipping & Refund
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
