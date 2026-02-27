'use client'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'
import { RiskBadge } from '@/components/ui'

export default function HistoryPage() {
  const { history } = useStore()
  const router = useRouter()

  const weatherEmoji: Record<string, string> = {
    'clear': '☀️', 'light rain': '🌧️', 'heavy rain': '⛈️', 'fog': '🌫️',
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#f2f2ee]">
      <div className="bg-black px-6 pt-10 pb-5">
        <p className="text-[10px] font-bold tracking-[0.14em] uppercase text-[#888] mb-1">Your Rides</p>
        <h2 className="text-[26px] font-black text-white leading-none tracking-[-0.02em]">History</h2>
      </div>

      <div className="flex-1 overflow-y-auto mb-nav px-6 py-5">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <p className="text-[48px]">🚴</p>
            <p className="text-[15px] font-bold text-black text-center">No rides yet</p>
            <p className="text-[13px] text-[#999] text-center leading-[1.6]">Plan your first ride and generate a safety alert to see it here.</p>
            <button onClick={() => router.push('/plan')}
              className="mt-2 px-6 py-4 bg-black text-white text-[12px] font-black tracking-[0.12em] uppercase rounded-sm">
              Plan a Ride →
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-[11px] font-black tracking-[0.12em] uppercase text-black mb-1">
              {history.length} ride{history.length !== 1 ? 's' : ''} logged
            </p>
            {history.map((ride, i) => (
              <div key={ride.id} className="border-[1.5px] border-black rounded-sm overflow-hidden bg-white fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                <div className="px-4 py-3.5 flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-[14px] font-bold text-black">{ride.routeName}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] text-[#999]">{ride.distance} km</span>
                      <span className="text-[11px] text-[#999]">·</span>
                      <span className="text-[11px] text-[#999]">{weatherEmoji[ride.weather] || '🌤️'} {ride.weather}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                    <RiskBadge level={ride.riskLevel} />
                    <span className="text-[10px] font-semibold text-[#bbb]">{ride.date}</span>
                  </div>
                </div>
                <div className="border-t border-[#f0f0f0] px-4 py-2 bg-[#fafafa] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-[4px] w-24 bg-[#f0f0f0] rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{
                        width: `${ride.riskScore}%`,
                        background: 'linear-gradient(90deg,#c8f542 0%,#ffcc00 50%,#cc2200 100%)'
                      }} />
                    </div>
                    <span className="text-[10px] font-bold text-[#999]">{ride.riskScore}/100</span>
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.08em] uppercase text-[#bbb]">Risk Score</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
