import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import AnalysisReport from '../models/AnalysisReport.js'

const router = express.Router()

router.get('/stats', asyncHandler(async (req, res) => {
  const reports = await AnalysisReport.find().sort({ createdAt: -1 }).limit(100)

  if (reports.length === 0) {
    return res.json({
      success: true,
      stats: {
        constructionProgress: 0,
        safetyAlerts: 0,
        activeWorkers: 0,
        riskLevel: 'Low'
      }
    })
  }

  const latestReport = reports[0]
  
  // Count safety alerts
  const safetyAlerts = reports.reduce((count, r) => count + r.analysis.safetyViolations.length, 0)

  // Average active workers
  const avgWorkers = Math.round(reports.reduce((sum, r) => sum + r.analysis.workersDetected, 0) / reports.length)

  res.json({
    success: true,
    stats: {
      constructionProgress: latestReport.analysis.constructionProgress,
      safetyAlerts,
      activeWorkers: avgWorkers,
      riskLevel: latestReport.analysis.riskLevel
    }
  })
}))

router.get('/charts', asyncHandler(async (req, res) => {
  const reports = await AnalysisReport.find()
    .sort({ createdAt: 1 })
    .limit(10)

  const chartData = reports.map((r, i) => ({
    name: `Day ${i + 1}`,
    progress: r.analysis.constructionProgress,
    alerts: r.analysis.safetyViolations.length,
    workers: r.analysis.workersDetected
  }))

  res.json({ success: true, chartData })
}))

export default router