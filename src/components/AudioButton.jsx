import { Volume2 } from 'lucide-react'
import { playAudio } from '../lib/dictionaryApi'

export default function AudioButton({ audioUrl }) {
  if (!audioUrl) return null

  return (
    <button
      onClick={() => playAudio(audioUrl)}
      className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 text-accent hover:bg-accent/30 transition-colors"
      aria-label="Play pronunciation"
    >
      <Volume2 className="w-5 h-5" />
      <span className="text-sm font-medium">Listen</span>
    </button>
  )
}
