'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Milestone } from '@/lib/mockData';

export default function PostJobPage() {
  const [milestones, setMilestones] = useState<Partial<Milestone>[]>([
    { name: '', percentage: 100, status: 'pending' },
  ]);
  const [totalPercentage, setTotalPercentage] = useState(100);

  const addMilestone = () => {
    if (milestones.length < 5) {
      const newPercentage = Math.floor(100 / (milestones.length + 1));
      const updatedMilestones = milestones.map(m => ({
        ...m,
        percentage: newPercentage,
      }));
      setMilestones([...updatedMilestones, { name: '', percentage: newPercentage, status: 'pending' }]);
      setTotalPercentage(newPercentage * (milestones.length + 1));
    }
  };

  const removeMilestone = (index: number) => {
    if (milestones.length > 1) {
      const updated = milestones.filter((_, i) => i !== index);
      const newPercentage = Math.floor(100 / updated.length);
      const balanced = updated.map(m => ({ ...m, percentage: newPercentage }));
      setMilestones(balanced);
      setTotalPercentage(newPercentage * balanced.length);
    }
  };

  const updateMilestone = (index: number, field: string, value: string | number) => {
    const updated = [...milestones];
    updated[index] = { ...updated[index], [field]: value };
    setMilestones(updated);

    if (field === 'percentage') {
      const total = updated.reduce((sum, m) => sum + (Number(m.percentage) || 0), 0);
      setTotalPercentage(total);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // This will connect to smart contract later
    alert('Job posting will be created and funds deposited to escrow!');
  };

  return (
    <div className="section-container max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-gray-text hover:text-white transition-colors mb-4">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Home
        </Link>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Post a <span className="gradient-text">New Job</span>
        </h1>
        <p className="text-gray-text text-lg">
          Deposit funds to escrow and find verified talent. Your payment is guaranteed until you approve the work.
        </p>
      </div>

      {/* Info Banner */}
      <div className="glass-card p-4 mb-8 border-primary/30">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-sm">
            <p className="text-white font-medium mb-1">How escrow works:</p>
            <p className="text-gray-text">
              Your IDRX will be locked in a smart contract. Funds are only released when you approve each milestone.
              This protects both you and the freelancer.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Job Details */}
        <div className="glass-card p-6">
          <h2 className="text-2xl font-bold mb-6">Job Details</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Job Title *
              </label>
              <input
                type="text"
                className="input-field"
                placeholder="e.g., Build DeFi Dashboard with Charts"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-2">
                Description *
              </label>
              <textarea
                className="input-field min-h-[120px]"
                placeholder="Describe the project requirements, deliverables, and any specific technologies needed..."
                required
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Total Budget *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    className="input-field pr-16"
                    placeholder="5000"
                    min="0"
                    step="100"
                    required
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-text font-medium">
                    IDRX
                  </div>
                </div>
                <p className="text-xs text-gray-text mt-1">Indonesian Rupiah stablecoin on Base</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  Required Skills *
                </label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="React, TypeScript, Web3"
                  required
                />
                <p className="text-xs text-gray-text mt-1">Separate skills with commas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Milestones */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold">Milestones</h2>
              <p className="text-sm text-gray-text mt-1">Break down the project into payment milestones</p>
            </div>
            <button
              type="button"
              onClick={addMilestone}
              disabled={milestones.length >= 5}
              className="btn-secondary text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Milestone
            </button>
          </div>

          <div className="space-y-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-dark-lighter rounded-2xl">
                <div className="flex-1 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-text mb-1">
                      Milestone {index + 1} Name
                    </label>
                    <input
                      type="text"
                      className="input-field !py-2"
                      placeholder={`e.g., ${index === 0 ? 'Initial Design' : index === 1 ? 'Development' : 'Testing & Deploy'}`}
                      value={milestone.name}
                      onChange={(e) => updateMilestone(index, 'name', e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-text mb-1">
                      Percentage of Total Budget
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        className="input-field !py-2 flex-1"
                        min="1"
                        max="100"
                        value={milestone.percentage}
                        onChange={(e) => updateMilestone(index, 'percentage', Number(e.target.value))}
                        required
                      />
                      <span className="text-gray-text">%</span>
                    </div>
                  </div>
                </div>
                {milestones.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeMilestone(index)}
                    className="p-2 text-gray-text hover:text-error transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Total Percentage Indicator */}
          <div className="mt-4 p-4 bg-dark-lighter rounded-2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Total Percentage:</span>
              <span className={`text-lg font-bold ${totalPercentage === 100 ? 'text-success' : 'text-error'}`}>
                {totalPercentage}%
              </span>
            </div>
            <div className="progress-bar">
              <div
                className={`progress-fill ${totalPercentage === 100 ? 'bg-gradient-to-r from-success to-success' : 'bg-gradient-to-r from-error to-error'}`}
                style={{ width: `${Math.min(totalPercentage, 100)}%` }}
              />
            </div>
            {totalPercentage !== 100 && (
              <p className="text-xs text-error mt-2">
                Total must equal 100% to proceed
              </p>
            )}
          </div>
        </div>

        {/* Escrow Deposit Info */}
        <div className="glass-card p-6 border-primary/30">
          <h2 className="text-xl font-bold mb-4">Escrow Deposit</h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-text">Job Budget:</span>
              <span className="text-white font-medium">5,000 IDRX</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-text">Platform Fee:</span>
              <span className="text-white font-medium">0 IDRX (0%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-text">Estimated Gas:</span>
              <span className="text-white font-medium">~0.01 IDRX</span>
            </div>
            <div className="border-t border-white/10 pt-3 flex justify-between">
              <span className="text-white font-bold">Total to Deposit:</span>
              <span className="text-primary font-bold text-lg">5,000.01 IDRX</span>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex gap-4">
          <Link href="/" className="btn-secondary flex-1 text-center">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={totalPercentage !== 100}
            className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            Deposit & Post Job
            <svg className="inline-block w-5 h-5 ml-2 arrow-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
