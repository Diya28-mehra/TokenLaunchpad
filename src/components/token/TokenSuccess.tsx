'use client'

import { TokenFormData } from '@/types/token'
import Link from 'next/dist/client/link'

interface Props {
  formData: TokenFormData
  mintAddress: string
  onReset: () => void
}

export const TokenSuccess = ({ formData, mintAddress, onReset }: Props) => {
  return (
    <>
      <style>{`
        @keyframes rise {
          0% { transform: translateY(60px); opacity: 0; }
          100% { transform: translateY(0px); opacity: 1; }
        }
        @keyframes pop {
          0% { transform: scale(0); opacity: 0; }
          70% { transform: scale(1.2); }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes glow-pulse {
          0%, 100% { box-shadow: 0 0 20px #22c55e40; }
          50% { box-shadow: 0 0 40px #22c55e80; }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; } 50% { opacity: 1; }
        }
        .rise { animation: rise 0.6s ease-out forwards; }
        .pop { animation: pop 0.5s ease-out forwards; }
        .float-anim { animation: float 3s ease-in-out infinite; }
        .glow { animation: glow-pulse 2s ease-in-out infinite; }
        .star { animation: twinkle var(--dur) ease-in-out infinite; }
      `}</style>

      <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #000005 0%, #00001a 50%, #000d2e 100%)' }}>

        {/* Stars */}
        {[
          { top: '8%', left: '10%', dur: '2.1s', delay: '0s' },
          { top: '20%', left: '70%', dur: '3.2s', delay: '0.5s' },
          { top: '60%', left: '85%', dur: '2.8s', delay: '1s' },
          { top: '80%', left: '15%', dur: '3.5s', delay: '0.3s' },
          { top: '40%', left: '50%', dur: '2.4s', delay: '1.2s' },
        ].map((s, i) => (
          <div key={i} className="star absolute rounded-full bg-white w-1 h-1"
            style={{ top: s.top, left: s.left, '--dur': s.dur, animationDelay: s.delay } as React.CSSProperties} />
        ))}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[150px] opacity-10"
          style={{ background: 'radial-gradient(circle, #22c55e, transparent 70%)' }} />

        <div className="rise relative z-10 flex flex-col items-center text-center max-w-md w-full">

          <div className="pop float-anim glow w-24 h-24 rounded-full border-2 border-green-500 flex items-center justify-center mb-6"
            style={{ background: 'rgba(34,197,94,0.1)' }}>
            <svg className="w-12 h-12 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-black text-white mb-2">Token Created! </h1>
          <p className="text-slate-400 mb-8">Your Solana token is live on devnet</p>

          <div className="w-full rounded-2xl border border-green-900 p-5 mb-4 text-left"
            style={{ background: 'rgba(10,40,20,0.6)' }}>
            {[
              { label: 'Token Name', value: formData.name },
              { label: 'Symbol', value: formData.symbol },
              { label: 'Supply', value: Number(formData.supply).toLocaleString() },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center mb-3">
                <span className="text-slate-400 text-xs uppercase tracking-wider">{item.label}</span>
                <span className="text-white font-semibold">{item.value}</span>
              </div>
            ))}
            <div className="pt-3 border-t border-green-900">
              <span className="text-slate-400 text-xs uppercase tracking-wider block mb-1">Mint Address</span>
              <span className="text-green-400 text-xs break-all font-mono">{mintAddress}</span>
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <a href={`https://solscan.io/token/${mintAddress}?cluster=devnet`}
              target="_blank"
              className="flex-1 text-center text-white font-semibold py-3 rounded-lg hover:brightness-110"
              style={{ background: 'linear-gradient(90deg, #16a34a, #22c55e)' }}>
              View on Solscan →
            </a>
            <Link href="/create-token">
              <button onClick={onReset}
                className="flex-1 text-white font-semibold py-3 rounded-lg border border-blue-800 hover:brightness-110"
                style={{ background: 'rgba(30,40,80,0.6)' }}>
                Create Another
              </button>
            </Link>
          </div>

        </div>
      </div>
    </>
  )
}