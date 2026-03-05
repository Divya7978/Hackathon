import React from 'react'
import { motion } from 'framer-motion'

function StatCard({ icon: Icon, title, value, unit, color, trend }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -10 }}
      className={`card-gradient rounded-xl p-6 border border-slate-700 cursor-pointer hover:border-blue-500 transition-all ${color}`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-4xl font-bold mt-2">{value}</p>
          {unit && <p className="text-gray-400 text-xs mt-1">{unit}</p>}
          {trend && (
            <p className={`text-xs mt-2 font-semibold ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}% from last week
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg bg-opacity-20 ${color}`}>
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </motion.div>
  )
}

export default StatCard