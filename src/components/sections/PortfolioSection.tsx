const projects = [
  {
    title: "Project One",
    description: "Short description of your work and the outcome.",
  },
  {
    title: "Project Two",
    description: "Short description of your work and the outcome.",
  },
  {
    title: "Project Three",
    description: "Short description of your work and the outcome.",
  },
];

export function PortfolioSection() {
  return (
    <section className="w-full bg-white dark:bg-black">
      <div className="mx-auto w-full max-w-5xl px-6 py-20 sm:py-24">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-white sm:text-4xl">
          Portfolio
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
          A few selected projects. Replace these placeholders with real case studies, links, or screenshots.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-black/10 bg-zinc-50 p-6 dark:border-white/10 dark:bg-white/[0.04]"
            >
              <h2 className="text-base font-semibold text-black dark:text-white">{project.title}</h2>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
