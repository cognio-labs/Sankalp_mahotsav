"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import scienceDivineLogo from "../../public/images/science-divine-logo.png";

const NAV_LINKS = [
  { href: "#schedule", label: "Schedule" },
  { href: "#glimpses", label: "Glimpses" },
  { href: "#about", label: "About" },
  { href: "#venue", label: "Venue" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D8BC]/80 bg-[#FDF8EF]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3">
        <a
          href="#"
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Science Divine — Shiksha Sewa Sankalp Mahotsav home"
        >
          <Image
            src={scienceDivineLogo}
            alt="Science Divine"
            priority
            className="h-9 w-auto transition-transform duration-300 group-hover:scale-105 sm:h-12"
          />
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4A362A] transition-colors hover:text-[#5E1216]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#register"
            className="inline-flex rounded-full bg-[#5E1216] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#FDF8EF] shadow-sm transition-all hover:bg-[#7A1B1F] hover:shadow-md sm:px-5 sm:py-2.5 sm:text-xs sm:tracking-[0.12em]"
          >
            Register Now
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E8D8BC] bg-[#FFFCF6] text-[#5E1216] md:hidden"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E8D8BC] bg-[#FDF8EF] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#3B2A20] hover:bg-[#F6ECDA] hover:text-[#5E1216]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#register"
              onClick={() => setMobileOpen(false)}
              className="mt-1 inline-flex items-center justify-center rounded-full bg-[#5E1216] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FDF8EF]"
            >
              Register Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
