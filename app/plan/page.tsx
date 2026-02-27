'use client'
import { useRouter } from 'next/navigation'
import { useStore } from '@/lib/store'

const WEATHER = [
  { value: 'clear',       label: 'Clear',      emoji: '☀️' },
  { value: 'light rain',  label: 'Light Rain', emoji: '🌧️' },
  { value: 'heavy rain',  label: 'Heavy Rain', emoji: '⛈️' },
  { value: 'fog',         label: 'Fog',        emoji: '🌫️' },
]
const WIND = [
  { value: 'calm',         label: 'Calm',     emoji: '🍃' },
  { value: 'moderate wind',label: 'Moderate', emoji: '💨' },
  { value: 'strong wind',  label: 'Strong',   emoji: '🌬️' },
]

const LOADING_MSGS = [
  'Analysing route…',
  'Checking intersections…',
  'Reading weather…',
  'Calculating risk…',
  'Writing your brief…',
]

export default function PlanPage() {
  const { form, setForm, setAlert, addHistory } = useStore()
  const router = useRouter()
  const [loading, setLoading] = require('react').useState(false)
  const [loadMsg, setLoadMsg] = require('react').useState(LOADING_MSGS[0])
  const [error, setError] = require('react').useState('')

  const handleGenerate = async () => {
    if (!form.distance || !form.intersections) {
      setError('Please enter distance and number of intersections.')
      return
    }
    setError('')
    setLoading(true)
    let i = 0
    const iv = setInterval(() => { i = (i + 1) % LOADING_MSGS.length; setLoadMsg(LOADING_MSGS[i]) }, 1000)

    try {
      const res = await fetch('/api/generate-alert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setAlert(data)
      addHistory({
        id: Date.now().toString(),
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        routeName: form.routeName || `${form.distance} km route`,
        distance: form.distance,
        riskLevel: data.riskLevel,
        riskScore: data.riskScore,
        weather: form.weather,
      })
      router.push('/alert')
    } catch {
      setError('Failed to generate alert. Please try again.')
    } finally {
      clearInterval(iv)
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* App header */}
      <div className="bg-black px-6 pt-10 pb-6">
        <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#888] mb-1">Solo Cyclist Safety</p>
        <div className="flex items-end justify-between">
          <h1 className="text-[34px] font-black text-white leading-none tracking-[-0.03em]">
            Ride<span className="text-[#c8f542]">Safe</span>
          </h1>
          <div className="w-9 h-9 rounded-full bg-[#c8f542] flex items-center justify-center text-[11px] font-black text-black">AI</div>
        </div>
        <p className="text-[12px] text-[#666] mt-2 font-light">Plan your ride. Get a safety brief before you go.</p>
      </div>

      <div className="flex-1 overflow-y-auto mb-nav px-6 py-6 flex flex-col gap-5">

        {/* Route name */}
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] uppercase text-[#999] mb-3">Route Name <span className="font-normal">(optional)</span></p>
          <div className="border-[1.5px] border-[#e8e8e8] rounded-sm">
            <div className="flex items-center gap-3 px-4 py-4">
              <span className="text-xl">🏷️</span>
              <input
                type="text"
                placeholder="e.g. Morning loop"
                value={form.routeName}
                onChange={e => setForm({ ...form, routeName: e.target.value })}
                className="flex-1 text-[14px] font-semibold text-black bg-transparent outline-none placeholder:text-[#ccc] placeholder:font-normal"
              />
            </div>
          </div>
        </div>

        {/* Distance + intersections */}
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] uppercase text-[#999] mb-3">Route Details</p>
          <div className="border-[1.5px] border-black rounded-sm overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-4 border-b border-[#f0f0f0]">
              <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center text-base flex-shrink-0">🗺️</div>
              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#999] mb-1">Distance (km)</p>
                <input
                  type="number" min="1" max="300" placeholder="e.g. 10"
                  value={form.distance}
                  onChange={e => setForm({ ...form, distance: e.target.value })}
                  className="w-full text-[15px] font-bold text-black bg-transparent outline-none placeholder:text-[#ccc] placeholder:font-normal"
                />
              </div>
            </div>
            <div className="flex items-center gap-3 px-4 py-4">
              <div className="w-9 h-9 rounded-full bg-[#f2f2f2] flex items-center justify-center text-base flex-shrink-0">🚦</div>
              <div className="flex-1">
                <p className="text-[10px] font-bold tracking-[0.1em] uppercase text-[#999] mb-1">High-Risk Intersections</p>
                <input
                  type="number" min="0" max="20" placeholder="e.g. 3"
                  value={form.intersections}
                  onChange={e => setForm({ ...form, intersections: e.target.value })}
                  className="w-full text-[15px] font-bold text-black bg-transparent outline-none placeholder:text-[#ccc] placeholder:font-normal"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Weather */}
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] uppercase text-[#999] mb-3">Weather</p>
          <div className="grid grid-cols-4 gap-2">
            {WEATHER.map(w => (
              <button key={w.value} onClick={() => setForm({ ...form, weather: w.value })}
                className={`flex flex-col items-center gap-1 py-3 border-[1.5px] rounded-sm transition-all ${form.weather === w.value ? 'border-black bg-black' : 'border-[#e8e8e8] bg-[#fafafa]'}`}>
                <span className="text-xl">{w.emoji}</span>
                <span className={`text-[9px] font-black tracking-[0.08em] uppercase ${form.weather === w.value ? 'text-white' : 'text-[#bbb]'}`}>{w.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Wind */}
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] uppercase text-[#999] mb-3">Wind</p>
          <div className="grid grid-cols-3 gap-2">
            {WIND.map(w => (
              <button key={w.value} onClick={() => setForm({ ...form, wind: w.value })}
                className={`flex flex-col items-center gap-1 py-3 border-[1.5px] rounded-sm transition-all ${form.wind === w.value ? 'border-black bg-black' : 'border-[#e8e8e8] bg-[#fafafa]'}`}>
                <span className="text-xl">{w.emoji}</span>
                <span className={`text-[9px] font-black tracking-[0.08em] uppercase ${form.wind === w.value ? 'text-white' : 'text-[#bbb]'}`}>{w.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency contact */}
        <div>
          <p className="text-[10px] font-black tracking-[0.12em] uppercase text-[#999] mb-3">Emergency Contact <span className="font-normal">(optional)</span></p>
          <div className="border-[1.5px] border-[#e8e8e8] rounded-sm">
            <div className="flex items-center gap-3 px-4 py-4">
              <span className="text-xl">👤</span>
              <input
                type="text" placeholder="e.g. Sarah Mitchell"
                value={form.contactName}
                onChange={e => setForm({ ...form, contactName: e.target.value })}
                className="flex-1 text-[14px] font-semibold text-black bg-transparent outline-none placeholder:text-[#ccc] placeholder:font-normal"
              />
            </div>
          </div>
        </div>

        {error && <p className="text-[12px] text-[#cc2200] font-semibold">{error}</p>}

        {loading && (
          <div className="flex flex-col gap-2">
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#999] text-center">{loadMsg}</p>
            <div className="h-1 bg-[#f0f0f0] rounded-full overflow-hidden">
              <div className="h-full bg-black rounded-full load-bar" />
            </div>
          </div>
        )}

        <button
          onClick={handleGenerate} disabled={loading}
          className="w-full py-[17px] px-6 bg-black text-white text-[12px] font-black tracking-[0.12em] uppercase rounded-sm flex items-center justify-between shimmer-btn disabled:opacity-40">
          <span>{loading ? 'Generating…' : '⚡ Generate AI Risk Alert'}</span>
          <span>→</span>
        </button>
      </div>
    </div>
  )
}
