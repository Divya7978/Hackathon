import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'
import { upload } from '../middleware/fileUpload.js'
import AnalysisReport from '../models/AnalysisReport.js'
import { analyzeConstructionImage } from '../utils/aiAnalysis.js'

const router = express.Router()

// Upload and analyze image
router.post('/upload', upload.single('file'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'No file uploaded' })
  }

  const projectId = req.body.projectId || 'DEFAULT_PROJECT'

  // Analyze image
  const analysis = await analyzeConstructionImage(req.file.path)

  // Create report
  const report = new AnalysisReport({
    projectId,
    filename: req.file.originalname,
    imageUrl: `/uploads/${req.file.filename}`,
    analysis,
    metadata: {
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      uploadedBy: 'system'
    }
  })

  await report.save()

  res.json({
    success: true,
    message: 'Image analysis completed',
    report: report.toObject()
  })
}))

// Get all reports
router.get('/reports', asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  const skip = (page - 1) * limit

  const reports = await AnalysisReport.find()
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)

  const total = await AnalysisReport.countDocuments()

  res.json({
    success: true,
    reports,
    total,
    pages: Math.ceil(total / limit),
    currentPage: page
  })
}))

// Get specific report
router.get('/reports/:id', asyncHandler(async (req, res) => {
  const report = await AnalysisReport.findById(req.params.id)

  if (!report) {
    return res.status(404).json({ success: false, message: 'Report not found' })
  }

  res.json({ success: true, report })
}))

// Delete report
router.delete('/reports/:id', asyncHandler(async (req, res) => {
  const report = await AnalysisReport.findByIdAndDelete(req.params.id)

  if (!report) {
    return res.status(404).json({ success: false, message: 'Report not found' })
  }

  res.json({ success: true, message: 'Report deleted successfully' })
}))

export default router