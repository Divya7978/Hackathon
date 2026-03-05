import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText } from 'lucide-react'
import toast from 'react-hot-toast'

function Reports() {
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [reportType, setReportType] = useState('all')
  const [generating, setGenerating] = useState(false)
  const [generatedReport, setGeneratedReport] = useState(null)

  const handleGenerateReport = async () => {
    if (!dateRange.start || !dateRange.end) {
      toast.error('Please select date range')
      return
    }

    setGenerating(true)
    setTimeout(() => {
      const report = {
        id: Date.now(),
        generatedAt: new Date(),
        type: reportType,
        period: dateRange,
        summary: {
          totalReports: 45,
          avgProgress: 65.5,
          totalViolations: 28,
          highRiskCount: 12,
          avgWorkers: 22
        }
      }
      setGeneratedReport(report)
      setGenerating(false)
      toast.success('Report generated successfully!')
    }, 2000)
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Reports</h1>
        <p className="text-gray-400">Generate and download construction reports</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-xl p-6 border border-slate-700 space-y-4"
      >
        <h3 className="text-lg font-semibold">Generate Report</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Report Type</label>
            <select
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="all">All Data</option>
              <option value="safety">Safety Only</option>
              <option value="progress">Progress Only</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Start Date</label>
            <input
              type="date"
              value={dateRange.start}
              onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">End Date</label>
            <input
              type="date"
              value={dateRange.end}
              onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <button
          onClick={handleGenerateReport}
          disabled={generating}
          className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
            generating
              ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/50'
          }`}
        >
          {generating ? 'Generating...' : 'Generate Report'}
        </button>
      </motion.div>

      {generatedReport && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-xl p-6 border border-slate-700 space-y-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText size={32} className="text-blue-400" />
              <div>
                <h3 className="text-xl font-semibold">Construction Report</h3>
                <p className="text-sm text-gray-400">Generated {new Date(generatedReport.generatedAt).toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-800 rounded-lg p-4 space-y-2">
            <p><strong>Period:</strong> {generatedReport.period.start} to {generatedReport.period.end}</p>
            <p><strong>Type:</strong> {generatedReport.type.charAt(0).toUpperCase() + generatedReport.type.slice(1)}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm">Total Reports</p>
              <p className="text-3xl font-bold text-blue-400">{generatedReport.summary.totalReports}</p>
            </div>
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm">Avg Progress</p>
              <p className="text-3xl font-bold text-green-400">{generatedReport.summary.avgProgress}%</p>
            </div>
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-gray-400 text-sm">Safety Violations</p>
              <p className="text-3xl font-bold text-red-400">{generatedReport.summary.totalViolations}</p>
            </div>
          </div>

          <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-green-500/50 transition-all">
            <Download size={20} />
            Download as PDF
          </button>
        </motion.div>
      )}
    </div>
  )
}

export default Reports