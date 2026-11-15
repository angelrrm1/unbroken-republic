"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">

        <Link href="/" className="flex items-center">

          {/* Desktop */}
          <Image
            src="/brand/ur-logo-black.png"
            alt="Unbroken Republic"
            width={280}
            height={70}
            className="hidden md:block"
            priority
          />

          {/* Mobile */}
          <Image
            src="/brand/ur-black.png"
            alt="Unbroken Republic"
            width={60}
            height={60}
            className="md:hidden"
            priority
          />

        </Link>

        <ul className="hidden gap-10 text-sm font-medium uppercase tracking-widest text-zinc-900 lg:flex">
          <li>
            <Link href="#">Men</Link>
          </li>

          <li>
            <Link href="#">Women</Link>
          </li>

          <li>
            <Link href="#">Collections</Link>
          </li>

          <li>
            <Link href="#">Community</Link>
          </li>
        </ul>

        <div className="hidden items-center gap-6 text-zinc-900 lg:flex">
          <button>CART</button>
          <button>ACCOUNT</button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-sm font-medium uppercase text-zinc-900 lg:hidden"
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
            />

            <button
              onClick={() => setIsOpen(false)}
              className="text-sm font-medium uppercase text-zinc-900"
            >
              Close
            </button>

          </div>

          <div className="flex h-[calc(100vh-80px)] flex-col justify-center px-8">

            <Link
              href="#"
              onClick={() => setIsOpen(false)}
              className="py-5 text-2xl uppercase text-zinc-900"
            >
              Men
            </Link>

            <Link
              href="#"
              onClick={() => setIsOpen(false)}
              className="py-5 text-2xl uppercase text-zinc-900"
            >
              Women
            </Link>

            <Link
              href="#"
              onClick={() => setIsOpen(false)}
              className="py-5 text-2xl uppercase text-zinc-900"
            >
              Collections
            </Link>

            <Link
              href="#"
              onClick={() => setIsOpen(false)}
              className="py-5 text-2xl uppercase text-zinc-900"
            >
              Community
            </Link>

            <div className="mt-12 border-t border-zinc-200 pt-8">

              <Link
                href="#"
                onClick={() => setIsOpen(false)}
                className="block py-4 uppercase text-zinc-900"
              >
                Cart
              </Link>

              <Link
                href="#"
                onClick={() => setIsOpen(false)}
                className="block py-4 uppercase text-zinc-900"
              >
                Account
              </Link>

            </div>

          </div>

        </div>
      )}
    </header>
  );
}