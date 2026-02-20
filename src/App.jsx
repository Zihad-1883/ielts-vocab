import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import AuthRoute from './components/AuthRoute'
import Home from './pages/Home'
import Browse from './pages/Browse'
import Flashcard from './pages/Flashcard'
import Login from './pages/Login'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-surface">
        <Routes>
          <Route
            path="/login"
            element={
              <AuthRoute>
                <Header />
                <Login />
              </AuthRoute>
            }
          />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <Header />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/browse" element={<Browse />} />
                  <Route path="/flashcard" element={<Flashcard />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
                <Navbar />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
