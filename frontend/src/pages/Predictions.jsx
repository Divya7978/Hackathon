import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, TrendingUp, AlertTriangle, Calendar } from 'lucide-react'
import { LineChartComponent } from '../components/Chart'
import toast from 'react-hot-toast'

function Predictions() {
  const [predictions, setPredictions] = useState(null)
  const [loading, setLoading] = useState(true)
  const [trendData, setTrendData] = useState([])

  useEffect(() => {
    fetchPredictions()
  }, [])

  const fetchPredictions = async () => {
    try {
      setLoading(true)
      setTimeout(() => {
        setPredictions({
          delayProbability: 35,
          riskProbability: 42,
          estimatedCompletionDays: 28,
          confidence: 87,
          trend: 1.8,
          recommendation: 'Project on track. Continue current pace.'
        })
        setTrendData([
          { name: 'Week 1', delay: 45, risk: 60 },
          { name: 'Week 2', delay: 40, risk: 55 },
          { name: 'Week 3', delay: 38, risk: 48 },
          { name: 'Week 4', delay: 35, risk: 45 },
          { name: 'Week 5', delay: 35, risk: 42 },
        ])
        setLoading(false)
      }, 800)
    } catch (error) {
      toast.error('Failed to fetch predictions')
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">AI Predictions</h1>
        <p className="text-gray-400">Predictive analytics for your construction project</p>
      </motion.div>

      {predictions && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="glass-effect rounded-xl p-6 border border-slate-700 bg-orange-500 bg-opacity-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="text-orange-400" size={28} />
                <h3 className="font-semibold">Delay Probability</h3>
              </div>
              <p className="text-4xl font-bold text-orange-400">{predictions.delayProbability}%</p>
              <p className="text-xs text-gray-400 mt-2">Chance of project delay</p>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-effect rounded-xl p-6 border border-slate-700 bg-red-500 bg-opacity-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <AlertTriangle className="text-red-400" size={28} />
                <h3 className="font-semibold">Risk Probability</h3>
              </div>
              <p className="text-4xl font-bold text-red-400">{predictions.riskProbability}%</p>
              <p className="text-xs text-gray-400 mt-2">Safety risk likelihood</p>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-effect rounded-xl p-6 border border-slate-700 bg-green-500 bg-opacity-10"
            >
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="text-green-400" size={28} />
                <h3 className="font-semibold">Est. Completion</h3>
              </div>
              <p className="text-4xl font-bold text-green-400">{predictions.estimatedCompletionDays}</p>
              <p className="text-xs text-gray-400 mt-2">Days remaining</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-effect rounded-xl p-6 border border-slate-700"
          >
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Brain size={24} className="text-blue-400" />
              AI Recommendation
            </h3>
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 rounded-lg p-4">
              <p className="text-blue-300">{predictions.recommendation}</p>
            </div>
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-400">Model Confidence:</span>
                <span className="font-semibold text-blue-400">{predictions.confidence}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Daily Progress Trend:</span>
                <span className="font-semibold text-green-400">{predictions.trend}% per day</span>
              </div>
            </div>
          </motion.div>

          <LineChartComponent
            data={trendData}
            dataKey="delay"
            title="Delay Probability Trend"
          />
        </>
      )}
    </div>
  )
}

export default Predictions