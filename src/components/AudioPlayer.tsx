import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { 
  Play, 
  Pause, 
  SpeakerHigh, 
  SpeakerLow,
  SpeakerSlash,
  SkipBack,
  SkipForward,
  Repeat,
  RepeatOnce,
  MusicNote
} from '@phosphor-icons/react'
import { cn } from '@/lib/utils'

interface AudioPlayerProps {
  src: string
  className?: string
}

export function AudioPlayer({ src, className }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [repeatMode, setRepeatMode] = useState<'none' | 'one'>('none')
  const [isLoading, setIsLoading] = useState(true)
  const [waveformData, setWaveformData] = useState<number[]>([])
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
      setIsLoading(false)
      generateWaveform(audio.duration)
    }

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
    }

    const handleEnded = () => {
      if (repeatMode === 'one') {
        audio.currentTime = 0
        audio.play()
      } else {
        setIsPlaying(false)
        setCurrentTime(0)
      }
    }

    const handleCanPlay = () => {
      setIsLoading(false)
    }

    const handleWaiting = () => {
      setIsLoading(true)
    }

    const handlePlaying = () => {
      setIsLoading(false)
    }

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('canplay', handleCanPlay)
    audio.addEventListener('waiting', handleWaiting)
    audio.addEventListener('playing', handlePlaying)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('canplay', handleCanPlay)
      audio.removeEventListener('waiting', handleWaiting)
      audio.removeEventListener('playing', handlePlaying)
    }
  }, [repeatMode])

  const generateWaveform = (audioDuration: number) => {
    const bars = 60
    const data: number[] = []
    
    for (let i = 0; i < bars; i++) {
      const position = i / bars
      const value = Math.sin(position * Math.PI * 4) * 0.4 + 
                    Math.sin(position * Math.PI * 8) * 0.3 + 
                    Math.random() * 0.3 + 0.3
      data.push(Math.max(0.15, Math.min(1, value)))
    }
    
    setWaveformData(data)
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
      setIsPlaying(true)
    }
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = value[0]
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = value[0]
    audio.volume = newVolume
    setVolume(newVolume)
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      audio.volume = volume > 0 ? volume : 0.5
      setVolume(volume > 0 ? volume : 0.5)
      setIsMuted(false)
    } else {
      audio.volume = 0
      setIsMuted(true)
    }
  }

  const skipBackward = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.max(0, audio.currentTime - 10)
  }

  const skipForward = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.min(audio.duration, audio.currentTime + 10)
  }

  const toggleRepeat = () => {
    setRepeatMode(prev => prev === 'none' ? 'one' : 'none')
  }

  const formatTime = (time: number) => {
    if (!isFinite(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const getVolumeIcon = () => {
    if (isMuted || volume === 0) return SpeakerSlash
    if (volume < 0.5) return SpeakerLow
    return SpeakerHigh
  }

  const VolumeIcon = getVolumeIcon()
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  const handleWaveformClick = (index: number) => {
    const audio = audioRef.current
    if (!audio || duration === 0) return

    const newTime = (index / waveformData.length) * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  return (
    <div className={cn("w-full select-none", className)}>
      <audio ref={audioRef} src={src} preload="metadata" />
      
      <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-black to-gray-800 flex items-center justify-center shadow-sm">
            <MusicNote size={32} weight="duotone" className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-bold text-gray-900 truncate">Audio Output</h3>
            <p className="text-sm text-gray-600">Generated by VideoTitan AI</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative">
            <div className="flex items-end justify-center gap-1 h-32 bg-gray-50 rounded-xl p-4 border border-gray-100">
              {waveformData.map((height, index) => {
                const barProgress = (index / waveformData.length) * 100
                const isPast = barProgress <= progress
                const isHovered = hoveredBar === index
                
                return (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => handleWaveformClick(index)}
                    onMouseEnter={() => setHoveredBar(index)}
                    onMouseLeave={() => setHoveredBar(null)}
                    className="flex-1 min-w-0 cursor-pointer relative group"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div
                      className={cn(
                        "w-full rounded-full transition-all duration-150",
                        isPast 
                          ? "bg-gray-900" 
                          : "bg-gray-300",
                        isHovered && "shadow-lg"
                      )}
                      style={{ 
                        height: `${height * 100}%`,
                        minHeight: '8px'
                      }}
                      animate={{
                        height: isPlaying && isPast 
                          ? `${height * 100 * (0.9 + Math.sin(Date.now() / 100 + index) * 0.1)}%`
                          : `${height * 100}%`
                      }}
                      transition={{
                        duration: 0.2,
                        ease: "easeOut"
                      }}
                    />
                  </motion.button>
                )
              })}
            </div>
            
            {isLoading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gray-900 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-gray-700 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Slider
              value={[currentTime]}
              min={0}
              max={duration || 100}
              step={0.1}
              onValueChange={handleSeek}
              className="cursor-pointer"
              disabled={isLoading}
            />
            <div className="flex items-center justify-between text-xs font-medium text-gray-600">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleRepeat}
                className={cn(
                  "cursor-pointer rounded-full transition-colors",
                  repeatMode === 'one' 
                    ? "bg-gray-100 text-gray-900 hover:bg-gray-200" 
                    : "hover:bg-gray-50"
                )}
              >
                {repeatMode === 'one' ? (
                  <RepeatOnce size={20} weight="bold" />
                ) : (
                  <Repeat size={20} />
                )}
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={skipBackward}
                disabled={isLoading}
                className="cursor-pointer hover:bg-gray-50 rounded-full"
              >
                <SkipBack size={24} weight="fill" />
              </Button>

              <Button
                size="icon"
                onClick={togglePlayPause}
                disabled={isLoading}
                className="w-14 h-14 rounded-full bg-gradient-to-br from-black to-gray-800 hover:from-gray-900 hover:to-gray-700 shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <AnimatePresence mode="wait">
                  {isPlaying ? (
                    <motion.div
                      key="pause"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Pause size={24} weight="fill" className="text-white" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="play"
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 90 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Play size={24} weight="fill" className="text-white ml-0.5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={skipForward}
                disabled={isLoading}
                className="cursor-pointer hover:bg-gray-50 rounded-full"
              >
                <SkipForward size={24} weight="fill" />
              </Button>
            </div>

            <div className="flex items-center gap-2 min-w-[120px]">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMute}
                className="cursor-pointer hover:bg-gray-50 rounded-full flex-shrink-0"
              >
                <VolumeIcon size={20} weight={isMuted ? "fill" : "regular"} />
              </Button>
              <Slider
                value={[isMuted ? 0 : volume]}
                min={0}
                max={1}
                step={0.01}
                onValueChange={handleVolumeChange}
                className="flex-1 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
