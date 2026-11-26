import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[35vh] md:h-[40vh] lg:h-[calc(70svh-80px)] overflow-hidden bg-white">

      <Image
        src="/hero/athletes2.png"
        alt="Unbroken Republic Athletes"
        fill
        priority
        sizes="100vw"
        className="   fill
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
        <div className="
                        absolute
                        bottom-0
                        left-0
                        h-50
                        w-full
                        bg-gradient-to-b
                        from-transparent
                        to-black/30
                        pointer-events-none
                      "
        />
    </section>
  );
}