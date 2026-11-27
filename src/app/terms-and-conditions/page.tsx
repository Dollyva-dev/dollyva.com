import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Dollyva",
  description: "Terms that govern use of the Dollyva website and services.",
};

export default function TermsAndConditionsPage() {
  return (
    <section className="w-full py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950">
            Terms and Conditions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600">
            Welcome to Dollyva. By accessing or using dollyva.com, you agree to
            comply with and be bound by these Terms and Conditions.
          </p>
          <p className="mt-3 text-xs text-zinc-500">Last updated: June 2026</p>
        </header>

        <div className="space-y-10 text-zinc-700">
          <section>
            <h2 className="text-xl font-semibold text-zinc-900">1. Acceptance of terms</h2>
            <p className="mt-3 leading-relaxed">
              By accessing this website, you acknowledge that you have read,
              understood, and agreed to these Terms and Conditions. If you do
              not agree, you should discontinue use of the website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">2. About our services</h2>
            <p className="mt-3 leading-relaxed">
              Dollyva is an information technology service provider offering
              software development, web development, technology consulting,
              digital solutions, and related professional services.
            </p>
            <p className="mt-3 leading-relaxed">
              Information provided on this website is for general informational
              purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">3. Website use</h2>
            <p className="mt-3 leading-relaxed">
              You agree to use the website only for lawful purposes and in a
              manner that does not:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>Violate applicable laws or regulations</li>
              <li>Interfere with website operations</li>
              <li>Attempt unauthorized access to systems or data</li>
              <li>Distribute malicious software or harmful content</li>
              <li>Infringe upon intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">4. Intellectual property</h2>
            <p className="mt-3 leading-relaxed">
              All content on this website, including text, graphics, logos,
              branding, designs, images, and software, is owned by or licensed
              to Dollyva and is protected by applicable intellectual property
              laws.
            </p>
            <p className="mt-3 leading-relaxed">
              No content may be copied, reproduced, distributed, or used without
              prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">5. Portfolio and project information</h2>
            <p className="mt-3 leading-relaxed">
              Portfolio projects displayed on the website are presented for
              informational and promotional purposes. Certain project details
              may be limited due to client confidentiality obligations.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">6. Contact forms</h2>
            <p className="mt-3 leading-relaxed">
              When submitting inquiries through our contact forms, you agree to
              provide accurate information and understand that submission of a
              request does not create a contractual relationship.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">7. Disclaimer</h2>
            <p className="mt-3 leading-relaxed">
              The website and its content are provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis without warranties of any kind, whether express
              or implied.
            </p>
            <p className="mt-3 leading-relaxed">
              We do not guarantee that the website will be uninterrupted,
              error-free, secure, or free from harmful components.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">8. Limitation of liability</h2>
            <p className="mt-3 leading-relaxed">
              To the maximum extent permitted by law, Dollyva shall not be
              liable for any direct, indirect, incidental, consequential, or
              special damages arising from the use of or inability to use this
              website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">9. Third-party websites</h2>
            <p className="mt-3 leading-relaxed">
              Our website may contain links to third-party websites. We do not
              control and are not responsible for their content, services, or
              practices.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">10. Modifications</h2>
            <p className="mt-3 leading-relaxed">
              We reserve the right to modify these Terms and Conditions at any
              time without prior notice. Continued use of the website
              constitutes acceptance of updated terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">11. Governing law</h2>
            <p className="mt-3 leading-relaxed">
              These Terms and Conditions shall be governed by and interpreted in
              accordance with the laws of Sri Lanka.
            </p>
          </section>

          <section className="rounded-[2rem] border border-zinc-200 bg-white p-6 sm:p-8 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                  Contact
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-900">12. Contact information</h2>
                <p className="mt-2 text-sm text-zinc-600">
                  For questions about these terms, reach out anytime.
                </p>
              </div>
              <a
                className="inline-flex items-center justify-center rounded-full border border-zinc-900 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                href="mailto:info@dollyva.com"
              >
                Email us
              </a>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm text-zinc-700">
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-600">Company</p>
                <p className="mt-1 font-medium text-zinc-900">Dollyva</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-600">Email</p>
                <a
                  className="mt-1 inline-flex rounded font-medium text-zinc-900 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
                  href="mailto:info@dollyva.com"
                >
                  info@dollyva.com
                </a>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-zinc-600">Location</p>
                <p className="mt-1 font-medium text-zinc-900">Sri Lanka</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
}
