import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[440px] items-center overflow-hidden bg-white pt-20 sm:min-h-[500px] lg:h-[calc(78svh-80px)] lg:min-h-[560px]">
      <Image
        src="/hero/athletes2.png"
        alt="Unbroken Republic Athletes"
        fill
        priority
        sizes="100vw"
        className="object-contain object-right max-md:object-top md:object-center"
      />

      <div className="relative z-10 flex w-[58%] max-w-[700px] items-center px-4 sm:w-[52%] sm:px-8 lg:px-16 max-md:self-start max-md:pt-6">
        <div className="w-full">
          <h1 className="hero-title">
            <span className="block">FORGED</span>
            <span className="block">FOR</span>
            <span className="block">PERFORMANCE</span>
          </h1>

          <Link href="#drop" className="hero-button mt-8 inline-block">
            SHOP THE DROP
          </Link>

          <p className="hero-subtitle mt-6">
            BUILD THROUGH DISCIPLINE
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-black/15"
      />
    </section>
  );
}