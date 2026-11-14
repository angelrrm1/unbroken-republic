export default function Navbar() {
return (
<header className="bg-[#2f2f2f] text-white">
<nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-8">
<div className="text-4xl font-bold">
UR
</div>
 
<ul className="flex gap-8 font-medium uppercase">
<li>Men</li>
<li>Women</li>
<li>On Sale!</li>
</ul>
 
<div>
Cart
</div>
</nav>
</header>
);
}