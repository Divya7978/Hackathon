import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Upload from './pages/Upload'
import Analysis from './pages/Analysis'
import Reports from './pages/Reports'
import Predictions from './pages/Predictions'
import Settings from './pages/Settings'
import { Toaster } from 'react-hot-toast'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <Router>
      <div className="flex h-screen bg-gray-900">
        <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
        
        <main className={`flex-1 overflow-auto transition-all duration-300 ${isSidebarOpen ? 'ml-0' : 'ml-0'}`}>
          <div className="p-6 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/upload" element={<Upload />} />
              <Route path="/analysis" element={<Analysis />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/predictions" element={<Predictions />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
        
        <Toaster position="top-right" />
      </div>
    </Router>
  )
}

export default App