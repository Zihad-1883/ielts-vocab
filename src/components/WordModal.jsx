import { X } from 'lucide-react'
import AudioButton from './AudioButton'

export default function WordModal({ word, wordData, category, difficulty, onClose }) {
  if (!word) return null

  const difficultyColors = {
    Easy: 'bg-success/20 text-success',
    Medium: 'bg-accent/20 text-amber-700',
    Hard: 'bg-error/20 text-error',
  }

  const definition = wordData?.meanings?.[0]?.definitions?.[0]?.definition
  const partOfSpeech = wordData?.meanings?.[0]?.partOfSpeech
  const example = wordData?.meanings?.[0]?.definitions?.[0]?.example
  const synonyms = wordData?.meanings?.[0]?.synonyms || []
  const antonyms = wordData?.meanings?.[0]?.antonyms || []
  const phonetics = wordData?.phonetics || []

  const getFirstAudio = () => {
    for (const p of phonetics) {
      if (p.audio) return p.audio
    }
    return null
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl slide-in-from-bottom sm:animate-none animate-in"
        role="dialog"
        aria-modal
        aria-labelledby="modal-title"
      >
        <div className="sticky top-0 bg-white px-6 py-4 flex items-center justify-between border-b border-gray-100">
          <h2 id="modal-title" className="font-display font-bold text-xl capitalize">
            {word}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="flex items-center gap-3 flex-wrap">
            <AudioButton audioUrl={getFirstAudio()} />
            {(category || difficulty) && (
              <div className="flex gap-2">
                {category && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {category}
                  </span>
                )}
                {difficulty && (
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      difficultyColors[difficulty] || difficultyColors.Medium
                    }`}
                  >
                    {difficulty}
                  </span>
                )}
              </div>
            )}
          </div>
          {partOfSpeech && (
            <p className="text-accent font-medium text-sm uppercase tracking-wider">
              {partOfSpeech}
            </p>
          )}
          <p className="text-gray-700">
            {definition || 'Definition not available'}
          </p>
          {example && (
            <p className="italic text-gray-600 text-sm">"{example}"</p>
          )}
          {synonyms.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                Synonyms
              </p>
              <div className="flex flex-wrap gap-2">
                {synonyms.map((s) => (
                  <span
                    key={s}
                    className="px-2.5 py-1 rounded-lg bg-success/20 text-success text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
          {antonyms.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                Antonyms
              </p>
              <div className="flex flex-wrap gap-2">
                {antonyms.map((a) => (
                  <span
                    key={a}
                    className="px-2.5 py-1 rounded-lg bg-error/20 text-error text-sm"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
