"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const drops = [
  {
    id: 1,
    label: "DROP 01",
    name: "BRIGHT TEE",
    price: "34.99€",
    description: "Built for those who earn it.",
    frontImage: "/products/bright-tee-front.png",
    backImage: "/products/bright-tee-back.png",
    specs: {
      color: "White.",
      weight: "260 Grams.",
      composition: "100% Cotton.",
      fit: "Oversized Fit.",
      feel: "Heavyweight, soft-touch fabric.",
    },
  },
  {
    id: 2,
    label: "DROP 02",
    name: "DIMNESS TEE",
    price: "39.99€",
    description: "Forged through discipline.",
    frontImage: "/products/dimness-tee-front.png",
    backImage: "/products/dimness-tee-back.png",
    specs: {
      color: "Black.",
      weight: "260 Grams.",
      composition: "100% Cotton.",
      fit: "Oversized Fit.",
      feel: "Heavyweight, soft-touch fabric.",
    },
  },
  {
    id: 3,
    label: "DROP 03",
    name: "REPUBLIC DRAWERS",
    price: "39.99€",
    description: "The uniform doesn't define you.",
    frontImage: "/products/republic-drawers-front.png",
    backImage: "/products/republic-drawers-back.png",
    specs: {
      color: "Black.",
      weight: "260 Grams.",
      composition: "20% Cotton + 80% Polyester.",
      fit: "Athletic Fit / 2-in-1 Liner.",
      feel: "Lightweight, breathable stretch fabric.",
    },
  },
];

export default function DropShowcase() {
  const [activeDrop, setActiveDrop] = useState(0);
  const [showBack, setShowBack] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);

  const currentDrop = drops[activeDrop];

  return (
    <section className="section-container" id="drop">
      <div className="text-center">
        <h2 className="font-kontanter text-[clamp(2.5rem,5vw,4.5rem)] uppercase text-black">
          THE UNIFORM
        </h2>

        <p className="mt-4 font-space-mono text-base text-zinc-800 md:text-lg">
          The uniform doesn&apos;t define you.
          <br />
          The work does.
        </p>
      </div>

      <div className="mt-12 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Vista previa de imagen */}
        <div className="flex flex-col items-center">
          <div className="flex gap-8">
            <button
              type="button"
              onClick={() => setShowBack(false)}
              className={`font-space-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                !showBack ? "text-[#8B3A3A] font-bold" : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              FRONT
            </button>

            <button
              type="button"
              onClick={() => setShowBack(true)}
              className={`font-space-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                showBack ? "text-[#8B3A3A] font-bold" : "text-zinc-400 hover:text-zinc-700"
              }`}
            >
              BACK
            </button>
          </div>

          <div className="relative mt-6 w-full max-w-md">
            <Image
              src={showBack ? currentDrop.backImage : currentDrop.frontImage}
              alt={currentDrop.name}
              width={700}
              height={700}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        </div>

        {/* Detalles del Producto / Ficha Técnica */}
        <div className="flex flex-col justify-center">
          <p className="font-space-mono text-xs uppercase tracking-[0.3em] text-zinc-500">
            {currentDrop.label}
          </p>

          <h3 className="mt-1 font-kontanter text-[clamp(2rem,4vw,3.5rem)] uppercase text-black">
            {currentDrop.name}
          </h3>

          <button
            type="button"
            onClick={() => setShowSpecs(!showSpecs)}
            className="mt-2 text-left font-space-mono text-xs uppercase tracking-[0.2em] text-[#8B3A3A] hover:underline"
          >
            {showSpecs ? "← SHOW PRODUCT" : "TECHNICAL SHEET →"}
          </button>

          {!showSpecs ? (
            <div className="mt-8">
              <p className="font-space-mono text-lg text-zinc-800 md:text-xl">
                {currentDrop.description}
              </p>

              <p className="mt-6 font-space-mono text-3xl font-bold text-zinc-900">
                {currentDrop.price}
              </p>

              <Link href="#" className="hero-button mt-8 inline-block">
                SHOP THE DROP
              </Link>
            </div>
          ) : (
            <dl className="mt-8 space-y-4 font-space-mono text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#8B3A3A]">Color</dt>
                <dd className="mt-0.5 text-zinc-800">{currentDrop.specs?.color}</dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-wider text-[#8B3A3A]">Composition</dt>
                <dd className="mt-0.5 text-zinc-800">{currentDrop.specs?.composition}</dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-wider text-[#8B3A3A]">Weight</dt>
                <dd className="mt-0.5 text-zinc-800">{currentDrop.specs?.weight}</dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-wider text-[#8B3A3A]">Fit</dt>
                <dd className="mt-0.5 text-zinc-800">{currentDrop.specs?.fit}</dd>
              </div>

              <div>
                <dt className="text-xs uppercase tracking-wider text-[#8B3A3A]">Feel</dt>
                <dd className="mt-0.5 text-zinc-800">{currentDrop.specs?.feel}</dd>
              </div>
            </dl>
          )}

          {/* Selector de Drops */}
          <div className="mt-12 flex flex-wrap gap-6 border-t border-zinc-200 pt-6">
            {drops.map((drop, index) => (
              <button
                key={drop.id}
                type="button"
                onClick={() => {
                  setActiveDrop(index);
                  setShowBack(false);
                  setShowSpecs(false);
                }}
                className={`font-space-mono text-xs uppercase tracking-[0.2em] transition-colors ${
                  activeDrop === index
                    ? "font-bold text-[#8B3A3A]"
                    : "text-zinc-500 hover:text-zinc-900"
                }`}
              >
                {drop.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}