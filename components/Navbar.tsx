"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const navItems = [
    { label: "Men", href: "#men" },
    { label: "Women", href: "#women" },
    { label: "Collections", href: "#collections" },
    { label: "Community", href: "#community" },
  ];

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-[border-color,background-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-transparent bg-white/85 backdrop-blur-md"
          : "border-b border-zinc-200 bg-white/95 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
      >
        <Link href="/" className="flex items-center">
          {/* Desktop */}
          <Image
            src="/brand/ur-logo-black.png"
            alt="Unbroken Republic"
            width={280}
            height={70}
            className="hidden h-auto w-auto md:block"
            priority
          />

          {/* Mobile */}
          <Image
            src="/brand/ur-black.png"
            alt="Unbroken Republic"
            width={60}
            height={60}
            className="h-auto w-auto md:hidden"
            priority
          />
        </Link>

        <ul className="hidden gap-10 font-space-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-900 lg:flex">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="transition-colors hover:text-[#8B3A3A]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 font-space-mono text-xs uppercase tracking-[0.2em] text-zinc-900 lg:flex">
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-[#8B3A3A]"
          >
            CART
          </button>
          <button
            type="button"
            className="cursor-pointer transition-colors hover:text-[#8B3A3A]"
          >
            ACCOUNT
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          className="cursor-pointer font-space-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-900 transition-colors hover:text-[#8B3A3A] lg:hidden"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="flex h-20 items-center justify-between border-b border-zinc-200 px-6">
            <Image
              src="/brand/ur-black.png"
              alt="Unbroken Republic"
              width={60}
              height={60}
              className="h-auto w-auto"
            />

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="cursor-pointer font-space-mono text-xs font-medium uppercase tracking-[0.2em] text-zinc-900 transition-colors hover:text-[#8B3A3A]"
            >
              Close
            </button>
          </div>

          <div className="flex h-[calc(100vh-80px)] flex-col justify-center px-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="py-5 font-kontanter text-3xl uppercase tracking-tight text-zinc-900 transition-colors hover:text-[#8B3A3A]"
              >
                {item.label}
              </Link>
            ))}

            <div className="mt-12 flex flex-col items-start gap-4 border-t border-zinc-200 pt-8 font-space-mono text-sm uppercase tracking-[0.2em] text-zinc-900">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer py-2 uppercase text-zinc-900 transition-colors hover:text-[#8B3A3A]"
              >
                Cart
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer py-2 uppercase text-zinc-900 transition-colors hover:text-[#8B3A3A]"
              >
                Account
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}