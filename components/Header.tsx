'use client';

import Link from 'next/link';
import {
  ConnectWallet,
  Wallet,
  WalletDropdown,
  WalletDropdownLink,
  WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
  Address,
  Avatar,
  Name,
  Identity,
  EthBalance,
} from '@coinbase/onchainkit/identity';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-custom bg-dark/80 border-b border-white/10">
      <div className="section-container !py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-lg shadow-primary/20">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-2xl font-bold gradient-text">NovaLance</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/dashboard" className="text-gray-text hover:text-white transition-colors">
              Dashboard
            </Link>
            <Link href="/jobs" className="text-gray-text hover:text-white transition-colors">
              Browse Jobs
            </Link>
            <Link href="/post-job" className="text-gray-text hover:text-white transition-colors">
              Post Job
            </Link>
            <Link href="/profile" className="text-gray-text hover:text-white transition-colors">
              Profile
            </Link>
          </nav>
          {/* Wallet Connection */}
          <div className="flex items-center gap-4">
            <Wallet>
              <ConnectWallet className="btn-primary">
                <Avatar className="h-6 w-6" />
                <Name />
              </ConnectWallet>
              <WalletDropdown>
                <Identity className="px-4 pt-3 pb-2">
                  <Avatar />
                  <Name />
                  <Address />
                  <EthBalance />
                </Identity>
                <WalletDropdownLink icon="wallet" href="/profile">
                  Profile
                </WalletDropdownLink>
                <WalletDropdownDisconnect />
              </WalletDropdown>
            </Wallet>
          </div>
        </div>
      </div>
    </header>
  );
}
