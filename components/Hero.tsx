export default function Hero() {
  return (
    <section className="flex min-h-[700px] items-center justify-center bg-zinc-100">
      <div className="text-center">
        <h1 className="mb-8 text-7xl font-black uppercase">
          Unbroken Republic
        </h1>

        <h2 className="mb-10 text-4xl uppercase tracking-widest">
          Forged For Performance
        </h2>

        <button className="rounded-lg border border-red-500 px-8 py-4 text-2xl font-bold text-red-500">
          Shop Now
        </button>
      </div>
    </section>
  );
}