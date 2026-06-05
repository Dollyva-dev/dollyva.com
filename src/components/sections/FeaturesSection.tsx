const features = [
  {
    title: "Simple structure",
    description: "Header + sections + footer, all in predictable folders.",
  },
  {
    title: "Tailwind-ready",
    description: "Works out of the box with the default Tailwind setup.",
  },
  {
    title: "Template-friendly",
    description: "Duplicate the repo and swap content without touching routing.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-transparent">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-zinc-900 text-center">Features.</h2>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-3xl border border-zinc-200/50 bg-zinc-50 p-8"
            >
              <h3 className="text-xl font-semibold tracking-tight text-zinc-900">{feature.title}</h3>
              <p className="mt-3 text-base font-medium leading-relaxed text-zinc-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
