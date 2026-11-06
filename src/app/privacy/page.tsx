export const metadata = {
  title: 'Privacy Policy — VantaFrame Creative Studio',
  description: 'How VantaFrame collects, protects, and handles prospective client data and brief submissions.',
};

export default function PrivacyPage() {
  return (
    <div className="space-y-16 pb-24 ambient-mesh overflow-hidden">
      <section className="relative pt-28 pb-12 px-4 sm:px-6 lg:px-8 cyber-grid overflow-hidden">
        <div className="max-w-4xl mx-auto space-y-4 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#AAB2C5]">Effective Date: November 2026</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl glass-card-elevated border border-white/10 space-y-8 text-sm text-[#AAB2C5] leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
            <p>
              When you submit an inquiry or project brief on VantaFrame Creative Studio, we collect your name, work email, company name, service selections, project budget preferences, and message content.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">2. How We Use Your Information</h2>
            <p>
              We use collected data solely to review project viability, formulate commercial proposals, communicate regarding project timelines, and deliver creative services. We never sell or lease your personal information to third-party data brokers.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">3. Security Controls &amp; Data Storage</h2>
            <p>
              Client brief records are securely stored within encrypted database clusters managed via MongoDB Atlas with strict role-based access control. All network transmissions are protected via Transport Layer Security (TLS/HTTPS).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-bold text-white">4. Your Rights</h2>
            <p>
              You have the right to request access to, correction of, or permanent deletion of any personal data we hold about you. Contact hello@vantaframe.studio for any privacy-related requests.
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
