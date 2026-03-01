'use client'

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base'
import { useNetwork } from '@/context/NetworkContext'
import Link from 'next/link'

export default function Navbar() {
  const { network, setNetwork } = useNetwork()

  return (
    <nav className="flex items-center justify-between px-10 py-5 fixed top-0 left-0 right-0 z-50"
      style={{ background: 'linear-gradient(135deg, #000005 0%, #01014d 100%)' }}>

      <div className="text-xl font-bold text-white">TokenLaunch</div>

      <div className="flex items-center gap-8 text-zinc-300 text-lg">
        <Link href="/" className="hover:text-white transition-colors">Home</Link>
        <Link href="/create-token" className="hover:text-white transition-colors">Create Token</Link>
        <Link href="/your-token" className="hover:text-white transition-colors">Your Tokens</Link>
      </div>

      <div className="flex items-center gap-4">
        {/* Network Switcher */}
        <select
          value={network}
          onChange={(e) => setNetwork(e.target.value as WalletAdapterNetwork)}
          className="bg-zinc-800 text-white text-sm px-3 py-2 rounded-lg border border-zinc-600 cursor-pointer"
        >
          <option value={WalletAdapterNetwork.Devnet}>Devnet</option>
          <option value={WalletAdapterNetwork.Testnet}>Testnet</option>
          <option value={WalletAdapterNetwork.Mainnet}>Mainnet</option>
        </select>

        <WalletMultiButton />
      </div>
    </nav>
  )
}
