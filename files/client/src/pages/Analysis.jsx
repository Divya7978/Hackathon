import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Trash2, Eye, Download, Search } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

function Analysis() {
  const [reports, setReports] = useState([])
  const [filteredReports, setFilteredReports] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedReport, setSelectedReport] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [riskFilter, setRiskFilter] = useState('All')

  useEffect(() => {
    fetchReports()
  }, [])

  useEffect(() => {
    filterReports()
  }, [reports, searchTerm, riskFilter])

  const fetchReports = async () => {
    try {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setReports([
          {
            _id: '1',
            filename: 'construction-site-001.jpg',
            uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
            analysis: {
              helmetDetected: 18,
              workersDetected: 20,
              constructionProgress: 65,
              riskLevel: 'Medium',
              safetyViolations: ['Missing Helmet (1)']
            },
            imageUrl: 'https://via.placeholder.com/400x300?text=Construction+Site+1'
          },
          {
            _id: '2',
            filename: 'construction-site-002.jpg',
            uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
            analysis: {
              helmetDetected: 22,
              workersDetected: 22,
              constructionProgress: 62,
              riskLevel: 'Low',
              safetyViolations: []
            },
            imageUrl: 'https://via.placeholder.com/400x300?text=Construction+Site+2'
          },
          {
            _id: '3',
            filename: 'construction-site-003.jpg',
            uploadedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
            analysis: {
              helmetDetected: 15,
              workersDetected: 18,
              constructionProgress: 58,
              riskLevel: 'High',
              safetyViolations: ['Missing Helmet (3)', 'Unsafe Distance (2)']
            },
            imageUrl: 'https://via.placeholder.com/400x300?text=Construction+Site+3'
          }
        ])
        setLoading(false)
      }, 500)
    } catch (error) {
      toast.error('Failed to fetch reports')
      setLoading(false)
    }
  }

  const filterReports = () => {
    let filtered = reports

    if (searchTerm) {
      filtered = filtered.filter(report =>
        report.filename.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (riskFilter !== 'All') {
      filtered = filtered.filter(report =>
        report.analysis.riskLevel === riskFilter
      )
    }

    setFilteredReports(filtered)
  }

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/analysis/reports/${id}`)
      setReports(reports.filter(r => r._id !== id))
      toast.success('Report deleted successfully')
    } catch (error) {
      toast.error('Failed to delete report')
      // For demo, just remove from local state
      setReports(reports.filter(r => r._id !== id))
    }
  }

  const getRiskColor = (level) => {
    switch (level) {
      case 'Low':
        return 'text-green-400 bg-green-400 bg-opacity-10'
      case 'Medium':
        return 'text-yellow-400 bg-yellow-400 bg-opacity-10'
      case 'High':
        return 'text-red-400 bg-red-400 bg-opacity-10'
      default:
        return 'text-gray-400 bg-gray-400 bg-opacity-10'
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Analysis Reports</h1>
        <p className="text-gray-400">View all image analysis reports and safety assessments</p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-xl p-6 border border-slate-700 space-y-4"
      >
        <div className="flex gap-4 flex-col md:flex-row">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Search Reports</label>
            <div className="relative">
              <Search size={20} className="absolute left-3 top-3 text-gray-400" />
              <input
                type="text"
                placeholder="Search by filename..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Risk Level</label>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option>All</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
        </div>
        <p className="text-sm text-gray-400">Found {filteredReports.length} report(s)</p>
      </motion.div>

      {/* Reports Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">No reports found</p>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredReports.map((report) => (
            <motion.div
              key={report._id}
              whileHover={{ scale: 1.05, y: -10 }}
              className="glass-effect rounded-xl overflow-hidden border border-slate-700 hover:border-blue-500 transition-all cursor-pointer"
              onClick={() => setSelectedReport(report)}
            >
              <img
                src={report.imageUrl}
                alt={report.filename}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 space-y-3">
                <div>
                  <p className="font-semibold truncate">{report.filename}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(report.uploadedAt).toLocaleString()}
                  </p>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Workers:</span>
                    <span className="font-semibold">{report.analysis.workersDetected}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Progress:</span>
                    <span className="font-semibold">{report.analysis.constructionProgress}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">Risk:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getRiskColor(report.analysis.riskLevel)}`}>
                      {report.analysis.riskLevel}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t border-slate-600">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelectedReport(report)
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors text-sm"
                  >
                    <Eye size={16} />
                    View
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDelete(report._id)
                    }}
                    className="flex-1 flex items-center justify-center gap-2 py-2 bg-red-600 hover:bg-red-700 rounded-lg transition-colors text-sm"
                  >
                    <Trash2 size={16} />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Detail Modal */}
      {selectedReport && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedReport(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-slate-800 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-700"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 space-y-4">
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-bold">{selectedReport.filename}</h2>
                <button
                  onClick={() => setSelectedReport(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>

              <img
                src={selectedReport.imageUrl}
                alt={selectedReport.filename}
                className="w-full rounded-lg"
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-effect p-4 rounded-lg border border-slate-700">
                  <p className="text-gray-400 text-sm">Helmets Detected</p>
                  <p className="text-3xl font-bold text-green-400">{selectedReport.analysis.helmetDetected}</p>
                </div>
                <div className="glass-effect p-4 rounded-lg border border-slate-700">
                  <p className="text-gray-400 text-sm">Workers</p>
                  <p className="text-3xl font-bold text-blue-400">{selectedReport.analysis.workersDetected}</p>
                </div>
                <div className="glass-effect p-4 rounded-lg border border-slate-700">
                  <p className="text-gray-400 text-sm">Progress</p>
                  <p className="text-3xl font-bold text-purple-400">{selectedReport.analysis.constructionProgress}%</p>
                </div>
                <div className={`glass-effect p-4 rounded-lg border border-slate-700 ${getRiskColor(selectedReport.analysis.riskLevel)}`}>
                  <p className="text-sm">Risk Level</p>
                  <p className="text-3xl font-bold">{selectedReport.analysis.riskLevel}</p>
                </div>
              </div>

              {selectedReport.analysis.safetyViolations?.length > 0 && (
                <div className="glass-effect p-4 rounded-lg border border-red-500 border-opacity-30">
                  <h3 className="font-semibold mb-2 text-red-400">Safety Violations</h3>
                  <ul className="space-y-1 text-red-300 text-sm">
                    {selectedReport.analysis.safetyViolations.map((v, i) => (
                      <li key={i}>• {v}</li>
                    ))}
                  </ul>
                </div>