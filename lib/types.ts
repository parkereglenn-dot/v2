export interface AlertFactor {
  emoji: string
  name: string
  severity: 'high' | 'medium' | 'low'
  explanation: string
}

export interface AlertData {
  riskLevel: 'Low' | 'Medium' | 'High'
  riskScore: number
  headline: string
  summary: string
  factors: AlertFactor[]
  recommendations: string[]
  combinedRisk: string
  shouldNotify: boolean
  notificationMessage: string
}

export interface RideForm {
  distance: string
  intersections: string
  weather: string
  wind: string
  contactName: string
  routeName: string
}

export interface RideHistory {
  id: string
  date: string
  routeName: string
  distance: string
  riskLevel: 'Low' | 'Medium' | 'High'
  riskScore: number
  weather: string
}
