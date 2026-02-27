export function RiskBadge({ level }: { level: 'Low' | 'Medium' | 'High' }) {
  const s = { Low: 'bg-[#c8f542] text-black', Medium: 'bg-[#ff6b00] text-white', High: 'bg-[#cc2200] text-white' }
  return <span className={`text-[9px] font-black tracking-[0.14em] uppercase px-2 py-[3px] rounded-sm ${s[level]}`}>{level}</span>
}

export function SeverityBadge({ severity }: { severity: 'high' | 'medium' | 'low' }) {
  const s = { high: 'bg-[#cc2200] text-white', medium: 'bg-[#ffcc00] text-black', low: 'bg-[#f0f0f0] text-[#666]' }
  const l = { high: 'High', medium: 'Caution', low: 'Low' }
  return <span className={`text-[9px] font-black tracking-[0.1em] uppercase px-2 py-[3px] rounded-sm ${s[severity]}`}>{l[severity]}</span>
}

export function AiChip() {
  return (
    <span className="text-[9px] font-black tracking-[0.14em] uppercase text-[#c8f542] bg-[rgba(200,245,66,0.12)] border border-[rgba(200,245,66,0.25)] px-2 py-[3px] rounded-sm">
      AI
    </span>
  )
}

export function PageHeader({ title, back, backHref }: { title: string; back?: string; backHref?: string }) {
  return (
    <div className="flex items-center justify-between px-6 pt-4 pb-3 border-b border-[#f0f0f0]">
      {back && backHref ? (
        <a href={backHref} className="text-[13px] font-semibold text-black flex items-center gap-1">
          ← {back}
        </a>
      ) : <div className="w-10" />}
      <span className="text-[11px] font-black tracking-[0.12em] uppercase text-[#999]">{title}</span>
      <div className="w-10" />
    </div>
  )
}

export function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`border-[1.5px] border-black rounded-sm overflow-hidden ${className}`}>
      {children}
    </div>
  )
}

export function CardHeader({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={`px-4 py-3 flex items-center gap-2 ${dark ? 'bg-black' : 'bg-[#f5f5f2] border-b border-[#e8e8e8]'}`}>
      {children}
    </div>
  )
}

export function Divider() {
  return <div className="h-px bg-[#f0f0f0] my-6" />
}
