import { Trophy } from 'lucide-react'

export default function ResultsScreen({ correctCount, totalCount, onRestart }) {
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-center animate-in fade-in duration-500">
      <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mb-6">
        <Trophy className="w-10 h-10 text-accent" />
      </div>
      <h2 className="font-display font-bold text-2xl text-primary mb-2">
        Session Complete!
      </h2>
      <p className="text-gray-600 mb-6">
        You knew <span className="font-bold text-success">{correctCount}</span> out of{' '}
        <span className="font-bold">{totalCount}</span> words!
      </p>
      <p className="text-3xl font-display font-bold text-accent mb-8">
        {percentage}%
      </p>
      <button
        onClick={onRestart}
        className="px-8 py-3 rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
      >
        Study Again
      </button>
    </div>
  )
}
