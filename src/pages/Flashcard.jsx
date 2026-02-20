import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { fetchWordData } from '../lib/dictionaryApi'
import { upsertWordStats, saveUserProgress } from '../lib/supabaseHelpers'
import FlashCard from '../components/FlashCard'
import ResultsScreen from '../components/ResultsScreen'
import { Check, X, SkipForward } from 'lucide-react'

const SESSION_SIZE = 20

export default function Flashcard() {
  const [words, setWords] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [currentWordData, setCurrentWordData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [correctCount, setCorrectCount] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const loadWords = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('words')
        .select('id, word')

      if (error) throw error
      const list = data || []

      const shuffled = [...list].sort(() => Math.random() - 0.5)
      const session = shuffled.slice(0, SESSION_SIZE)
      setWords(session)
      setCurrentIndex(0)
      setCorrectCount(0)
      setShowResults(false)

      if (session.length > 0) {
        const firstData = await fetchWordData(session[0].word)
        setCurrentWordData(firstData)
      } else {
        setCurrentWordData(null)
      }
    } catch {
      setWords([])
      setCurrentWordData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadWords()
  }, [])

  useEffect(() => {
    if (words.length > 0 && currentIndex < words.length && !showResults) {
      fetchWordData(words[currentIndex].word).then(setCurrentWordData)
    }
  }, [currentIndex, words, showResults])

  const nextWord = async (known) => {
    const currentWord = words[currentIndex]
    if (currentWord?.id) {
      await upsertWordStats(currentWord.id, known)
    }
    if (known) setCorrectCount((c) => c + 1)

    if (currentIndex + 1 >= words.length) {
      const newCorrect = known ? correctCount + 1 : correctCount
      await saveUserProgress(newCorrect, words.length)
      setCorrectCount(newCorrect)
      setShowResults(true)
    } else {
      setCurrentIndex((i) => i + 1)
    }
  }

  const currentWord = words[currentIndex]

  if (loading) {
    return (
      <main className="min-h-screen pt-14 pb-24 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gray-200 animate-pulse" />
          <p className="text-gray-500">Loading flashcards...</p>
        </div>
      </main>
    )
  }

  if (showResults) {
    return (
      <main className="min-h-screen pt-14 pb-24 px-4">
        <ResultsScreen
          correctCount={correctCount}
          totalCount={words.length}
          onRestart={loadWords}
        />
      </main>
    )
  }

  if (words.length === 0) {
    return (
      <main className="min-h-screen pt-14 pb-24 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <p>No words available. Please run the seed.sql in Supabase to add words.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-14 pb-24 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Word {currentIndex + 1} of {words.length}</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-accent transition-all duration-300"
              style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="mb-8">
          <FlashCard
            word={currentWord.word}
            wordData={currentWordData}
          />
        </div>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            onClick={() => nextWord(true)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-success text-white font-medium hover:bg-success/90 transition-colors"
          >
            <Check className="w-5 h-5" />
            Got It
          </button>
          <button
            onClick={() => nextWord(false)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-error text-white font-medium hover:bg-error/90 transition-colors"
          >
            <X className="w-5 h-5" />
            Still Learning
          </button>
          <button
            onClick={() => nextWord(false)}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gray-400 text-white font-medium hover:bg-gray-500 transition-colors"
          >
            <SkipForward className="w-5 h-5" />
            Skip
          </button>
        </div>
      </div>
    </main>
  )
}
