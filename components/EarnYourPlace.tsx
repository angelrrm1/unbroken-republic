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
            setActiveImage((prev) =>
                prev === gallery.length - 1 ? 0 : prev + 1
            );
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="section-container">

            <div className="text-center">
                <h2 className="font-kontanter text-[clamp(3rem,5vw,5rem)] text-black">
                    EARN YOUR PLACE
                </h2>

                <p className="font-space-mono mt-6 text-lg text-zinc-800">
                    The Republic isn't joined.
                    <br />
                    It's earned.
                </p>
            </div>

            <div className="mt-16">

                <div className="relative mx-auto w-fit overflow-hidden rounded-xl shadow-[0_0_40px_10px_rgba(0,0,0,2)]
">

                    <Image
                        src={gallery[activeImage]}
                        alt={`Earn Your Place ${activeImage + 1}`}
                        width={900}
                        height={1400}
                        priority
                        className="
                                    h-auto
                                    w-full
                                    max-w-[280px]
                                    sm:max-w-[350px]
                                    md:max-w-[450px]
                                    lg:max-w-[550px]
                                    object-contain
                                  "
                    />

                    <div className="absolute top-0 left-0 h-20 w-full bg-gradient-to-b from-black/50 to-transparent" />

                    <div className="absolute bottom-0 left-0 h-20 w-full bg-gradient-to-t from-black/50 to-transparent" />

                    <div className="absolute top-0 left-0 h-full w-12 bg-gradient-to-r from-black/50 to-transparent" />

                    <div className="absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-black/50 to-transparent" />

                </div>

                <div className="mt-10 flex justify-center gap-6 flex-wrap">

                    {gallery.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveImage(index)}
                            className={`font-space-mono uppercase tracking-[0.2em] transition ${activeImage === index
                                ? "text-[#8B3A3A]"
                                : "text-zinc-500"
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