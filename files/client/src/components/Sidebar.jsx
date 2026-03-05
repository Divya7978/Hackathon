import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Upload,
  BarChart3,
  FileText,
  Brain,
  Settings,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from 'lucide-react'

function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/upload', icon: Upload, label: 'Upload & Monitor' },
    { path: '/analysis', icon: BarChart3, label: 'Analysis' },
    { path: '/reports', icon: FileText, label: 'Reports' },
    { path: '/predictions', icon: Brain, label: 'AI Predictions' },
    { path: '/settings', icon: Settings, label: 'Settings' },
  ]

  return (
    <motion.div
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      className={`${isOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-slate-800 to-slate-900 border-r border-slate-700 h-screen overflow-y-auto transition-all duration-300 fixed left-0 top-0 z-50`}
    >
      {/* Header */}
      <div className="p-6 border-b border-slate-700 flex items-center justify-between">
        {isOpen && (
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <AlertCircle size={24} className="text-white" />
            </div>
            <div>
              <h1 className="font-bold text-lg gradient-text">ConstructAI</h1>
              <p className="text-xs text-gray-400">Safety Monitor</p>
            </div>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
        >
          {isOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-slate-700'
              }`}
            >
              <Icon size={20} />
              {isOpen && <span className="font-medium">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer Stats */}
      {isOpen && (
        <div className="p-4 mt-8 border-t border-slate-700 space-y-3">
          <div className="bg-slate-700 rounded-lg p-3">
            <p className="text-xs text-gray-400">Active Projects</p>
            <p className="text-2xl font-bold text-blue-400">5</p>
          </div>
          <div className="bg-slate-700 rounded-lg p-3">
            <p className="text-xs text-gray-400">Alerts</p>
            <p className="text-2xl font-bold text-red-400">12</p>
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default Sidebar