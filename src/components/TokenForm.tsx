'use client'

import { useState } from 'react'
import { useWallet, useConnection } from '@solana/wallet-adapter-react'
import { createMint, getOrCreateAssociatedTokenAccount, mintTo } from '@solana/spl-token'
import { Keypair } from '@solana/web3.js'

export const TokenForm = () => {

  // Step 1 — Form ka state
  const [formData, setFormData] = useState({
    name: '',
    symbol: '',
    supply: '',
    decimals: '9',
    imageUrl: '',
    description: '',
    website: '',
    social: '',
  })

  // Step 2 — Loading aur status
  const [loading, setLoading] = useState(false)
  const [txSignature, setTxSignature] = useState('')
  const [error, setError] = useState('')

  // Step 3 — Wallet aur connection lao
  const { publicKey, sendTransaction } = useWallet()
  const { connection } = useConnection()

  // Step 4 — Input change handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  // Step 5 — Token create function
  const handleCreateToken = async () => {
    // Wallet connected hai check karo
    if (!publicKey) {
      setError('Please connect your wallet first!')
      return
    }

    try {
      setLoading(true)
      setError('')

      // Naya mint keypair banao (token ka address)
      const mintKeypair = Keypair.generate()

      // Token mint create karo Solana pe
      const mint = await createMint(
        connection,
        // @ts-ignore
        { publicKey, sendTransaction },  // wallet as signer
        publicKey,     // mint authority
        publicKey,     // freeze authority
        Number(formData.decimals)
      )

      // User ka token account banao
      const tokenAccount = await getOrCreateAssociatedTokenAccount(
        connection,
        // @ts-ignore
        { publicKey, sendTransaction },
        mint,
        publicKey
      )

      // Tokens mint karo user ke account mein
      const tx = await mintTo(
        connection,
        // @ts-ignore
        { publicKey, sendTransaction },
        mint,
        tokenAccount.address,
        publicKey,
        Number(formData.supply) * Math.pow(10, Number(formData.decimals))
      )

      setTxSignature(tx)

    } catch (err: any) {
      setError(err.message || 'Something went wrong!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4"
      style={{ background: 'linear-gradient(135deg, #000005 0%, #00002e 50%, #00003c 100%)' }}>

      <div className="border border-blue-900 rounded-2xl p-8 w-full max-w-lg shadow-xl"
        style={{ background: 'rgba(10, 15, 46, 0.8)' }}>

        <h1 className="text-2xl font-bold text-white mb-1">Create Your Token</h1>
        <p className="text-slate-400 text-sm mb-6">Launch your Solana token in seconds</p>

        <div className="flex flex-col gap-4">

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Token Name *</label>
            <input name="name" value={formData.name} onChange={handleChange}
              type="text" placeholder="e.g. SPX Coin"
              className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
              style={{ background: 'rgba(255,255,255,0.05)' }} />
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Token Symbol *</label>
            <input name="symbol" value={formData.symbol} onChange={handleChange}
              type="text" placeholder="e.g. SPACEX"
              className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
              style={{ background: 'rgba(255,255,255,0.05)' }} />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-slate-400 text-xs mb-1 block">Initial Supply *</label>
              <input name="supply" value={formData.supply} onChange={handleChange}
                type="number" placeholder="e.g. 1000000"
                className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                style={{ background: 'rgba(255,255,255,0.05)' }} />
            </div>
            <div className="w-28">
              <label className="text-slate-400 text-xs mb-1 block">Decimals *</label>
              <input name="decimals" value={formData.decimals} onChange={handleChange}
                type="number"
                className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                style={{ background: 'rgba(255,255,255,0.05)' }} />
            </div>
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Image URL <span className="text-slate-600">(optional)</span></label>
            <input name="imageUrl" value={formData.imageUrl} onChange={handleChange}
              type="text" placeholder="https://..."
              className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
              style={{ background: 'rgba(255,255,255,0.05)' }} />
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Description <span className="text-slate-600">(optional)</span></label>
            <input name="description" value={formData.description} onChange={handleChange}
              type="text" placeholder="What is your token about?"
              className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
              style={{ background: 'rgba(255,255,255,0.05)' }} />
          </div>

          <div className="flex gap-3">
            <div className="flex-1">
              <label className="text-slate-400 text-xs mb-1 block">Website <span className="text-slate-600">(optional)</span></label>
              <input name="website" value={formData.website} onChange={handleChange}
                type="text" placeholder="https://..."
                className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                style={{ background: 'rgba(255,255,255,0.05)' }} />
            </div>
            <div className="flex-1">
              <label className="text-slate-400 text-xs mb-1 block">Social <span className="text-slate-600">(optional)</span></label>
              <input name="social" value={formData.social} onChange={handleChange}
                type="text" placeholder="Twitter/Telegram"
                className="w-full text-white border border-blue-900 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 placeholder:text-slate-600"
                style={{ background: 'rgba(255,255,255,0.05)' }} />
            </div>
          </div>

        </div>

        {/* Error message */}
        {error && (
          <div className="mt-4 text-red-400 text-sm bg-red-950 border border-red-800 rounded-lg px-4 py-2">
            {error}
          </div>
        )}

        {/* Success message */}
        {txSignature && (
          <div className="mt-4 text-green-400 text-sm bg-green-950 border border-green-800 rounded-lg px-4 py-3">
            Token created! 
            <a href={`https://solscan.io/tx/${txSignature}?cluster=devnet`}
              target="_blank" className="underline ml-2 text-green-300">
              View on Solscan →
            </a>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleCreateToken}
          disabled={loading || !formData.name || !formData.symbol || !formData.supply}
          className="mt-6 w-full text-white font-semibold py-3 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:brightness-110"
          style={{ background: 'linear-gradient(90deg, #1d4ed8, #2563eb)' }}>
          {loading ? ' Creating Token...' : !publicKey ? 'Connect Wallet First' : ' Create Token'}
        </button>

      </div>
    </div>
  )
}
