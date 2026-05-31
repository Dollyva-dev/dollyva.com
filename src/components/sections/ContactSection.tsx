export function ContactSection() {
  return (
    <section id="contact" className="w-full bg-transparent">
      <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
        <h2 className="text-2xl font-semibold tracking-tight text-black">Contact</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600">
          Replace this block with your real contact details or a form.
        </p>
        <div className="mt-8 rounded-2xl border border-black/10 bg-zinc-50 p-6">
          <dl className="grid gap-4 text-sm">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <dt className="font-medium text-black">Email</dt>
              <dd className="text-zinc-700">hello@example.com</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <dt className="font-medium text-black">Location</dt>
              <dd className="text-zinc-700">Remote</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
