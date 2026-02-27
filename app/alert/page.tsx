'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { RiskBadge, SeverityBadge, AiChip } from '@/components/ui'

function ScoreBar({ score, level }: { score: number; level: 'Low' | 'Medium' | 'High' }) {
  const [w, setW] = useState(0)
  useEffect(() => { const t = setTimeout(() => setW(score), 150); return () => clearTimeout(t) }, [score])
  const color = level === 'High' ? '#cc2200' : level === 'Medium' ? '#ff6b00' : '#22c55e'
  return (
    <div className="bg-white px-5 pb-4 pt-3">
      <div className="relative h-[6px] bg-[#f0f0f0] rounded-full overflow-visible mb-2">
        <div className="absolute h-full rounded-full" style={{ width: `${w}%`, background: 'linear-gradient(90deg,#c8f542 0%,#ffcc00 50%,#cc2200 100%)', transition: 'width 1.2s cubic-bezier(0.22,1,0.36,1)' }}>
          <div className="absolute -right-[1px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-white" style={{ background: color, boxShadow: `0 0 0 1.5px ${color}` }} />
        </div>
      </div>
      <div className="flex justify-between">
        {(['Low','Medium','High'] as const).map(l => (
          <span key={l} className={`text-[9px] font-black tracking-[0.1em] uppercase ${level===l?'text-[#cc2200]':'text-[#ccc]'}`}>{l}</span>
        ))}
      </div>
    </div>
  )
}

export default function AlertPage() {
  const { alert, form } = useStore()
  const router = useRouter()

  if (!alert) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-6 mb-nav">
        <p className="text-[32px]">⚡</p>
        <p className="text-[15px] font-bold text-black text-center">No alert generated yet</p>
        <p className="text-[13px] text-[#999] text-center">Plan your ride first and generate an AI safety alert.</p>
        <button onClick={() => router.push('/plan')} className="mt-2 px-6 py-4 bg-black text-white text-[12px] font-black tracking-[0.12em] uppercase rounded-sm">
          Go to Plan →
        </button>
      </div>
    )
  }

  const bgColor = alert.riskLevel === 'High' ? '#cc2200' : alert.riskLevel === 'Medium' ? '#ff6b00' : '#1a8a3e'

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f2ee]">
      {/* Header */}
      <div className="bg-black px-6 pt-10 pb-5 flex items-end justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#888] mb-1">AI Safety Alert</p>
          <h2 className="text-[26px] font-black text-white leading-none tracking-[-0.02em]">
            {form.routeName || `${form.distance} km Route`}
          </h2>
        </div>
        <RiskBadge level={alert.riskLevel} />
      </div>

      <div className="flex-1 overflow-y-auto mb-nav px-6 py-5 flex flex-col gap-5">

        {/* Score */}
        <div className="border-[1.5px] border-black rounded-sm overflow-hidden fade-up">
          <div className="relative overflow-hidden px-5 pt-5 pb-4" style={{ background: bgColor }}>
            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full opacity-10 bg-black" />
            <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-white/60 mb-1">Overall Risk Level</p>
            <div className="flex items-end justify-between">
              <p className="text-[36px] font-black text-white leading-none tracking-[-0.03em]">{alert.riskLevel}</p>
              <p className="text-[13px] font-bold text-white/75 tracking-[0.04em] pb-1">Score: {alert.riskScore} / 100</p>
            </div>
          </div>
          <ScoreBar score={alert.riskScore} level={alert.riskLevel} />
        </div>

        {/* AI summary */}
        <div className="border-[1.5px] border-black rounded-sm overflow-hidden fade-up-1">
          <div className="bg-black px-4 py-2.5 flex items-center gap-2">
            <AiChip />
            <span className="text-[10px] font-semibold text-[#888] tracking-[0.08em] uppercase">Plain Language Summary</span>
          </div>
          <div className="bg-[#fafafa] px-4 py-4">
            <p className="text-[15px] font-bold text-black leading-tight mb-2">{alert.headline}</p>
            <p className="text-[14px] text-[#333] leading-[1.7]">{alert.summary}</p>
          </div>
        </div>

        {/* Factors */}
        <div className="fade-up-2">
          <p className="text-[11px] font-black tracking-[0.12em] uppercase text-black mb-3">What&apos;s Driving the Risk</p>
          <div className="border-[1.5px] border-black rounded-sm overflow-hidden">
            {alert.factors.map((f, i) => (
              <div key={i} className={`flex ${i < alert.factors.length-1 ? 'border-b border-[#f0f0f0]' : ''}`}>
                <div className="w-12 bg-[#fafafa] border-r border-[#f0f0f0] flex items-center justify-center text-xl flex-shrink-0 py-4">{f.emoji}</div>
                <div className="flex-1 px-4 py-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[11px] font-black tracking-[0.08em] uppercase text-black">{f.name}</span>
                    <SeverityBadge severity={f.severity} />
                  </div>
                  <p className="text-[13px] text-[#444] leading-[1.5]">{f.explanation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Combined risk */}
        <div className="border-[1.5px] rounded-sm px-4 py-4 flex gap-3 fade-up-3"
          style={{ borderColor: bgColor, background: alert.riskLevel==='High'?'#fff5f3':alert.riskLevel==='Medium'?'#fff8f4':'#f0fff4' }}>
          <span className="text-xl flex-shrink-0 mt-0.5">🔗</span>
          <p className="text-[13px] text-[#1a1a1a] leading-[1.6]"><strong className="font-bold text-black">Why it adds up: </strong>{alert.combinedRisk}</p>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-3 fade-up-4">
          <button onClick={() => router.push('/contact')}
            className="w-full py-[17px] px-6 bg-black text-white text-[12px] font-black tracking-[0.12em] uppercase rounded-sm flex items-center justify-between shimmer-btn">
            <span>View Recommendations →</span>
          </button>
          <button onClick={() => router.push('/plan')}
            className="w-full py-3.5 px-6 border-[1.5px] border-[#e0e0e0] rounded-sm text-[12px] font-semibold tracking-[0.1em] uppercase text-[#999] bg-white">
            ← Adjust Route
          </button>
        </div>
      </div>
    </div>
  )
}
