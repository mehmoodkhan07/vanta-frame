export const metadata = {
  title: 'Terms & Conditions — VantaFrame Creative Studio',
  description: 'Terms of service and production engagement guidelines for VantaFrame Creative Studio.',
};

export default function TermsPage() {
  return (
    <div className="space-y-16 pb-24 ambient-mesh overflow-hidden">
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-[#AAB2C5]">Effective Date: November 2026</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl glass-card-elevated border border-white/10 space-y-8 text-sm text-[#AAB2C5] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Creative Engagement Scope</h2>
            <p>
              VantaFrame Creative Studio provides creative agency services, including AI ad generation, video editing, product commercial production, and real estate visual media. Specific project deliverables, milestone timelines, and commercial licensing terms are governed by individual master service agreements and statements of work executed with clients.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. Intellectual Property &amp; Commercial Rights</h2>
            <p>
              Upon receipt of full contract payment, commercial rights for bespoke deliverables are transferred to the client as stipulated in the project agreement. VantaFrame retains the right to display approved portfolio work, case studies, and non-confidential metrics for studio demonstration purposes unless non-disclosure covenants specify otherwise.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Ethical AI &amp; Disclosures</h2>
            <p>
              Where generative artificial intelligence is utilized in asset generation, VantaFrame ensures all neural training weights and synthesized components comply with commercial copyright clearances.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
