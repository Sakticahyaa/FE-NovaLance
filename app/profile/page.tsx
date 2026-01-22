'use client';

import { mockProfile, mockProjects } from '@/lib/mockData';
import Link from 'next/link';

export default function ProfilePage() {
  const profile = mockProfile;
  const activeProjects = mockProjects.filter(p => p.status === 'in-progress');
  const completedProjects = mockProjects.filter(p => p.status === 'completed');

  return (
    <div className="section-container max-w-6xl mx-auto">
      {/* Profile Header */}
      <div className="glass-card p-8 mb-6">
        <div className="flex flex-col md:flex-row items-start gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-4xl font-bold shadow-lg shadow-primary/20">
            {profile.name?.[0] || '?'}
          </div>

          {/* Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{profile.name || 'Anonymous'}</h1>
            <div className="flex items-center gap-4 text-sm text-gray-text mb-4">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
                {profile.address.slice(0, 6)}...{profile.address.slice(-4)}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Joined {new Date(profile.joinedAt).toLocaleDateString()}
              </span>
            </div>
            {profile.bio && (
              <p className="text-gray-text mb-4">{profile.bio}</p>
            )}

            {/* Stats */}
            <div className="flex flex-wrap gap-6">
              <div>
                <div className="text-2xl font-bold gradient-text">{profile.completedProjects}</div>
                <div className="text-xs text-gray-text">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">{profile.totalEarnings.toLocaleString()}</div>
                <div className="text-xs text-gray-text">IDRX Earned</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text flex items-center gap-1">
                  {profile.rating}
                  <svg className="w-5 h-5 text-warning" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <div className="text-xs text-gray-text">Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold gradient-text">{profile.attestations.length}</div>
                <div className="text-xs text-gray-text">Verified Skills</div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2">
            <button className="btn-secondary">
              Edit Profile
            </button>
            <button className="btn-secondary">
              Share Profile
            </button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Verified Skills (Attestations) */}
          <div className="glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Verified Skills</h2>
              <button className="text-sm text-primary hover:text-primary-light flex items-center gap-1">
                Request Verification
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            {profile.attestations.length === 0 ? (
              <div className="text-center py-8">
                <svg className="w-16 h-16 mx-auto text-gray-text mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <p className="text-gray-text">No verified skills yet. Complete projects to earn attestations.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {profile.attestations.map((attestation) => (
                  <div key={attestation.id} className="p-4 bg-dark-lighter rounded-2xl border border-success/20">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-success/10 border border-success/20 flex items-center justify-center">
                        <svg className="w-5 h-5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-white mb-1">{attestation.skill}</div>
                        <div className="text-xs text-gray-text mb-2">
                          Verified by {attestation.issuerName || attestation.issuer}
                        </div>
                        <div className="text-xs text-gray-text">
                          {new Date(attestation.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                      <button className="text-primary hover:text-primary-light">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Projects */}
          {activeProjects.length > 0 && (
            <div className="glass-card p-6">
              <h2 className="text-2xl font-bold mb-6">Active Projects</h2>
              <div className="space-y-4">
                {activeProjects.map((project) => (
                  <Link key={project.id} href={`/projects/${project.id}`}>
                    <div className="p-4 bg-dark-lighter rounded-2xl hover-card">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-white mb-1">{project.title}</h3>
                          <div className="text-sm text-gray-text">
                            {project.budget.toLocaleString()} {project.currency}
                          </div>
                        </div>
                        <div className="badge-pending">In Progress</div>
                      </div>

                      {/* Progress */}
                      <div className="mb-2">
                        <div className="flex items-center justify-between text-xs text-gray-text mb-1">
                          <span>Progress</span>
                          <span>
                            {project.milestones.filter(m => m.status === 'approved').length} / {project.milestones.length} milestones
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
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Skills */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-sm rounded-xl bg-primary/10 text-primary border border-primary/20"
                >
                  {skill}
                </span>
              ))}
            </div>
            <button className="text-sm text-primary hover:text-primary-light mt-4 flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Skill
            </button>
          </div>

          {/* AI Recommendations */}
          <div className="glass-card p-6 border-primary/30">
            <div className="flex items-start gap-3 mb-4">
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              <div>
                <h3 className="font-bold text-white mb-1">AI Job Matches</h3>
                <p className="text-sm text-gray-text mb-3">
                  Based on your verified skills, you're a good match for 3 jobs
                </p>
                <Link href="/jobs" className="btn-primary w-full text-center text-sm">
                  View Matches
                </Link>
              </div>
            </div>
          </div>

          {/* Wallet Info */}
          <div className="glass-card p-6">
            <h3 className="text-lg font-bold mb-4">Wallet</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-text">Address:</span>
                <span className="text-white font-mono">
                  {profile.address.slice(0, 6)}...{profile.address.slice(-4)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Network:</span>
                <span className="text-white">Base Sepolia</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-text">Balance:</span>
                <span className="text-white font-medium">1,234 IDRX</span>
              </div>
            </div>
            <button className="btn-secondary w-full mt-4 text-sm">
              View on BaseScan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
