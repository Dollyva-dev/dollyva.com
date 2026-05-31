const services = [
  {
    title: "Website design",
    description: "Landing pages and multi-page sites with a clean, modern layout.",
  },
  {
    title: "Development",
    description: "Next.js builds with strong performance, accessibility, and maintainable structure.",
  },
  {
    title: "Maintenance",
    description: "Ongoing updates, fixes, and content changes as your site evolves.",
  },
];

export function ServicesSection() {
  return (
    <section className="w-full bg-zinc-50 dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-4xl">
          Services
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          What I can help you with. Replace these with your real offerings and pricing/process.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-black/10 bg-white p-6 dark:border-white/10 dark:bg-black"
            >
              <h2 className="text-base font-semibold text-black dark:text-white">{service.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
