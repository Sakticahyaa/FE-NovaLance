'use client';

import { mockProfile, mockProjects, mockJobs } from '@/lib/mockData';
import Link from 'next/link';

export default function DashboardPage() {
  const profile = mockProfile;
  const activeProjects = mockProjects.filter(p => p.status === 'in-progress');
  const myPostedJobs = mockJobs.filter(j => j.employer === profile.address).slice(0, 2);
  const recommendedJobs = mockJobs.filter(j => j.funded).slice(0, 3);

  return (
    <div className="section-container max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">
          Welcome back, <span className="gradient-text">{profile.name}</span>
        </h1>
        <p className="text-gray-text text-lg">
          Here's what's happening with your projects and earnings.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="glass-card p-6 hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-text">Total Earned</span>
            <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-3xl font-bold gradient-text">
            {profile.totalEarnings.toLocaleString()}
          </div>
          <div className="text-xs text-gray-text mt-1">IDRX</div>
        </div>

        <div className="glass-card p-6 hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-text">Active Projects</span>
            <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white">
            {activeProjects.length}
          </div>
          <div className="text-xs text-gray-text mt-1">In Progress</div>
        </div>

        <div className="glass-card p-6 hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-text">Completed</span>
            <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white">
            {profile.completedProjects}
          </div>
          <div className="text-xs text-gray-text mt-1">Projects</div>
        </div>

        <div className="glass-card p-6 hover-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-text">Rating</span>
            <svg className="w-5 h-5 text-warning" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <div className="text-3xl font-bold text-white">
            {profile.rating}
          </div>
          <div className="text-xs text-gray-text mt-1">Average</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Projects */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Active Projects</h2>
              <Link href="/projects" className="text-sm text-primary hover:text-primary-light">
                View All →
              </Link>
            </div>

            {activeProjects.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
                <h3 className="text-lg font-bold mb-2">No active projects</h3>
                <p className="text-gray-text mb-4">Find your next opportunity</p>
                <Link href="/jobs" className="btn-primary inline-block">
                  Browse Jobs
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {activeProjects.map((project) => (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <div className="p-6 bg-dark-lighter rounded-2xl hover-card">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-white mb-1">{project.title}</h3>
                          <div className="text-sm text-gray-text">
                            {project.budget.toLocaleString()} {project.currency} • Started {new Date(project.startedAt).toLocaleDateString()}
                          </div>
                        </div>
                        <div className="badge-pending">In Progress</div>
                      </div>

                      {/* Milestones Progress */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-text">Milestones Progress</span>
                          <span className="text-white font-medium">
                            {project.milestones.filter(m => m.status === 'approved').length} / {project.milestones.length}
                          </span>
                        </div>
                        <div className="progress-bar">
                          <div
                            className="progress-fill"
                            style={{
                              width: `${(project.milestones.filter(m => m.status === 'approved').length / project.milestones.length) * 100}%`,
                            }}
                          />
                        </div>
                      </div>

                      {/* Next Milestone */}
                      {project.milestones.find(m => m.status === 'in-progress' || m.status === 'pending') && (
                        <div className="mt-4 p-3 bg-dark rounded-xl border border-primary/20">
                          <div className="text-xs text-gray-text mb-1">Next Milestone:</div>
                          <div className="text-sm font-medium text-white">
                            {project.milestones.find(m => m.status === 'in-progress' || m.status === 'pending')?.name}
                          </div>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* My Posted Jobs (if any) */}
          {myPostedJobs.length > 0 && (
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">My Posted Jobs</h2>
                <Link href="/post-job" className="text-sm text-primary hover:text-primary-light">
                  Post New →
                </Link>
              </div>

              <div className="space-y-3">
                {myPostedJobs.map((job) => (
                  <Link key={job.id} href={`/jobs/${job.id}`}>
                    <div className="p-4 bg-dark-lighter rounded-2xl hover-card flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-white mb-1">{job.title}</div>
                        <div className="text-sm text-gray-text">
                          {job.applicants} applicants • {job.budget.toLocaleString()} {job.currency}
                        </div>
                      </div>
                      {job.funded ? (
                        <div className="badge-funded">Funded</div>
                      ) : (
                        <div className="badge-pending">Not Funded</div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/jobs" className="btn-primary w-full group">
                Browse Jobs
                <svg className="inline-block w-4 h-4 ml-2 arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="/post-job" className="btn-secondary w-full">
                Post a Job
              </Link>
              <Link href="/profile" className="btn-secondary w-full">
                Edit Profile
              </Link>
            </div>
          </div>

          {/* AI Recommended Jobs */}
          <div className="glass-card p-6 border-primary/30">
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <h3 className="font-bold">AI Recommended</h3>
            </div>
            <p className="text-sm text-gray-text mb-4">
              Based on your verified skills
            </p>
            <div className="space-y-3">
              {recommendedJobs.map((job) => (
                <Link key={job.id} href={`/jobs/${job.id}`}>
                  <div className="p-3 bg-dark-lighter rounded-xl hover-card">
                    <div className="font-medium text-white text-sm mb-1 line-clamp-1">
                      {job.title}
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-text">
                      <span>{job.budget.toLocaleString()} {job.currency}</span>
                      <div className="badge-funded text-xs">Funded</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <Link href="/jobs" className="btn-secondary w-full mt-4 text-sm">
              View All Matches
            </Link>
          </div>

          {/* Recent Activity */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-success/10 border border-success/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Milestone approved</p>
                  <p className="text-xs text-gray-text mt-0.5">2 hours ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">Payment received</p>
                  <p className="text-xs text-gray-text mt-0.5">1 day ago</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-warning/10 border border-warning/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-white">New attestation earned</p>
                  <p className="text-xs text-gray-text mt-0.5">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
