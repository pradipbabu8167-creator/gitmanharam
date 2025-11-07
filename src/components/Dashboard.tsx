import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import { sessionManager } from '@/lib/session'
import { useUserCredit } from '@/hooks/use-user-credit'
import { DashboardHeader } from '@/components/dashboard/DashboardHeader'
import { DashboardTabs, type TabId } from '@/components/dashboard/DashboardTabs'
import { HomeTab } from '@/components/dashboard/tabs/HomeTab'
import { ModelsTab } from '@/components/dashboard/tabs/ModelsTab'
import { InferenceTab } from '@/components/dashboard/tabs/InferenceTab'
import { TransactionTab } from '@/components/dashboard/tabs/TransactionTab'

interface DashboardProps {
  onLogout: () => void
}

export function Dashboard({ onLogout }: DashboardProps) {
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<TabId>('home')
  const { credit, isLoading, error, refetch } = useUserCredit(userEmail)

  useEffect(() => {
    const email = sessionManager.getUserEmail()
    setUserEmail(email)
  }, [])

  const handleLogout = () => {
    sessionManager.clearSession()
    onLogout()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50">
        <DashboardHeader
          credit={credit}
          isLoading={isLoading}
          error={error}
          onRefreshCredit={refetch}
          onLogout={handleLogout}
        />
        <DashboardTabs
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && <HomeTab userEmail={userEmail} />}
          {activeTab === 'models' && <ModelsTab />}
          {activeTab === 'inference' && userEmail && <InferenceTab userEmail={userEmail} />}
          {activeTab === 'transactions' && userEmail && <TransactionTab userEmail={userEmail} />}
        </AnimatePresence>
      </main>
    </div>
  )
}
