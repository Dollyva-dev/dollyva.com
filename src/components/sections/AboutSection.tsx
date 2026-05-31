export function AboutSection() {
  return (
    <section id="about" className="w-full bg-transparent">
      <div className="mx-auto flex max-w-7xl flex-col items-center px-6 py-24 sm:py-32">
        <h2 className="text-2xl font-semibold tracking-tight text-black">About</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-zinc-600">
          Each section of this page lives in its own file under <span className="font-medium">src/components/sections</span>,
          so you can copy, delete, or rearrange sections when starting a new project.
          dollyva.com is built with Next.js and Tailwind CSS, and this starter template is open source on{" "}
        </p>
      </div>
    </section>
  );
}
