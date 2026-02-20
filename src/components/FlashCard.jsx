import { useState } from 'react'
import AudioButton from './AudioButton'

export default function FlashCard({ word, wordData, onFlip }) {
  const [flipped, setFlipped] = useState(false)

  const handleClick = () => {
    if (!flipped) {
      setFlipped(true)
      onFlip?.()
    }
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
    <div
      className="flashcard-container mx-auto"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className={`flashcard-inner ${flipped ? 'flipped' : ''}`}>
        <div className="flashcard-front bg-white flex flex-col items-center justify-center">
          <h2 className="font-display font-bold text-4xl text-primary text-center capitalize">
            {word}
          </h2>
          <p className="text-gray-500 text-sm mt-4">Tap to flip</p>
        </div>
        <div className="flashcard-back bg-white flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-2xl text-primary capitalize">
              {word}
            </h2>
            <AudioButton audioUrl={getFirstAudio()} />
          </div>
          {partOfSpeech && (
            <p className="text-accent font-medium text-sm uppercase tracking-wider mb-2">
              {partOfSpeech}
            </p>
          )}
          <p className="text-gray-700 mb-4">
            {definition || 'Definition not available'}
          </p>
          {example && (
            <p className="italic text-gray-600 text-sm mb-4">"{example}"</p>
          )}
          {synonyms.length > 0 && (
            <div className="mb-3">
              <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                Synonyms
              </p>
              <div className="flex flex-wrap gap-2">
                {synonyms.slice(0, 5).map((s) => (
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
                {antonyms.slice(0, 5).map((a) => (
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
