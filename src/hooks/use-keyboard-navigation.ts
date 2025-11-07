import { useEffect } from 'react'

interface UseKeyboardNavigationOptions {
  maxIndex: number
  currentIndex: number
  onIndexChange: (index: number) => void
  enabled?: boolean
}

export function useKeyboardNavigation({
  maxIndex,
  currentIndex,
  onIndexChange,
  enabled = true,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled || maxIndex <= 0) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 's' || e.key === 'u')) {
        e.preventDefault()
        return false
      }
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault()
        return false
      }
      
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault()
        onIndexChange(Math.max(0, currentIndex - 1))
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault()
        onIndexChange(Math.min(maxIndex, currentIndex + 1))
      } else if (e.key === 'Home') {
        e.preventDefault()
        onIndexChange(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        onIndexChange(maxIndex)
      }
    }

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      return false
    }

    const handleCopy = (e: ClipboardEvent) => {
      e.preventDefault()
      return false
    }

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault()
      return false
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('contextmenu', handleContextMenu)
    document.addEventListener('copy', handleCopy)
    document.addEventListener('dragstart', handleDragStart)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('contextmenu', handleContextMenu)
      document.removeEventListener('copy', handleCopy)
      document.removeEventListener('dragstart', handleDragStart)
    }
  }, [maxIndex, currentIndex, onIndexChange, enabled])
}
