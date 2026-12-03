import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms and conditions for using Code Loom&apos;s website and design/engineering services.",
  alternates: {
    canonical: "https://codeloom.in/terms",
  },
  robots: { index: true, follow: true },
};

export default function TermsOfService() {
  return (
    <main className="flex-1 bg-surface pt-32 md:pt-44 pb-24 md:pb-36">
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <header className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <p className="type-eyebrow flex items-center gap-3 text-subtle">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Legal
              </p>
              <h1 className="type-h2 mt-6">Terms of Service</h1>
              <p className="mt-4 text-[15px] text-subtle">Last updated: December 1, 2026</p>
            </div>
          </header>

          <div className="prose-legal max-w-2xl lg:col-span-7 lg:col-start-6 [&>section:first-child>h2]:mt-0">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Code Loom website and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>
          <section>
            <h2>2. Use of License</h2>
            <p>
              Permission is granted to temporarily download one copy of the materials (information or software) on Code Loom&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title.
            </p>
          </section>
          <section>
            <h2>3. Service Provision</h2>
            <p>
              Code Loom provides design and software development services. All project scope, timelines, and deliverables are governed by individual client contracts which supersede these general terms in the event of a conflict.
            </p>
          </section>
          <section>
            <h2>4. Intellectual Property</h2>
            <p>
              The website and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio) are owned by Code Loom, its licensors, or other providers of such material.
            </p>
          </section>
          <section>
            <h2>5. Disclaimer</h2>
            <p>
              The materials on Code Loom&apos;s website are provided on an &lsquo;as is&rsquo; basis. Code Loom makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability.
            </p>
          </section>
          <section>
            <h2>6. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.
            </p>
          </section>
          </div>
        </div>
      </div>
    </main>
  );
}
