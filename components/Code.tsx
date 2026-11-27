export default function Code() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 bg-white">

      <h2 className="font-kontanter text-center text-5xl text-black uppercase">
        THE CODE
      </h2>

      <div className="mt-20 grid gap-16 md:grid-cols-3">

        <div className="flex flex-col items-center text-center">
          <h3 className="font-kontanter text-3xl text-black">
            DISCIPLINE
          </h3>

          <p className="font-space-mono mt-4 text-zinc-600">
            Consistency creates results.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <h3 className="font-kontanter text-3xl text-black">
            CONSISTENCY
          </h3>

          <p className="font-space-mono mt-4 text-zinc-600">
            Small actions repeated daily.
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <h3 className="font-kontanter text-3xl text-black">
            ACCOUNTABILITY
          </h3>

          <p className="font-space-mono mt-4 text-zinc-600">
            Progress starts with ownership.
          </p>
        </div>

      </div>

    </section>
  );
}