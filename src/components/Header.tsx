"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandMark } from "@/components/Brand";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navItems, quoteNavItem } from "@/lib/placeholder-content";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-surface text-on-dark">
      <Container className="flex items-center justify-between gap-4 py-3 sm:py-4">
        <Link href="/" className="flex items-center" aria-label="Valour Construction home">
          <BrandMark className="h-8 w-auto sm:h-10" priority />
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label text-xs font-medium uppercase tracking-[0.15em] text-on-dark/80 hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <Button href={quoteNavItem.href} variant="timber">
            {quoteNavItem.label}
          </Button>
        </nav>

        <button
          type="button"
          className="rounded border border-accent/40 px-3 py-1 font-label text-xs uppercase tracking-[0.15em] text-on-dark md:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </Container>

      {isOpen ? (
        <div id="mobile-nav" className="border-t border-border bg-surface md:hidden">
          <Container className="flex flex-col gap-3 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-label text-xs font-medium uppercase tracking-[0.15em] text-on-dark"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button href={quoteNavItem.href} variant="timber">
              {quoteNavItem.label}
            </Button>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
