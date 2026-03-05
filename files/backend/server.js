import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import path from 'path'
import fs from 'fs'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use(express.json({ limit: '50mb' }))
app.use(express.urlencoded({ limit: '50mb', extended: true }))
app.use('/uploads', express.static(uploadsDir))

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/construction-ai', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err))

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running', timestamp: new Date() })
})

app.get('/api/docs', (req, res) => {
  res.json({
    message: 'AI Construction Monitoring System API',
    version: '1.0.0',
    endpoints: {
      analysis: '/api/analysis',
      dashboard: '/api/dashboard',
      predictions: '/api/predictions',
      reports: '/api/reports',
      settings: '/api/settings'
    }
  })
})

// Placeholder routes (will be expanded)
app.post('/api/analysis/upload', (req, res) => {
  res.json({ success: true, message: 'Upload endpoint ready' })
})

app.get('/api/analysis/reports', (req, res) => {
  res.json({ success: true, reports: [], total: 0 })
})

app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    success: true,
    stats: {
      constructionProgress: 65,
      safetyAlerts: 12,
      activeWorkers: 24,
      riskLevel: 'Medium'
    }
  })
})

app.get('/api/dashboard/charts', (req, res) => {
  res.json({ success: true, chartData: [] })
})

app.get('/api/predictions', (req, res) => {
  res.json({
    success: true,
    predictions: {
      delayProbability: 35,
      riskProbability: 42,
      estimatedCompletionDays: 28,
      confidence: 87
    }
  })
})

app.get('/api/settings', (req, res) => {
  res.json({
    success: true,
    settings: {
      projectName: 'Main Construction Site',
      location: 'Construction Area 1'
    }
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  })
})

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  🏗️  Construction AI Monitoring System  ║
║      Backend Server Running            ║
╚════════════════════════════════════════╝

📍 Server: http://localhost:${PORT}
📍 API Docs: http://localhost:${PORT}/api/docs
📍 Health Check: http://localhost:${PORT}/api/health

🚀 Ready to monitor construction sites!
  `)
})