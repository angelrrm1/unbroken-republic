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
        
    },

    {
        id: 2,
        label: "DROP 02",
        name: "DIMNESS TEE",
        price: "39.99€",
        description: "Forged through discipline.",
        frontImage: "/products/dimness-tee-front.png",
        backImage: "/products/dimness-tee-back.png",
    },

    {
        id: 3,
        label: "DROP 03",
        name: "REPUBLIC DRAWERS",
        price: "39.99€",
        description: "The uniform doesn't define you.",
        frontImage: "/products/republic-drawers-front.png",
        backImage: "/products/republic-drawers-back.png",
    },
];

export default function DropShowcase() {

    const [activeDrop, setActiveDrop] = useState(0);

    const [showBack, setShowBack] = useState(false);

    const currentDrop = drops[activeDrop];

    return (
        <section className="mx-auto max-w-7xl px-6 py-20">

            <div className="text-center">
                <h2 className="font-kontanter text-[clamp(3rem,5vw,5rem)] text-black">
                    THE UNIFORM
                </h2>

                <p className="font-space-mono mt-6 text-lg text-zinc-800">
                    The uniform doesn't define you.
                    <br />
                    The work does.
                </p>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-2">

                <div className="flex flex-col items-center mr-10">

                    <div className="mt-4 flex gap-8">

                        <button
                            onClick={() => setShowBack(false)}
                            className={`font-space-mono uppercase tracking-[0.2em] transition ${!showBack
                                ? "text-[#8B3A3A]"
                                : "text-zinc-400"
                                }`}
                        >
                            FRONT
                        </button>

                        <button
                            onClick={() => setShowBack(true)}
                            className={`font-space-mono uppercase tracking-[0.2em] transition ${showBack
                                ? "text-[#8B3A3A]"
                                : "text-zinc-400"
                                }`}
                        >
                            BACK
                        </button>

                    </div>

                    <Image
                        src={showBack ? currentDrop.backImage : currentDrop.frontImage}
                        alt={currentDrop.name}
                        width={700}
                        height={700}
                        className="mt-8 h-auto w-full max-w-lg"
                    />

                </div>

                <div className="flex flex-col justify-center ml-10">

                    <p className="font-space-mono text-sm uppercase tracking-[0.3em]">
                        {currentDrop.label}
                    </p>

                    <h3 className="font-kontanter mt-0 text-[clamp(2.5rem,4vw,4rem)] text-black">
                        {currentDrop.name}
                    </h3>

                    <p className="font-space-mono mt-15 text-xl text-zinc-800">
                        {currentDrop.description}
                    </p>

                    <p className="mt-8 text-3xl font-bold text-zinc-900">
                        {currentDrop.price}
                    </p>

                    <Link
                        href="#"
                        className="hero-button mt-10 inline-block"
                    >
                        SHOP THE DROP
                    </Link>

                    <div className="mt-12 flex gap-8">

                        {drops.map((drop, index) => (
                            <button
                                key={drop.id}
                                onClick={() => {
                                    setActiveDrop(index);
                                    setShowBack(false);
                                }}
                                className={`font-space-mono uppercase tracking-[0.2em] transition ${activeDrop === index
                                    ? "text-[#8B3A3A]"
                                    : "text-zinc-500"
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