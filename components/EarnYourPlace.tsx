"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const gallery = [
  "/gallery/EarnYourPlace.jpg",
  "/gallery/EarnYourPlace1.jpg",
  "/gallery/EarnYourPlace2.jpg",
  "/gallery/EarnYourPlace3.jpg",
  "/gallery/EarnYourPlace4.jpg",
  "/gallery/EarnYourPlace5.jpg",
  "/gallery/EarnYourPlace6.jpg",
  "/gallery/EarnYourPlace7.jpg",
  "/gallery/EarnYourPlace8.jpg",
];

export default function EarnYourPlace() {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(interval);
  }, [activeImage]);

  return (
    <section className="section-container" id="community">
      <div className="text-center">
        <h2 className="font-kontanter text-[clamp(3rem,5vw,5rem)] uppercase text-black">
          EARN YOUR PLACE
        </h2>

        <p className="mt-6 font-space-mono text-lg text-zinc-800">
          The Republic isn&apos;t joined.
          <br />
          It&apos;s earned.
        </p>
      </div>

      <div className="mt-16">
        <div className="relative mx-auto w-fit overflow-hidden">
          <Image
            src={gallery[activeImage]}
            alt={`Earn Your Place ${activeImage + 1}`}
            width={900}
            height={1400}
            priority={activeImage === 0}
            sizes="(max-width: 640px) 280px, (max-width: 768px) 350px, (max-width: 1024px) 450px, 550px"
            className="h-auto w-full max-w-[280px] object-contain sm:max-w-[350px] md:max-w-[450px] lg:max-w-[550px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-20 w-full bg-gradient-to-b from-black/50 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-black/50 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-black/50 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-black/50 to-transparent"
          />
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {gallery.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActiveImage(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={activeImage === index}
              className={`cursor-pointer font-space-mono uppercase tracking-[0.2em] transition-colors ${
                activeImage === index
                  ? "font-bold text-[#8B3A3A]"
                  : "text-zinc-500 hover:text-zinc-900"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}