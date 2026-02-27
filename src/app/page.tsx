'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.4); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-25px) rotate(8deg); }
        }
        @keyframes float2 {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes orbit {
          from { transform: rotate(0deg) translateX(140px) rotate(0deg); }
          to { transform: rotate(360deg) translateX(140px) rotate(-360deg); }
        }
        @keyframes orbit2 {
          from { transform: rotate(120deg) translateX(100px) rotate(-120deg); }
          to { transform: rotate(480deg) translateX(100px) rotate(-480deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 30px #1d4ed8, 0 0 60px #1e3a8a; }
          50% { box-shadow: 0 0 60px #2563eb, 0 0 100px #1d4ed8; }
        }
        @keyframes shooting-star {
          0% { transform: translateX(0) translateY(0); opacity: 1; width: 0px; }
          50% { opacity: 0.8; width: 100px; }
          100% { transform: translateX(400px) translateY(150px); opacity: 0; width: 0px; }
        }
        @keyframes ring-rotate {
          from { transform: translate(-50%, -50%) rotateX(75deg) rotateZ(0deg); }
          to { transform: translate(-50%, -50%) rotateX(75deg) rotateZ(360deg); }
        }
        .star { animation: twinkle var(--duration) ease-in-out infinite; }
        .rocket { animation: float 4s ease-in-out infinite; }
        .float2 { animation: float2 6s ease-in-out infinite; }
        .planet { animation: pulse-glow 3s ease-in-out infinite; }
        .orbiter { animation: orbit 7s linear infinite; }
        .orbiter2 { animation: orbit2 5s linear infinite; }
        .shoot { animation: shooting-star 4s ease-out infinite; }
        .ring { animation: ring-rotate 12s linear infinite; }
      `}</style>

      <div className="relative min-h-screen overflow-hidden flex items-center"
        style={{ background: 'linear-gradient(135deg, #000005 0%, #00001a 50%, #000d2e 100%)' }}>

        {/* Blue glow blobs */}
        <div className="absolute top-[-100px] right-[0%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-35"
          style={{ background: 'radial-gradient(circle, #1d4ed8, transparent 70%)' }} />
        <div className="absolute bottom-[-50px] right-[30%] w-[400px] h-[400px] rounded-full blur-[120px] opacity-20"
          style={{ background: 'radial-gradient(circle, #1e3a8a, transparent 70%)' }} />

        {/* Stars — white and grey only */}
        {[
          { top: '8%',  left: '12%', size: 2, dur: '2.1s', delay: '0s',   color: '#ffffff' },
          { top: '20%', left: '68%', size: 1, dur: '3.5s', delay: '0.5s', color: '#cbd5e1' },
          { top: '55%', left: '82%', size: 2, dur: '2.8s', delay: '1s',   color: '#ffffff' },
          { top: '78%', left: '18%', size: 1, dur: '4s',   delay: '0.2s', color: '#94a3b8' },
          { top: '38%', left: '52%', size: 1, dur: '2.5s', delay: '1.5s', color: '#e2e8f0' },
          { top: '12%', left: '42%', size: 2, dur: '3s',   delay: '0.8s', color: '#ffffff' },
          { top: '65%', left: '58%', size: 1, dur: '2.2s', delay: '0.3s', color: '#cbd5e1' },
          { top: '30%', left: '88%', size: 2, dur: '3.8s', delay: '1.2s', color: '#ffffff' },
          { top: '50%', left: '8%',  size: 1, dur: '2.6s', delay: '0.6s', color: '#94a3b8' },
          { top: '88%', left: '72%', size: 2, dur: '3.2s', delay: '0.9s', color: '#ffffff' },
          { top: '4%',  left: '78%', size: 1, dur: '2.9s', delay: '1.8s', color: '#e2e8f0' },
          { top: '45%', left: '28%', size: 2, dur: '3.6s', delay: '0.4s', color: '#ffffff' },
          { top: '72%', left: '45%', size: 1, dur: '2.3s', delay: '1.1s', color: '#94a3b8' },
          { top: '18%', left: '95%', size: 2, dur: '3.1s', delay: '0.7s', color: '#ffffff' },
          { top: '92%', left: '35%', size: 1, dur: '2.7s', delay: '1.4s', color: '#cbd5e1' },
          { top: '25%', left: '5%',  size: 1, dur: '2.4s', delay: '0.3s', color: '#ffffff' },
          { top: '60%', left: '33%', size: 1, dur: '3.3s', delay: '1.6s', color: '#94a3b8' },
          { top: '85%', left: '90%', size: 2, dur: '2.0s', delay: '0.1s', color: '#ffffff' },
          { top: '42%', left: '75%', size: 1, dur: '3.7s', delay: '2.0s', color: '#e2e8f0' },
          { top: '15%', left: '55%', size: 1, dur: '2.9s', delay: '0.9s', color: '#ffffff' },
          { top: '70%', left: '3%',  size: 2, dur: '3.4s', delay: '1.3s', color: '#cbd5e1' },
          { top: '33%', left: '20%', size: 1, dur: '2.6s', delay: '0.5s', color: '#94a3b8' },
          { top: '95%', left: '55%', size: 1, dur: '3.0s', delay: '1.7s', color: '#ffffff' },
          { top: '7%',  left: '30%', size: 2, dur: '2.3s', delay: '0.2s', color: '#e2e8f0' },
          { top: '52%', left: '97%', size: 1, dur: '3.9s', delay: '1.0s', color: '#ffffff' },
        ].map((s, i) => (
          <div key={i} className="star absolute rounded-full"
            style={{
              top: s.top, left: s.left,
              width: s.size, height: s.size,
              background: s.color,
              '--duration': s.dur,
              animationDelay: s.delay,
            } as React.CSSProperties} />
        ))}

        {/* Shooting stars */}
        <div className="shoot absolute top-[15%] left-[35%] h-[1px] opacity-70"
          style={{ background: 'linear-gradient(90deg, transparent, #93c5fd)', animationDelay: '1s' }} />
        <div className="shoot absolute top-[60%] left-[10%] h-[1px] opacity-50"
          style={{ background: 'linear-gradient(90deg, transparent, #bfdbfe)', animationDelay: '4.5s' }} />

        {/* Main layout — 2 columns */}
        <div className="relative z-10 w-full flex items-center justify-between px-20">

          {/* LEFT — Text Content */}
          <div className="flex-1 max-w-3xl ml-32">
            <p className="text-blue-400 text-xs mb-5 tracking-[0.3em] uppercase opacity-70">
              Powered by Solana Blockchain
            </p>

            <h1 className="text-7xl font-black text-white leading-[1.05] mb-6">
              LAUNCH YOUR <br />
              <span className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(90deg, #60a5fa, #93c5fd, #bfdbfe)' }}>
                TOKEN INTO ORBIT
              </span>
            </h1>

            <p className="text-slate-400 text-xl mb-12 leading-relaxed max-w-lg">
              Create and deploy your own SPL token on Solana in seconds.
              Fast, cheap, and fully on-chain.
            </p>

            <div className="flex items-center gap-6">
              <Link href="/create-token">
                <button className="text-white font-semibold px-10 py-4 rounded-full text-lg transition-all hover:scale-105 hover:brightness-110"
                  style={{ background: 'linear-gradient(90deg, #1d4ed8, #2563eb)', boxShadow: '0 0 30px #1d4ed850' }}>
                   Create Token
                </button>
              </Link>
              <Link href="#" className="text-blue-400 text-sm underline underline-offset-4 hover:text-blue-300 transition-colors">
                Learn more →
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex gap-10 mt-14">
              {[
                { label: 'Tokens Created', value: '10K+' },
                { label: 'Network', value: 'Solana' },
                { label: 'Avg Cost', value: '~0.5 SOL' },
              ].map((stat, i) => (
                <div key={i}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-slate-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Space Animation */}
          <div className="flex-1 flex items-center justify-center relative h-[500px]">

            {/* Planet — bigger */}
            <div className="planet w-64 h-64 rounded-full relative z-10"
              style={{ background: 'radial-gradient(circle at 35% 35%, #1e40af, #0a0f2e)' }}>
              {/* Craters */}
              <div className="w-10 h-10 rounded-full opacity-20 absolute top-10 left-14"
                style={{ background: '#000' }} />
              <div className="w-6 h-6 rounded-full opacity-15 absolute bottom-14 right-12"
                style={{ background: '#000' }} />
              <div className="w-4 h-4 rounded-full opacity-10 absolute top-20 right-16"
                style={{ background: '#000' }} />
              {/* Ring */}
              <div className="ring absolute w-96 h-16 rounded-full border-2 border-blue-400 opacity-25"
                style={{ top: '50%', left: '50%' }} />
            </div>

            {/* Orbiting dot 1 */}
            <div className="orbiter absolute z-20 flex items-center justify-center"
              style={{ width: '100%', height: '100%', top: 0, left: 0 }}>
              <div className="w-5 h-5 rounded-full"
                style={{ background: '#60a5fa', boxShadow: '0 0 15px #60a5fa, 0 0 30px #3b82f6' }} />
            </div>

            {/* Orbiting dot 2 */}
            <div className="orbiter2 absolute z-20 flex items-center justify-center"
              style={{ width: '100%', height: '100%', top: 0, left: 0 }}>
              <div className="w-3 h-3 rounded-full"
                style={{ background: '#93c5fd', boxShadow: '0 0 10px #93c5fd' }} />
            </div>

            {/* Floating bits — no yellow star */}
            <div className="float2 absolute top-[20%] left-[5%] text-2xl opacity-30 select-none" style={{ animationDelay: '1s' }}>✦</div>
            <div className="float2 absolute bottom-[25%] right-[5%] text-xl opacity-25 select-none" style={{ animationDelay: '2s' }}>◎</div>

          </div>

        </div>

      </div>
    </>
  )
}
