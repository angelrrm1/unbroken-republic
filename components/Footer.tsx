import Link from "next/link";

export default function Footer() {
  return (
    <footer className="section-container border-t border-zinc-200">

      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">

        <h2 className="font-kontanter text-[clamp(2rem,3vw,3rem)] text-black">
          UNBROKEN REPUBLIC
        </h2>

        <p className="font-space-mono mt-6 text-zinc-600">
          Built through discipline.
          <br />
          Forged through consistency.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-8">

          <Link
            href="#"
            className="font-space-mono text-black uppercase tracking-[0.2em] transition hover:text-[#8B3A3A]"
          >
            Shop
          </Link>

          <Link
            href="#"
            className="font-space-mono text-black uppercase tracking-[0.2em] transition hover:text-[#8B3A3A]"
          >
            Instagram
          </Link>

        </div>

        <p className="font-space-mono mt-16 text-sm text-zinc-500">
          © 2026 UNBROKEN REPUBLIC
        </p>

      </div>

    </footer>
  );
}