import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="section-container min-h-[calc(100vh-80px)] flex items-center">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            Built on Base • IDRX Native • AI-Powered
          </div>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            The{' '}
            <span className="gradient-text">Trust Layer</span>
            <br />
            for the Gig Economy
          </h1>

          <p className="text-xl md:text-2xl text-gray-text max-w-3xl mx-auto">
            NovaLance solves fake CVs and payment disputes with smart contract escrows,
            onchain attestations, and AI-powered matching.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link href="/jobs" className="btn-primary text-lg group">
              Browse Jobs
              <svg className="inline-block w-5 h-5 ml-2 arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/post-job" className="btn-secondary text-lg">
              Post a Job
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto">
            <div>
              <div className="text-4xl font-bold gradient-text">0%</div>
              <div className="text-sm text-gray-text mt-1">Platform Fees</div>
              <div className="text-xs text-gray-text/60">(vs 20% on Upwork)</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text">Instant</div>
              <div className="text-sm text-gray-text mt-1">Payments</div>
              <div className="text-xs text-gray-text/60">(vs 14-day hold)</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text">100%</div>
              <div className="text-sm text-gray-text mt-1">Verified</div>
              <div className="text-xs text-gray-text/60">(onchain proof)</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-container bg-dark-lighter/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            How <span className="gradient-text">NovaLance</span> Works
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="glass-card p-8 hover-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">1. Lock Funds in Escrow</h3>
              <p className="text-gray-text">
                Employers deposit IDRX to smart contract. Funds are guaranteed and visible onchain. No fake jobs, no ghosting.
              </p>
            </div>

            {/* Step 2 */}
            <div className="glass-card p-8 hover-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">2. AI Matches Verified Talent</h3>
              <p className="text-gray-text">
                Our AI suggests freelancers based on onchain attestations. No fake CVs, only verified work history.
              </p>
            </div>

            {/* Step 3 */}
            <div className="glass-card p-8 hover-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">3. Instant Payment Release</h3>
              <p className="text-gray-text">
                Approve milestones, funds auto-release. Attestation minted to freelancer. Portable reputation forever.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="section-container">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose <span className="gradient-text">NovaLance</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-card p-6 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold mb-2">Guaranteed Payments</h3>
                <p className="text-gray-text text-sm">Smart contract escrow ensures freelancers get paid. No more payment disputes or ghosting.</p>
              </div>
            </div>

            <div className="glass-card p-6 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold mb-2">Save $1,000 per $5K Project</h3>
                <p className="text-gray-text text-sm">0% platform fees vs Upwork's 20%. Pay only gas fees on Base (~$0.01).</p>
              </div>
            </div>

            <div className="glass-card p-6 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold mb-2">Verified Skills Only</h3>
                <p className="text-gray-text text-sm">Onchain attestations prove real work history. No more fake CVs or inflated claims.</p>
              </div>
            </div>

            <div className="glass-card p-6 flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-bold mb-2">IDRX Native</h3>
                <p className="text-gray-text text-sm">Built for Indonesia. Pay in rupiah (IDRX) with instant withdrawal to local banks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-container">
        <div className="glass-card p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Get Started</span>?
          </h2>
          <p className="text-xl text-gray-text mb-8">
            Join the future of freelancing. Connect your wallet and start working with guaranteed payments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/jobs" className="btn-primary text-lg group">
              Find Your First Job
              <svg className="inline-block w-5 h-5 ml-2 arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="/post-job" className="btn-secondary text-lg">
              Hire Top Talent
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
