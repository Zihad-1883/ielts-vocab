import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { fetchWordData } from '../lib/dictionaryApi'
import WordCard from '../components/WordCard'
import WordModal from '../components/WordModal'

const CATEGORIES = ['All', 'Academic', 'Science', 'Society', 'Environment', 'General']
const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard']

export default function Browse() {
  const [words, setWords] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [apiSearchResult, setApiSearchResult] = useState(null)
  const [apiSearchLoading, setApiSearchLoading] = useState(false)
  const [category, setCategory] = useState('All')
  const [difficulty, setDifficulty] = useState('All')
  const [modalWord, setModalWord] = useState(null)
  const [modalData, setModalData] = useState(null)

  useEffect(() => {
    async function loadWords() {
      try {
        let query = supabase.from('words').select('*').order('word')

        if (category !== 'All') {
          query = query.eq('category', category)
        }
        if (difficulty !== 'All') {
          query = query.eq('difficulty', difficulty)
        }

        const { data, error } = await query
        if (error) throw error
        setWords(data || [])
      } catch {
        setWords([])
      } finally {
        setLoading(false)
      }
    }
    loadWords()
  }, [category, difficulty])

  const filteredWords = words.filter((w) =>
    w.word.toLowerCase().includes(search.toLowerCase())
  )

  const handleSearch = async () => {
    const query = search.trim()
    if (!query) return

    setSearchQuery(query)
    setApiSearchLoading(true)
    setApiSearchResult(null)

    const dbMatch = words.find((w) => w.word.toLowerCase() === query.toLowerCase())
    if (dbMatch) {
      setApiSearchLoading(false)
      openModal(dbMatch)
      return
    }

    const apiData = await fetchWordData(query)
    setApiSearchLoading(false)
    if (apiData) {
      setApiSearchResult({ word: query, wordData: apiData })
      openModal({ word: query, category: 'General', difficulty: 'Medium' }, apiData)
    } else {
      setApiSearchResult({ word: query, error: 'Word not found in dictionary' })
    }
  }

  const openModal = async (wordData, prefetchedData = null) => {
    setModalWord(wordData)
    setModalData(prefetchedData)
    if (!prefetchedData) {
      const apiData = await fetchWordData(wordData.word)
      setModalData(apiData)
    }
  }

  return (
    <main className="min-h-screen pt-14 pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search words or type any English word..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
            />
          </div>
          <button
            onClick={handleSearch}
            className="px-6 py-3 rounded-xl bg-accent text-primary font-medium hover:bg-accent/90 transition-colors flex items-center gap-2"
          >
            <Search className="w-5 h-5" />
            Search
          </button>
        </div>

        {apiSearchLoading && (
          <p className="text-sm text-gray-600 mb-4">Looking up word in dictionary...</p>
        )}
        {apiSearchResult?.error && (
          <div className="mb-4 p-4 rounded-xl bg-error/10 text-error">
            {apiSearchResult.error}
          </div>
        )}
        {apiSearchResult?.wordData && !apiSearchResult?.error && (
          <p className="text-sm text-success mb-4">Word found! Tap &quot;Study This&quot; on the result below.</p>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-sm text-gray-600 self-center mr-1">Category:</span>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === c
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 mb-6">
          <span className="text-sm text-gray-600 self-center mr-1">Difficulty:</span>
          {DIFFICULTIES.map((d) => (
            <button
              key={d}
              onClick={() => setDifficulty(d)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                difficulty === d
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-2xl bg-gray-200 animate-pulse"
              />
            ))}
          </div>
        ) : filteredWords.length === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <p>No words found for this filter.</p>
            <p className="text-sm mt-2">Use the search bar above to look up any English word (free dictionary API).</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredWords.map((w) => (
              <WordCard
                key={w.id}
                word={w.word}
                category={w.category}
                difficulty={w.difficulty}
                onStudy={() => openModal(w)}
              />
            ))}
          </div>
        )}
      </div>

      {modalWord && (
        <WordModal
          word={modalWord.word}
          wordData={modalData}
          category={modalWord.category}
          difficulty={modalWord.difficulty}
          onClose={() => setModalWord(null)}
        />
      )}
    </main>
  )
}
