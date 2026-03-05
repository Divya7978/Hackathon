import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import StatCard from '../components/StatCard'
import { LineChartComponent, BarChartComponent, PieChartComponent } from '../components/Chart'
import { 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Zap,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

function Dashboard() {
  const [stats, setStats] = useState({
    constructionProgress: 65,
    safetyAlerts: 12,
    activeWorkers: 24,
    riskLevel: 'Medium'
  })
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      // Simulate API call - replace with actual API endpoint
      setTimeout(() => {
        setStats({
          constructionProgress: 65,
          safetyAlerts: 12,
          activeWorkers: 24,
          riskLevel: 'Medium'
        })
        setChartData([
          { name: 'Week 1', progress: 10, alerts: 5 },
          { name: 'Week 2', progress: 20, alerts: 8 },
          { name: 'Week 3', progress: 35, alerts: 10 },
          { name: 'Week 4', progress: 50, alerts: 12 },
          { name: 'Week 5', progress: 65, alerts: 12 },
          { name: 'Week 6', progress: 78, alerts: 10 },
        ])
        setLoading(false)
      }, 500)
    } catch (error) {
      toast.error('Failed to fetch dashboard data')
      setLoading(false)
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-400">Construction Site Monitoring & Analysis</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <motion.div variants={item}>
          <StatCard
            icon={TrendingUp}
            title="Construction Progress"
            value={`${stats.constructionProgress}%`}
            color="bg-blue-600"
            trend={5}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            icon={AlertTriangle}
            title="Safety Alerts"
            value={stats.safetyAlerts}
            unit="Active Alerts"
            color="bg-red-600"
            trend={-2}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            icon={Users}
            title="Active Workers"
            value={stats.activeWorkers}
            unit="On Site"
            color="bg-green-600"
            trend={3}
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            icon={AlertCircle}
            title="Risk Level"
            value={stats.riskLevel}
            color="bg-orange-600"
          />
        </motion.div>
      </motion.div>

      {/* Charts Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <LineChartComponent
          data={chartData}
          dataKey="progress"
          title="Construction Progress Timeline"
        />
        <BarChartComponent
          data={chartData}
          dataKey="alerts"
          title="Safety Alerts Trend"
        />
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-effect rounded-xl p-6 border border-slate-700"
      >
        <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <div>
                <p className="font-medium">Worker Safety Check Completed</p>
                <p className="text-xs text-gray-400">2 hours ago</p>
              </div>
            </div>
            <CheckCircle size={20} className="text-green-500" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div>
                <p className="font-medium">Safety Alert: Missing Helmet Detected</p>
                <p className="text-xs text-gray-400">4 hours ago</p>
              </div>
            </div>
            <AlertCircle size={20} className="text-yellow-500" />
          </div>
          <div className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div>
                <p className="font-medium">Progress Report Generated</p>
                <p className="text-xs text-gray-400">6 hours ago</p>
              </div>
            </div>
            <TrendingUp size={20} className="text-blue-500" />
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default Dashboard