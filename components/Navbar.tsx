import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        
        <Link href="/" className="flex items-center">
          
          {/* Desktop */}
          <Image
            src="/brand/ur-logo-black.png"
            alt="Unbroken Republic"
            width={280}
            height={70}
            className="hidden md:block"
            priority
          />

          {/* Mobile */}
          <Image
            src="/brand/ur-black.png"
            alt="Unbroken Republic"
            width={60}
            height={60}
            className="md:hidden"
            priority
          />

        </Link>

        <ul className="hidden gap-10 text-sm font-medium uppercase tracking-widest text-zinc-900 md:flex">
          <li>
            <Link href="#">Men</Link>
          </li>

          <li>
            <Link href="#">Women</Link>
          </li>

          <li>
            <Link href="#">Collections</Link>
          </li>

          <li>
            <Link href="#">Community</Link>
          </li>
        </ul>

        <div className="hidden items-center gap-6 text-zinc-900 md:flex">
          <button>CART</button>
          <button>ACCOUNT</button>
        </div>

        <button className="md:hidden">
          MENU
        </button>
      </nav>
    </header>
  );
}