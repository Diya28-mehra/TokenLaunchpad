# 🚀 TokenLaunch — Solana Token Launchpad

A full-featured Solana token launchpad built with Next.js, allowing anyone to create, manage, and launch their own SPL tokens in seconds — no coding required.

🌐 **Live Demo:** [https://token-launchpad-amber.vercel.app/](https://token-launchpad-amber.vercel.app/)

---

## ✨ Features

### 🪙 Token Creation
- Create Solana SPL tokens using the **Token-2022 program**
- Set token name, symbol, supply, and decimals
- Add description, website, and social links
- Upload a token image directly (via Cloudinary)
- Full on-chain metadata stored with the token

### 🤖 AI Token Generator
- Describe your token idea in one line (e.g. *"a meme coin for cat lovers"*)
- AI (powered by Groq + LLaMA) auto-generates:
  - Token name
  - Symbol
  - Description

### 🔒 Revoke Authorities
- **Revoke Mint Authority** — permanently prevent any new tokens from being minted
- **Revoke Freeze Authority** — permanently prevent token accounts from being frozen
- Builds trust with holders (same as pump.fun standard)

### 👛 Your Tokens Page
- View all tokens created by your connected wallet
- See balance, metadata, image, description, website, social links
- Revoke authorities directly from each token card
- Dynamic Solscan links (switches between devnet/mainnet automatically)

### 🌐 Multi-Network Support
- Switch between **Mainnet**, **Devnet**, and **Testnet** from the navbar
- Custom RPC endpoints supported for better reliability

---

## 🛠 Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 14 (App Router) | Frontend framework |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Solana Web3.js | Blockchain interaction |
| SPL Token (Token-2022) | Token program |
| Phantom Wallet | Wallet adapter |
| Groq API (LLaMA) | AI token generation |
| Cloudinary | Image upload & hosting |
| Helius RPC | Reliable Solana RPC |
| Vercel | Deployment |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A Phantom wallet
- SOL for gas fees (mainnet) or use devnet for free testing

### Installation

```bash
git clone https://github.com/yourusername/token-launchpad.git
cd token-launchpad
npm install
```

### Environment Variables

Create a `.env.local` file in the root of the project:

```env
# RPC Endpoints
NEXT_PUBLIC_MAINNET_RPC=https://mainnet.helius-rpc.com/?api-key=YOUR_KEY
NEXT_PUBLIC_DEVNET_RPC=https://devnet.helius-rpc.com/?api-key=YOUR_KEY

# Cloudinary (image upload)
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_unsigned_preset

# Groq (AI generation)
NEXT_PUBLIC_GROQ_API_KEY=your_groq_api_key
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📖 How to Create a Token

1. **Connect your wallet** (Phantom) using the button in the top right
2. **Select network** — use Devnet for testing, Mainnet for real tokens
3. **(Optional) Use AI Generator** — type your idea and let AI fill the form
4. **Fill in token details** — name, symbol, supply, decimals
5. **(Optional) Upload an image** for your token
6. **Click Create Token** — approve 3 transactions in your wallet:
   - Transaction 1: Create mint account + metadata
   - Transaction 2: Create associated token account
   - Transaction 3: Mint tokens to your wallet
7. **Revoke authorities** (recommended) — revoke mint and freeze authority for trust

> ⚠️ Token creation on mainnet costs approximately **0.05 SOL** in rent and fees.

---

## 📁 Project Structure

```
src/
├── app/
│   ├── create-token/        # Token creation page
│   └── your-token/          # Your tokens page
├── components/
│   └── token/
│       ├── TokenForm.tsx         # Main form wrapper
│       ├── TokenFormFields.tsx   # Form fields + image upload
│       ├── TokenGenerator.tsx    # AI generator component
│       └── TokenSuccess.tsx      # Success screen
├── context/
│   └── NetworkContext.tsx    # Network switching context
├── hooks/
│   ├── useCreateToken.ts     # Token creation logic
│   ├── useRevokeAutority.ts  # Revoke authority logic
│   └── useUserToken.ts       # Fetch user tokens
├── utils/
│   ├── generateToken.ts      # AI token generation (Groq)
│   └── uploadImage.ts        # Cloudinary image upload
└── types/
    └── token.ts              # TypeScript interfaces
```

---

## 🔑 API Keys Needed

| Service | Purpose | Free Tier | Link |
|---|---|---|---|
| Helius | Solana RPC | 100k credits/day | [helius.dev](https://helius.dev) |
| Cloudinary | Image hosting | 25GB/month | [cloudinary.com](https://cloudinary.com) |
| Groq | AI generation | Generous free tier | [console.groq.com](https://console.groq.com) |

---

## 🚢 Deployment

This project is deployed on Vercel. To deploy your own:

```bash
npm install -g vercel
vercel
```

Or connect your GitHub repo to [vercel.com](https://vercel.com) and add your environment variables in the project settings.

---

## 📄 License
MIT
---
Built with ❤️ By Diya on Solana
