import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import AnalysisReport from '../models/AnalysisReport.js'
import { generatePredictions } from '../utils/predictions.js'

const router = express.Router()

router.get('/', asyncHandler(async (req, res) => {
  const projectId = req.query.projectId || null

  let query = {}
  if (projectId) {
    query.projectId = projectId
  }

  const reports = await AnalysisReport.find(query).sort({ createdAt: -1 }).limit(30)

  const predictions = generatePredictions(reports)

  res.json({ success: true, predictions })
}))

router.post('/generate', asyncHandler(async (req, res) => {
  const { projectId } = req.body

  let query = {}
  if (projectId) {
    query.projectId = projectId
  }

  const reports = await AnalysisReport.find(query).sort({ createdAt: -1 }).limit(30)
  const predictions = generatePredictions(reports)

  res.json({ success: true, predictions })
}))

export default router