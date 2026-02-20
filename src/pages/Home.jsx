import { Link } from 'react-router-dom'
import { BookOpen, Layers } from 'lucide-react'
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Home() {
  const [stats, setStats] = useState({ wordCount: 0, categoryCount: 0 })

  useEffect(() => {
    async function loadStats() {
      try {
        const { count: wordCount } = await supabase
          .from('words')
          .select('*', { count: 'exact', head: true })

        const { data: categories } = await supabase
          .from('words')
          .select('category')
        const uniqueCats = new Set(categories?.map((c) => c.category) || [])

        setStats({
          wordCount: wordCount || 50,
          categoryCount: uniqueCats.size || 1,
        })
      } catch {
        setStats({ wordCount: 2000, categoryCount: 1 })
      }
    }
    loadStats()
  }, [])

  return (
    <main className="min-h-screen pt-14 pb-24 px-4 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(135deg, #0D1B2A 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, #F4A92D15 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, #0D1B2A10 0%, transparent 40%)
          `,
        }}
      />
      <div className="relative max-w-2xl mx-auto">
        <div className="text-center py-12 sm:py-16">
          <img src="/logo.png" alt="Perfect Score" className="h-20 sm:h-24 w-auto mx-auto mb-4" />
          <p className="text-gray-600 text-lg">
            Master Every Word. Ace Your IELTS.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur rounded-2xl p-4 mb-8 shadow-md">
          <div className="flex justify-center gap-8 text-center">
            <div>
              <p className="text-2xl font-bold text-primary">{stats.wordCount}</p>
              <p className="text-sm text-gray-600">Words Available</p>
            </div>
            <div className="w-px bg-gray-200" />
            <div>
              <p className="text-2xl font-bold text-primary">{stats.categoryCount}</p>
              <p className="text-sm text-gray-600">Categories</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/flashcard"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-accent text-primary font-bold text-lg hover:bg-accent/90 transition-all hover:-translate-y-1 shadow-lg"
          >
            <Layers className="w-6 h-6" />
            Start Flashcards
          </Link>
          <Link
            to="/browse"
            className="flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-primary text-white font-bold text-lg hover:bg-primary/90 transition-all hover:-translate-y-1 shadow-lg"
          >
            <BookOpen className="w-6 h-6" />
            Browse Words
          </Link>
        </div>
      </div>
    </main>
  )
}
