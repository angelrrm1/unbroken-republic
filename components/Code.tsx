const pillars = [
  {
    code: "01",
    title: "DISCIPLINE",
    description: "Consistency creates results.",
  },
  {
    code: "02",
    title: "CONSISTENCY",
    description: "Small actions repeated daily.",
  },
  {
    code: "03",
    title: "ACCOUNTABILITY",
    description: "Progress starts with ownership.",
  },
];

export default function Code() {
  return (
    <section className="section-container">
      <h2 className="font-kontanter text-center text-5xl uppercase text-black">
        THE CODE
      </h2>

      <div className="mt-20 grid gap-16 md:grid-cols-3">
        {pillars.map((pillar) => (
          <div
            key={pillar.code}
            className="flex flex-col items-center border-t border-zinc-200 pt-8 text-center"
          >
            <span className="font-space-mono text-xs tracking-[0.25em] text-[#8B3A3A]">
              {pillar.code}
            </span>

            <h3 className="mt-3 font-kontanter text-3xl uppercase text-black">
              {pillar.title}
            </h3>

            <p className="mt-4 font-space-mono leading-relaxed text-zinc-600">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}