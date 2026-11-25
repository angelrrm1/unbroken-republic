import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative">

      <Image
        src="/hero/athletes.png"
        alt="Unbroken Republic Athletes"
        width={1920}
        height={1080}
        className="w-full h-auto"
        priority
      />

      <div className="absolute inset-0 flex items-center">
        <div className="pl-8 lg:pl-20">

          <h1 className="font-kontanter text-black text-5xl lg:text-8xl font-black uppercase">
            FORGED
          </h1>

          <h1 className="font-kontanter text-black text-5xl lg:text-8xl font-black uppercase">
            FOR
          </h1>

          <h1 className="font-kontanter text-black text-5xl lg:text-8xl font-black uppercase">
            PERFORMANCE
          </h1>

        </div>
      </div>

    </section>
  );
}