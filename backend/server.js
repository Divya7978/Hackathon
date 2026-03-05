import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 5000

app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server running', timestamp: new Date() })
})

// Placeholder API endpoints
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

app.get('/api/analysis/reports', (req, res) => {
    res.json({ success: true, reports: [] })
})

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║  🏗️  Construction AI - Backend Server  ║
║         Running Successfully           ║
╚════════════════════════════════════════╝

📍 Server: http://localhost:5000
🚀 Ready!
    `)
})