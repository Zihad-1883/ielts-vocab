export default function WordCard({ word, category = 'General', difficulty = 'Medium', onStudy }) {
  const difficultyColors = {
    Easy: 'bg-success/20 text-success',
    Medium: 'bg-accent/20 text-amber-700',
    Hard: 'bg-error/20 text-error',
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      <h3 className="font-display font-bold text-xl text-primary mb-3 capitalize">
        {word}
      </h3>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
          {category}
        </span>
        <span
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            difficultyColors[difficulty] || difficultyColors.Medium
          }`}
        >
          {difficulty}
        </span>
      </div>
      <button
        onClick={() => onStudy?.(word)}
        className="w-full py-2.5 rounded-xl bg-primary text-white font-medium text-sm hover:bg-primary/90 transition-colors"
      >
        Study This
      </button>
    </div>
  )
}
