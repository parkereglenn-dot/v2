'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { AlertData, RideForm, RideHistory } from './types'

interface StoreState {
  form: RideForm
  alert: AlertData | null
  history: RideHistory[]
  setForm: (f: RideForm) => void
  setAlert: (a: AlertData | null) => void
  addHistory: (h: RideHistory) => void
  clearAlert: () => void
}

const defaultForm: RideForm = {
  distance: '',
  intersections: '',
  weather: 'light rain',
  wind: 'moderate wind',
  contactName: '',
  routeName: '',
}

const StoreContext = createContext<StoreState>({} as StoreState)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [form, setForm] = useState<RideForm>(defaultForm)
  const [alert, setAlert] = useState<AlertData | null>(null)
  const [history, setHistory] = useState<RideHistory[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem('ridesafe_history')
      if (saved) setHistory(JSON.parse(saved))
    } catch {}
  }, [])

  const addHistory = (h: RideHistory) => {
    setHistory(prev => {
      const updated = [h, ...prev].slice(0, 10)
      try { localStorage.setItem('ridesafe_history', JSON.stringify(updated)) } catch {}
      return updated
    })
  }

  const clearAlert = () => setAlert(null)

  return (
    <StoreContext.Provider value={{ form, alert, history, setForm, setAlert, addHistory, clearAlert }}>
      {children}
    </StoreContext.Provider>
  )
}

export const useStore = () => useContext(StoreContext)
