import type { Metadata } from 'next'
import './globals.css'
import { StoreProvider } from '@/lib/store'
import BottomNav from '@/components/BottomNav'

export const metadata: Metadata = {
  title: 'RideSafe',
  description: 'AI-powered safety alerts for solo cyclists',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="max-w-sm mx-auto min-h-screen bg-white">
        <StoreProvider>
          {children}
          <BottomNav />
        </StoreProvider>
      </body>
    </html>
  )
}
