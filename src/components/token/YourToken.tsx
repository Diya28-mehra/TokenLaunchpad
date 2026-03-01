'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { useUserToken } from '@/hooks/useUserToken'
import { useRevokeAuthority } from '@/hooks/useRevokeAutority'
import { useNetwork } from '@/context/NetworkContext'
export const YourToken = () => {
  const { publicKey } = useWallet()
  const { tokens, loading, error, fetchTokens } = useUserToken()
  const { revokeAuthority, loadingMint, loadingFreeze, error: revokeError } = useRevokeAuthority()
  const { network } = useNetwork()

  const solscanCluster = network === 'mainnet-beta' ? '' : `?cluster=${network}`
  
  if (!publicKey) {
    return (
      <div className="min-h-screen flex items-center justify-center"
        style={{ background: 'linear-gradient(135deg, #000005 0%, #00001a 50%, #000d2e 100%)' }}>
        <div className="text-center">
          <h2 className="text-white text-2xl font-bold mb-2">Connect Your Wallet</h2>
          <p className="text-slate-400">To see your tokens, Connect your wallet</p>
        </div>
      </div>
    )
  }

  const handleRevoke = (mintAddress: string, type: 'mint' | 'freeze') => {
    const msg = type === 'mint'
      ? 'Are you sure? This will permanently prevent minting more tokens. This cannot be undone.'
      : 'Are you sure? This will permanently remove the ability to freeze accounts. This cannot be undone.'

    if (window.confirm(msg)) {
      revokeAuthority(mintAddress, type)
    }
  }

  return (
    <div className="min-h-screen px-8 py-10"
      style={{ background: 'linear-gradient(135deg, #000005 0%, #00001a 50%, #000d2e 100%)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white">Your Tokens</h1>
          <p className="text-slate-400 text-sm mt-1">
            {tokens.length} token{tokens.length !== 1 ? 's' : ''} found
          </p>
        </div>
        <button onClick={fetchTokens}
          className="text-white text-sm px-4 py-2 rounded-lg border border-blue-800 hover:brightness-110"
          style={{ background: 'rgba(30,40,80,0.6)' }}>
          Refresh
        </button>
      </div>

      {/* Loading */}
      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="text-blue-400 text-lg">Loading tokens...</div>
        </div>
      )}

      {/* Fetch Error */}
      {error && (
        <div className="text-red-400 bg-red-950 border border-red-800 rounded-lg px-4 py-3 mb-6">
          {error}
        </div>
      )}

      {/* Revoke Error */}
      {revokeError && (
        <div className="text-red-400 bg-red-950 border border-red-800 rounded-lg px-4 py-3 mb-6">
          {revokeError}
        </div>
      )}

      {/* No tokens */}
      {!loading && tokens.length === 0 && !error && (
        <div className="text-center py-20">
          <p className="text-slate-400 text-lg">No Tokens Found</p>
          <p className="text-slate-600 text-sm mt-2">
            Create a token using the "Create Token" tab and it will appear here.
          </p>
        </div>
      )}

      {/* Token Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tokens.map((token, i) => (
          <div key={i}
            className="border border-blue-900 rounded-2xl p-5 hover:border-blue-600 transition-colors"
            style={{ background: 'rgba(10, 15, 46, 0.8)' }}>

            {/* Top row — image + name */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0"
                style={{ background: 'rgba(30,60,120,0.5)' }}>
                {token.uri ? (
                  <img src={token.uri} alt={token.name || 'token'}
                    className="w-full h-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xl">🪙</div>
                )}
              </div>

              <div>
                <p className="text-white font-bold text-base">
                  {token.name || 'Unknown Token'}
                </p>
                <p className="text-blue-400 text-xs font-mono">
                  {token.symbol || '???'}
                </p>
              </div>
            </div>

            {/* Balance */}
            <div className="bg-blue-950 bg-opacity-40 rounded-lg px-4 py-3 mb-3">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Balance</p>
              <p className="text-white font-bold text-xl">
                {token.balance.toLocaleString()}
                <span className="text-slate-400 text-sm ml-2">{token.symbol}</span>
              </p>
            </div>

            {/* Description */}
            {token.description && token.description.trim() !== '' && (
              <p className="text-slate-400 text-xs mb-3 leading-relaxed">
                {token.description}
              </p>
            )}

            {/* Website + Social */}
            <div className="flex gap-3 mb-3">
              {token.website && token.website.trim() !== '' && (
                <a href={token.website} target="_blank"
                  className="text-blue-400 text-xs hover:text-blue-300 underline underline-offset-2">
                  Website
                </a>
              )}
              {token.social && token.social.trim() !== '' && (
                <a href={token.social} target="_blank"
                  className="text-blue-400 text-xs hover:text-blue-300 underline underline-offset-2">
                  Social
                </a>
              )}
            </div>

            {/* Mint address */}
            <div className="mb-3">
              <p className="text-slate-600 text-xs uppercase tracking-wider mb-1">Mint</p>
              <p className="text-slate-400 text-xs font-mono">
                {token.mint.slice(0, 16)}...{token.mint.slice(-8)}
              </p>
            </div>

            {/* Revoke Authorities */}
            <div className="border border-zinc-700 rounded-xl p-3 mb-3">
              <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Revoke Authorities</p>
              <div className="flex gap-2">

                {/* Revoke Mint */}
                <button
                  onClick={() => handleRevoke(token.mint, 'mint')}
                  disabled={loadingMint}
                  className="flex-1 text-xs px-3 py-2 rounded-lg border border-red-900 text-red-400 hover:bg-red-950 hover:text-red-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  {loadingMint ? 'Revoking...' : 'Mint'}
                </button>

                {/* Revoke Freeze */}
                <button
                  onClick={() => handleRevoke(token.mint, 'freeze')}
                  disabled={loadingFreeze}
                  className="flex-1 text-xs px-3 py-2 rounded-lg border border-red-900 text-red-400 hover:bg-red-950 hover:text-red-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  {loadingFreeze ? 'Revoking...' : 'Freeze'}
                </button>

              </div>
            </div>

            {/* Solscan link */}
            <a href={`https://solscan.io/token/${token.mint}${solscanCluster}`}
              target="_blank"
              className="block text-center text-blue-400 text-xs hover:text-blue-300 border border-blue-900 rounded-lg py-2 hover:border-blue-600 transition-colors">
              View on Solscan →
            </a>

          </div>
        ))}
      </div>

    </div>
  )
}