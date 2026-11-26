import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-80px)] overflow-hidden bg-white">

      <Image
        src="/hero/athletes2.png"
        alt="Unbroken Republic Athletes"
        fill
        priority
        sizes="100vw"
        className="
                      object-contain
                      object-right
                      md:object-center
                      max-md:object-top"
      />

      <div className="
                      absolute
                      inset-y-0
                      left-0
                      flex
                      items-center
                      max-md:items-start
                      max-md:top-8
                      max-md:bottom-auto
                      w-[52%]
                      max-w-[700px]
                      px-4
                      sm:px-8
                      lg:px-16
      ">

        <div className="w-full">

          <h1 className="hero-title">FORGED</h1>
          <h1 className="hero-title">FOR</h1>
          <h1 className="hero-title">PERFORMANCE</h1>

          <button className="hero-button mt-8">
            SHOP THE DROP
          </button>

          <h2 className="hero-subtitle mt-6">
            BUILD THROUGH DISCIPLINE
          </h2>

        </div>
      </div>

    </section>
  );
}