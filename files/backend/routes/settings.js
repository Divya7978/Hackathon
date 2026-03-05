import express from 'express'
import { asyncHandler } from '../middleware/errorHandler.js'

const router = express.Router()

// Mock settings storage
let projectSettings = {
  projectName: 'Main Construction Site',
  location: 'Construction Area 1',
  safetyThreshold: 95,
  alertThreshold: 5,
  team: [
    { name: 'John Doe', role: 'Site Manager', email: 'john@example.com' },
    { name: 'Jane Smith', role: 'Safety Officer', email: 'jane@example.com' }
  ]
}

router.get('/', asyncHandler(async (req, res) => {
  res.json({ success: true, settings: projectSettings })
}))

router.put('/', asyncHandler(async (req, res) => {
  projectSettings = { ...projectSettings, ...req.body }
  res.json({ success: true, settings: projectSettings })
}))

export default router