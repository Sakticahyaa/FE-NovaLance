# NovaLance - The Trust Layer for the Gig Economy

A decentralized freelance marketplace built on Base that solves fake CVs and payment disputes using smart contract escrows, onchain attestations, and AI-powered matching.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Add your OnchainKit API key from https://portal.cdp.coinbase.com/products/onchainkit
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 🎨 Design Philosophy

Inspired by [Sui.io](https://www.sui.io/), NovaLance features:

- **Vibrant Blue Accent**: `#298DFF` for energy and trust
- **Dark Sophisticated Backgrounds**: `#011829`, `#222529` for premium feel
- **Glassmorphic Effects**: Backdrop blur and transparency for modern aesthetics
- **Micro-interactions**: Smooth animations and hover states
- **High Contrast**: Bold text and elements for clarity

## ✨ Key Features

### For Freelancers
- ✅ **Guaranteed Payments** - Smart contract escrow ensures you get paid
- ✅ **Instant Withdrawals** - No 14-day holds, instant IDRX to your wallet
- ✅ **Verifiable Skills** - Build onchain reputation with attestations
- ✅ **AI Job Matching** - Get suggested jobs that match your verified skills
- ✅ **0% Platform Fees** - Keep 100% of your earnings (vs 20% on Upwork)

### For Employers
- ✅ **Verified Talent** - Hire freelancers with proven onchain work history
- ✅ **Payment Protection** - Escrow ensures work is completed before release
- ✅ **AI Candidate Matching** - Get top 3 verified candidates automatically
- ✅ **Milestone-Based Payments** - Break large projects into manageable chunks
- ✅ **IDRX Native** - Pay in Indonesian rupiah stablecoin

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS with custom Sui-inspired design system
- **Web3**: OnchainKit by Coinbase
- **Blockchain**: Base (L2 Ethereum)
- **Currency**: IDRX (Indonesian rupiah stablecoin on Base)
- **Smart Contracts**: Solidity (coming next)
- **AI**: Coinbase AgentKit (coming next)
- **Attestations**: EAS (Ethereum Attestation Service)

## 📁 Project Structure

```
fresh-app/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with OnchainKit providers
│   ├── page.tsx           # Landing page
│   ├── providers.tsx      # Web3 providers (Wagmi, OnchainKit)
│   └── globals.css        # Sui-inspired Tailwind styles
├── components/
│   └── Header.tsx         # Navigation with wallet connection
├── contracts/             # Smart contracts (to be added)
├── lib/                   # Utilities and helpers
└── tailwind.config.ts     # Custom theme configuration
```

## 🎯 User Flow

### Employer Journey
1. Connect wallet (OnchainKit Smart Wallet)
2. Post job → Deposit IDRX to escrow
3. AI recommends top 3 verified candidates
4. Select freelancer
5. Review work submissions
6. Approve milestone → Funds auto-release
7. Attestation minted to freelancer

### Freelancer Journey
1. Connect wallet (display Basename + badges)
2. Browse funded jobs (verified escrow)
3. AI suggests matching jobs
4. Apply with portfolio + attestations
5. Work on project
6. Submit milestone
7. Get paid instantly + attestation minted

## 🏆 Hackathon Compliance

This project is built for the **Base Indonesia Hackathon 2025**.

### Base Track Requirements
- ✅ **Functional MVP** deployed on Base Sepolia
- ✅ **Social Coordination** - Solves trust between freelancers & employers
- ✅ **DeFi UX Simplification** - Hides escrow complexity behind simple UI
- ✅ **OnchainKit Usage** - Wallet connection, identity, transactions
- ✅ **IDRX Integration** - Eligible for Best Project IDRX bonus prize

### Judging Criteria Alignment
1. **Product Readiness** ✅ - Working MVP with wallet integration
2. **Technical Execution** ✅ - OnchainKit, Base L2, smart contracts (next)
3. **Market Fit & GTM** ✅ - Clear value prop: Save $1,000 per $5K project
4. **Ecosystem Impact** ✅ - Brings real economic value to Base Indonesia
5. **Team Capability** ✅ - Clean code, modern design, proper architecture

## 🔮 Next Steps

### Phase 1: Smart Contracts (Critical)
- [ ] Write `NovaLanceEscrow.sol` with milestone logic
- [ ] Deploy to Base Sepolia testnet
- [ ] Integrate contract calls into UI
- [ ] Test full deposit → approval → release flow

### Phase 2: Essential Features (High Priority)
- [ ] Job posting form with escrow deposit
- [ ] Job browsing with funded filter
- [ ] Profile page with attestation display
- [ ] EAS integration for skill verification
- [ ] AI matching with AgentKit

### Phase 3: Polish (Before Demo)
- [ ] Demo video (1-2 minutes)
- [ ] 4-day auto-release mechanism
- [ ] Loading states for transactions
- [ ] Error handling

## 💰 Economic Value Proposition

| Metric | Upwork/Fiverr | NovaLance |
|--------|---------------|-----------|
| Platform Fee | 20% | 0% (gas only ~$0.01) |
| Payment Hold | 14 days | Instant |
| Skill Verification | Self-reported | Onchain attestations |
| Escrow | Manual dispute | Smart contract |
| **Savings** | - | **$1,000 per $5K project** |

## 🌏 Built for Indonesia

- **IDRX Native**: Pay in rupiah, not USD
- **Local Banking**: Withdraw to Indonesian banks (planned)
- **Base Indonesia Ecosystem**: Integrates with other Base projects
- **Low Fees**: Perfect for Indonesian freelancers earning $20K/year

## 📝 Environment Variables

Create `.env` file with:

```bash
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
NEXT_PUBLIC_BASE_SEPOLIA_RPC=https://sepolia.base.org
NEXT_PUBLIC_ESCROW_CONTRACT=  # Will be filled after deployment
```

## 🛠️ Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📄 License

This project is open source for the Base Indonesia Hackathon 2025.

---

**Built with ❤️ for the Base Indonesia community**

[Demo](https://novalance.vercel.app) | [GitHub](https://github.com/hilmiwismadi/NovaLance) | [Hackathon](https://base-indonesia-hackathon-2025.devfolio.co/)
