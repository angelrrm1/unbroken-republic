import Link from "next/link";

export default function Footer() {
  return (
    <footer
      aria-label="Footer"
      className="section-container border-t border-zinc-200"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2 className="font-kontanter text-[clamp(2rem,3vw,3rem)] uppercase text-black">
          UNBROKEN REPUBLIC
        </h2>

        <p className="mt-6 font-space-mono leading-relaxed text-zinc-600">
          Built through discipline.
          <br />
          Forged through consistency.
        </p>

        <nav
          aria-label="Footer navigation"
          className="mt-10 flex flex-wrap justify-center gap-8"
        >
          <Link
            href="#drop"
            className="font-space-mono text-xs uppercase tracking-[0.2em] text-black transition-colors hover:text-[#8B3A3A]"
          >
            Shop
          </Link>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-space-mono text-xs uppercase tracking-[0.2em] text-black transition-colors hover:text-[#8B3A3A]"
          >
            Instagram
          </a>
        </nav>

        <p className="mt-16 font-space-mono text-xs tracking-[0.15em] text-zinc-500">
          © 2026 UNBROKEN REPUBLIC
        </p>
      </div>
    </footer>
  );
}