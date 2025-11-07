import { 
  Image as ImageIcon, 
  VideoCamera, 
  MusicNote,
  File,
  FunnelSimple
} from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'

export type FilterType = 'all' | 'image' | 'video' | 'audio' | 'other'

interface FilterOption {
  value: FilterType
  label: string
  icon: typeof ImageIcon
}

interface InferenceFiltersProps {
  activeFilter: FilterType
  onFilterChange: (filter: FilterType) => void
  counts: Record<FilterType, number>
}

const filterOptions: FilterOption[] = [
  { value: 'all', label: 'All', icon: FunnelSimple },
  { value: 'image', label: 'Images', icon: ImageIcon },
  { value: 'video', label: 'Videos', icon: VideoCamera },
  { value: 'audio', label: 'Audio', icon: MusicNote },
  { value: 'other', label: 'Other', icon: File },
]

export function InferenceFilters({ activeFilter, onFilterChange, counts }: InferenceFiltersProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {filterOptions.map((option) => {
        const Icon = option.icon
        const isActive = activeFilter === option.value
        const count = counts[option.value] || 0
        
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onFilterChange(option.value)}
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium
              transition-all duration-200 whitespace-nowrap cursor-pointer border
              ${isActive 
                ? 'bg-gray-900 text-white border-gray-900 shadow-sm' 
                : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50 active:bg-gray-100'
              }
            `}
          >
            <Icon size={18} weight={isActive ? 'fill' : 'regular'} />
            <span>{option.label}</span>
            <Badge 
              variant="secondary" 
              className={`ml-1 ${isActive ? 'bg-white/20 text-white border-white/30' : 'bg-gray-100 text-gray-700'}`}
            >
              {count}
            </Badge>
          </button>
        )
      })}
    </div>
  )
}
