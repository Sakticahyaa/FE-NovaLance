'use client';

import { useState } from 'react';
import Link from 'next/link';
import { mockJobs, Job } from '@/lib/mockData';

export default function JobsPage() {
  const [filter, setFilter] = useState<'all' | 'funded'>('funded');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredJobs = mockJobs.filter(job => {
    const matchesFilter = filter === 'all' || (filter === 'funded' && job.funded);
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="section-container">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Browse <span className="gradient-text">Jobs</span>
        </h1>
        <p className="text-gray-text text-lg">
          Find verified, funded opportunities. All payments guaranteed by smart contract escrow.
        </p>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="glass-card p-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <input
                  type="text"
                  className="input-field pl-10"
                  placeholder="Search by title, skill, or keyword..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-5 h-5 text-gray-text absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter('funded')}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === 'funded'
                    ? 'bg-primary text-white'
                    : 'bg-dark-lighter text-gray-text hover:text-white'
                }`}
              >
                Funded Only
              </button>
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-xl font-medium transition-all ${
                  filter === 'all'
                    ? 'bg-primary text-white'
                    : 'bg-dark-lighter text-gray-text hover:text-white'
                }`}
              >
                All Jobs
              </button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-4 flex items-center justify-between text-sm text-gray-text">
          <span>{filteredJobs.length} jobs found</span>
          {filter === 'funded' && (
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span>Showing only funded jobs with guaranteed escrow</span>
            </div>
          )}
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="max-w-6xl mx-auto">
        {filteredJobs.length === 0 ? (
          <div className="glass-card p-12 text-center">
            <svg className="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <h3 className="text-xl font-bold mb-2">No jobs found</h3>
            <p className="text-gray-text">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function JobCard({ job }: { job: Job }) {
  return (
    <Link href={`/jobs/${job.id}`}>
      <div className="glass-card p-6 hover-card h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
              {job.title}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-text">
              <span>{job.employerName || job.employer}</span>
              <span>•</span>
              <span>{new Date(job.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          {job.funded && (
            <div className="badge-funded ml-2">
              <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Funded
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-text text-sm mb-4 line-clamp-2 flex-1">
          {job.description}
        </p>

        {/* Budget & Milestones */}
        <div className="flex items-center gap-4 mb-4 pb-4 border-b border-white/10">
          <div>
            <div className="text-2xl font-bold text-primary">
              {job.budget.toLocaleString()} {job.currency}
            </div>
            <div className="text-xs text-gray-text">Total Budget</div>
          </div>
          <div className="h-10 w-px bg-white/10"></div>
          <div>
            <div className="text-2xl font-bold text-white">
              {job.milestones.length}
            </div>
            <div className="text-xs text-gray-text">Milestones</div>
          </div>
          <div className="h-10 w-px bg-white/10"></div>
          <div>
            <div className="text-2xl font-bold text-white">
              {job.applicants}
            </div>
            <div className="text-xs text-gray-text">Applicants</div>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {job.skills.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 4 && (
            <span className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-text">
              +{job.skills.length - 4} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
