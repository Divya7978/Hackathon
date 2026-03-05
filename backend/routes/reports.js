import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import AnalysisReport from '../models/AnalysisReport.js'

const router = express.Router()

router.post('/generate', asyncHandler(async (req, res) => {
  const { projectId, startDate, endDate } = req.body

  let query = {}
  if (projectId) query.projectId = projectId

  if (startDate || endDate) {
    query.createdAt = {}
    if (startDate) query.createdAt.$gte = new Date(startDate)
    if (endDate) query.createdAt.$lte = new Date(endDate)
  }

  const reports = await AnalysisReport.find(query).sort({ createdAt: -1 })

  const summary = {
    totalReports: reports.length,
    avgProgress: reports.length > 0 ? (reports.reduce((sum, r) => sum + r.analysis.constructionProgress, 0) / reports.length).toFixed(1) : 0,
    totalViolations: reports.reduce((sum, r) => sum + r.analysis.safetyViolations.length, 0),
    highRiskCount: reports.filter(r => r.analysis.riskLevel === 'High').length,
    avgWorkers: reports.length > 0 ? Math.round(reports.reduce((sum, r) => sum + r.analysis.workersDetected, 0) / reports.length) : 0
  }

  res.json({
    success: true,
    report: {
      generatedAt: new Date(),
      period: { startDate, endDate },
      summary,
      details: reports
    }
  })
}))

router.get('/download/:id', asyncHandler(async (req, res) => {
  res.json({
    success: true,
    message: 'Report download functionality would be implemented here',
    format: 'PDF or CSV'
  })
}))

export default router