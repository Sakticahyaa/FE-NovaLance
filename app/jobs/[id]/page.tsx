'use client';

import { use } from 'react';
import Link from 'next/link';
import { getJobById } from '@/lib/mockData';

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const job = getJobById(id);

  if (!job) {
    return (
      <div className="section-container">
        <div className="glass-card p-12 text-center max-w-2xl mx-auto">
          <svg className="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="text-2xl font-bold mb-2">Job Not Found</h1>
          <p className="text-gray-text mb-6">This job posting doesn't exist or has been removed.</p>
          <Link href="/jobs" className="btn-primary inline-block">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="section-container max-w-6xl mx-auto">
      {/* Back Button */}
      <Link href="/jobs" className="inline-flex items-center text-gray-text hover:text-white transition-colors mb-6">
        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Jobs
      </Link>

      {/* Job Header */}
      <div className="glass-card p-8 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h1 className="text-3xl md:text-4xl font-bold">{job.title}</h1>
              {job.funded && (
                <div className="badge-funded">
                  <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Funded
                </div>
              )}
            </div>
            <div className="flex items-center gap-4 text-sm text-gray-text">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                {job.employerName || job.employer}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Posted {new Date(job.createdAt).toLocaleDateString()}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                {job.applicants} applicants
              </span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-4xl font-bold gradient-text mb-1">
              {job.budget.toLocaleString()}
            </div>
            <div className="text-sm text-gray-text">{job.currency} Total</div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4 pt-6 border-t border-white/10">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{job.milestones.length}</div>
            <div className="text-xs text-gray-text">Milestones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">{job.skills.length}</div>
            <div className="text-xs text-gray-text">Skills Required</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">{job.escrowAmount.toLocaleString()}</div>
            <div className="text-xs text-gray-text">Escrow Locked</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-primary">{job.status}</div>
            <div className="text-xs text-gray-text">Status</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="glass-card p-6">
            <h2 className="text-2xl font-bold mb-4">Description</h2>
            <p className="text-gray-text leading-relaxed whitespace-pre-line">
              {job.description}
            </p>
          </div>

          {/* Milestones */}
          <div className="glass-card p-6">
            <h2 className="text-2xl font-bold mb-4">Payment Milestones</h2>
            <div className="space-y-3">
              {job.milestones.map((milestone, index) => (
                <div key={milestone.id} className="flex items-center gap-4 p-4 bg-dark-lighter rounded-2xl">
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-white mb-1">{milestone.name}</div>
                    <div className="text-sm text-gray-text">
                      {milestone.percentage}% • {milestone.amount.toLocaleString()} {job.currency}
                    </div>
                  </div>
                  <div className="badge-pending">
                    {milestone.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Escrow Info */}
          {job.funded && (
            <div className="glass-card p-6 border-success/30">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <h3 className="font-bold text-white mb-1">Payment Guaranteed</h3>
                  <p className="text-sm text-gray-text">
                    {job.escrowAmount.toLocaleString()} {job.currency} is locked in escrow smart contract.
                    Funds are verifiable onchain and will be released as you complete each milestone.
                  </p>
                  <button className="text-sm text-primary hover:text-primary-light mt-2 flex items-center gap-1">
                    View on BaseScan
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Skills Required */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Skills Required</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-xl bg-primary/10 text-primary border border-primary/20 font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Apply Section */}
          <div className="glass-card p-6 sticky top-24">
            <h3 className="text-lg font-bold mb-4">Apply for this Job</h3>
            <p className="text-sm text-gray-text mb-4">
              Submit your application to be considered for this project. Make sure your profile shows relevant experience.
            </p>
            <button className="btn-primary w-full mb-3 group">
              Apply Now
              <svg className="inline-block w-5 h-5 ml-2 arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </button>
            <Link href={`/profile/${job.employer}`} className="btn-secondary w-full text-center block">
              View Employer Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
