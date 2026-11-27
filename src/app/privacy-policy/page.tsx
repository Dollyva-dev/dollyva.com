import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Dollyva",
  description: "How Dollyva collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="w-full py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-950">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-zinc-600">
            Welcome to Dollyva (&ldquo;Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). This Privacy
            Policy explains how we collect, use, and protect information when you
            visit our website at dollyva.com.
          </p>
          <p className="mt-3 text-xs text-zinc-500">Last updated: June 2026</p>
        </header>

        <div className="space-y-10 text-zinc-700">
          <section>
            <h2 className="text-xl font-semibold text-zinc-900">1. Information we collect</h2>
            <p className="mt-3 leading-relaxed">
              We may collect information that you voluntarily provide through our
              contact forms, including:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>Name</li>
              <li>Email address</li>
              <li>Phone number (if provided)</li>
              <li>Project details or messages submitted by you</li>
            </ul>
            <p className="mt-4 leading-relaxed">
              We may also automatically collect certain technical information
              such as:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>IP address</li>
              <li>Browser type</li>
              <li>Device information</li>
              <li>Pages visited on our website</li>
              <li>Date and time of visits</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">2. How we use your information</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
              <li>Respond to inquiries and requests</li>
              <li>Provide information about our services</li>
              <li>Improve website functionality and user experience</li>
              <li>Monitor website performance and security</li>
              <li>Communicate regarding potential projects and business opportunities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">3. Cookies and analytics</h2>
            <p className="mt-3 leading-relaxed">
              Our website may use cookies and similar technologies to improve
              functionality and analyze website traffic. By continuing to use
              our website, you consent to the use of such technologies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">4. Information sharing</h2>
            <p className="mt-3 leading-relaxed">
              We do not sell, rent, or trade your personal information to third
              parties.
            </p>
            <p className="mt-3 leading-relaxed">
              We may share information when required by law or when necessary to
              protect our legal rights, business interests, or website security.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">5. Data security</h2>
            <p className="mt-3 leading-relaxed">
              We implement reasonable security measures to protect information
              from unauthorized access, disclosure, alteration, or destruction.
              However, no method of transmission over the internet can be
              guaranteed as completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">6. Third-party links</h2>
            <p className="mt-3 leading-relaxed">
              Our website may contain links to third-party websites. We are not
              responsible for the privacy practices or content of external
              websites.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">7. Data retention</h2>
            <p className="mt-3 leading-relaxed">
              We retain submitted information only for as long as necessary to
              fulfill business, legal, or operational purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">8. Your rights</h2>
            <p className="mt-3 leading-relaxed">
              You may request access to, correction of, or deletion of your
              personal information by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-zinc-900">9. Changes to this policy</h2>
            <p className="mt-3 leading-relaxed">
              We reserve the right to update this Privacy Policy at any time.
              Changes will become effective upon publication on this page.
            </p>
          </section>

          <section className="rounded-[2rem] border border-zinc-200 bg-white p-6 sm:p-8 shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-zinc-600">
                  Contact
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-zinc-900">10. Contact us</h2>
                <p className="mt-2 text-sm text-zinc-600">
                  Questions about privacy or data usage? Reach us here.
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
