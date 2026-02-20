import { NavLink } from 'react-router-dom'
import { Home, BookOpen, Layers } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/browse', icon: BookOpen, label: 'Browse' },
  { to: '/flashcard', icon: Layers, label: 'Flashcards' },
]

export default function Navbar() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-lg safe-area-pb">
      <div className="max-w-4xl mx-auto flex justify-around items-center h-16">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center flex-1 py-2 transition-colors ${
                isActive ? 'text-accent' : 'text-gray-500 hover:text-primary'
              }`
            }
          >
            <Icon className="w-6 h-6 mb-0.5" />
            <span className="text-xs font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
