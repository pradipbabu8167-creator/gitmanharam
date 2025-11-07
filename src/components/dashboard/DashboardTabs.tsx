import { motion } from 'framer-motion'
import { House, Cube, StackSimple, Receipt } from '@phosphor-icons/react'

export type TabId = 'home' | 'models' | 'inference' | 'transactions'

interface Tab {
  id: TabId
  label: string
  icon: typeof House
}

interface DashboardTabsProps {
  activeTab: TabId
  onTabChange: (tabId: TabId) => void
}

const tabs: Tab[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'models', label: 'Models Inference', icon: Cube },
  { id: 'inference', label: 'Inference Output', icon: StackSimple },
  { id: 'transactions', label: 'Transaction History', icon: Receipt },
]

export function DashboardTabs({ activeTab, onTabChange }: DashboardTabsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="flex items-center gap-1 overflow-x-auto pb-3 -mb-px scrollbar-hide">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`
                relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-t-lg
                transition-all duration-200 whitespace-nowrap cursor-pointer
                ${isActive 
                  ? 'text-gray-900 bg-white' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-white/50 active:bg-white/70'
                }
              `}
            >
              <Icon size={18} weight={isActive ? 'fill' : 'regular'} />
              <span>{tab.label}</span>
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gray-900"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
