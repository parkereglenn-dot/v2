'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { AiChip } from '@/components/ui'

export default function ContactPage() {
  const { alert, form } = useStore()
  const router = useRouter()
  const [sent, setSent] = useState(false)
  const [started, setStarted] = useState(false)

  if (!alert) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 px-6 mb-nav">
        <p className="text-[32px]">👤</p>
        <p className="text-[15px] font-bold text-black text-center">No alert to show</p>
        <button onClick={() => router.push('/plan')} className="px-6 py-4 bg-black text-white text-[12px] font-black tracking-[0.12em] uppercase rounded-sm">Go to Plan →</button>
      </div>
    )
  }

  const riskColor = alert.riskLevel === 'High' ? '#cc2200' : alert.riskLevel === 'Medium' ? '#ff6b00' : '#1a8a3e'
  const initials = form.contactName ? form.contactName.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase() : 'EC'

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f2ee]">
      <div className="bg-black px-6 pt-10 pb-5">
        <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#888] mb-1">Recommendations</p>
        <h2 className="text-[26px] font-black text-white leading-none tracking-[-0.02em]">Before You Ride</h2>
      </div>

      <div className="flex-1 overflow-y-auto mb-nav px-6 py-5 flex flex-col gap-5">

        {/* Recommendations */}
        <div className="fade-up">
          <p className="text-[11px] font-black tracking-[0.12em] uppercase text-black mb-3">Recommended Actions</p>
          <div className="border-[1.5px] border-black rounded-sm overflow-hidden">
            {alert.recommendations.map((r, i) => (
              <div key={i} className={`flex items-start gap-3 px-4 py-3.5 ${i < alert.recommendations.length-1 ? 'border-b border-[#f5f5f5]' : ''}`}>
                <div className="w-6 h-6 rounded-full bg-black text-white text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">{i+1}</div>
                <p className="text-[13px] text-[#1a1a1a] leading-[1.55]">{r}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency contact */}
        <div className="fade-up-1">
          <p className="text-[11px] font-black tracking-[0.12em] uppercase text-black mb-3">Emergency Contact</p>
          <div className="border-[1.5px] rounded-sm overflow-hidden" style={{ borderColor: alert.shouldNotify ? riskColor : '#e8e8e8' }}>
            <div className="px-4 py-3.5 flex items-center gap-3 border-b" style={{ background: alert.shouldNotify ? '#fff5f3' : '#fafafa', borderBottomColor: alert.shouldNotify ? '#ffd5cc' : '#f0f0f0' }}>
              <div className="w-10 h-10 rounded-full bg-black text-white text-[13px] font-black flex items-center justify-center flex-shrink-0">{initials}</div>
              <div className="flex-1">
                <p className="text-[14px] font-semibold text-black">{form.contactName || 'No contact set'}</p>
                <p className="text-[11px] text-[#999]">Will receive your location + alert</p>
              </div>
              <span className="text-[9px] font-black tracking-[0.1em] uppercase bg-[#c8f542] text-black px-2 py-1 rounded-sm">Ready</span>
            </div>

            {alert.shouldNotify && alert.notificationMessage && (
              <div className="px-4 py-3 bg-white border-b" style={{ borderBottomColor: '#ffd5cc' }}>
                <p className="text-[9px] font-bold tracking-[0.1em] uppercase text-[#bbb] mb-1.5">Message Preview</p>
                <p className="text-[12px] text-[#555] italic leading-[1.55]">&ldquo;{alert.notificationMessage}&rdquo;</p>
              </div>
            )}

            {!form.contactName ? (
              <div className="px-4 py-3 bg-[#fafafa]">
                <p className="text-[12px] text-[#999]">Add a contact name in the Plan screen to enable notifications.</p>
              </div>
            ) : (
              <button onClick={() => setSent(true)} disabled={sent}
                className="w-full py-4 px-5 flex items-center justify-between text-[12px] font-black tracking-[0.12em] uppercase transition-colors"
                style={{ background: sent ? '#1a5c35' : riskColor, color: 'white', cursor: sent ? 'default' : 'pointer' }}>
                <span>{sent ? `✓ Alert Sent to ${form.contactName.split(' ')[0]}` : `Send Alert to ${form.contactName.split(' ')[0]}`}</span>
                {!sent && <span>→</span>}
              </button>
            )}
          </div>
        </div>

        {/* AI note */}
        {alert.shouldNotify && (
          <div className="border-[1.5px] border-black rounded-sm overflow-hidden fade-up-2">
            <div className="bg-black px-4 py-2.5 flex items-center gap-2">
              <AiChip />
              <span className="text-[10px] font-semibold text-[#888] tracking-[0.08em] uppercase">AI Note</span>
            </div>
            <div className="bg-[#fafafa] px-4 py-3.5">
              <p className="text-[13px] text-[#333] leading-[1.65]">
                Based on your route conditions, the AI recommends letting someone know you&apos;re heading out.
                If you stop for more than 10 minutes in a high-risk area, RideSafe will prompt you to check in.
              </p>
            </div>
          </div>
        )}

        {/* Start ride */}
        <div className="flex flex-col gap-3 fade-up-3">
          <button onClick={() => setStarted(true)} disabled={started}
            className="w-full py-[17px] px-6 rounded-sm text-[12px] font-black tracking-[0.12em] uppercase flex items-center justify-between transition-colors shimmer-btn"
            style={{ background: started ? '#1a5c35' : '#000', color: 'white' }}>
            <span>{started ? '✓ Ride Started — Stay Safe' : "I'm Ready — Start Ride"}</span>
            {!started && <span>→</span>}
          </button>
          <button onClick={() => router.push('/alert')}
            className="w-full py-3.5 px-6 border-[1.5px] border-[#e0e0e0] rounded-sm text-[12px] font-semibold tracking-[0.1em] uppercase text-[#999] bg-white">
            ← Back to Alert
          </button>
        </div>
      </div>
    </div>
  )
}
