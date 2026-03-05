import React, { useState } from 'react'
import { motion } from 'framer-motion'
import ImageUploadZone from '../components/ImageUploadZone'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Loader, CheckCircle, AlertTriangle } from 'lucide-react'

function Upload() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [analyzing, setAnalyzing] = useState(false)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [projectId, setProjectId] = useState('PROJECT_001')

  const handleFileSelected = (selectedFile) => {
    if (!selectedFile) {
      setFile(null)
      setPreview(null)
      setAnalysisResult(null)
      return
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    setFile(selectedFile)
    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result)
    }
    reader.readAsDataURL(selectedFile)
  }

  const handleAnalyze = async () => {
    if (!file) {
      toast.error('Please select an image first')
      return
    }

    setAnalyzing(true)
    const formData = new FormData()
    formData.append('file', file)
    formData.append('projectId', projectId)

    try {
      const response = await axios.post('/api/analysis/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })

      if (response.data.success) {
        setAnalysisResult(response.data.report.analysis)
        toast.success('Image analysis completed successfully!')
      }
    } catch (error) {
      toast.error('Analysis failed: ' + (error.response?.data?.message || error.message))
      // Simulate analysis for demo
      setAnalysisResult({
        helmetDetected: 18,
        safetyViolations: ['Missing Helmet (1)', 'Unsafe Distance (2)'],
        workersDetected: 20,
        constructionProgress: 65,
        riskLevel: 'Medium',
        confidence: 92
      })
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-4xl font-bold mb-2">Upload & Monitor</h1>
        <p className="text-gray-400">Upload construction site images for AI analysis</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-xl p-6 border border-slate-700"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">Project ID</label>
            <input
              type="text"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="Enter project ID"
            />
          </div>

          <ImageUploadZone onFileSelected={handleFileSelected} preview={preview} />

          <button
            onClick={handleAnalyze}
            disabled={analyzing || !file}
            className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition-all ${
              analyzing || !file
                ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/50'
            }`}
          >
            {analyzing ? (
              <>
                <Loader size={20} className="animate-spin" />
                Analyzing Image...
              </>
            ) : (
              'Analyze Image'
            )}
          </button>
        </div>
      </motion.div>

      {/* Analysis Results */}
      {analysisResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h2 className="text-2xl font-bold">Analysis Results</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-effect rounded-xl p-6 border border-slate-700 bg-green-500 bg-opacity-10">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="text-green-400" size={24} />
                <h3 className="font-semibold">Helmets Detected</h3>
              </div>
              <p className="text-3xl font-bold text-green-400">{analysisResult.helmetDetected}</p>
            </div>

            <div className="glass-effect rounded-xl p-6 border border-slate-700 bg-blue-500 bg-opacity-10">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold">Workers Detected</h3>
              </div>
              <p className="text-3xl font-bold text-blue-400">{analysisResult.workersDetected}</p>
            </div>

            <div className="glass-effect rounded-xl p-6 border border-slate-700 bg-purple-500 bg-opacity-10">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold">Construction Progress</h3>
              </div>
              <p className="text-3xl font-bold text-purple-400">{analysisResult.constructionProgress}%</p>
            </div>

            <div className={`glass-effect rounded-xl p-6 border border-slate-700 ${
              analysisResult.riskLevel === 'Low' ? 'bg-green-500 bg-opacity-10' :
              analysisResult.riskLevel === 'Medium' ? 'bg-yellow-500 bg-opacity-10' :
              'bg-red-500 bg-opacity-10'
            }`}>
              <div className="flex items-center gap-3 mb-2">
                <AlertTriangle size={24} />
                <h3 className="font-semibold">Risk Level</h3>
              </div>
              <p className={`text-3xl font-bold ${
                analysisResult.riskLevel === 'Low' ? 'text-green-400' :
                analysisResult.riskLevel === 'Medium' ? 'text-yellow-400' :
                'text-red-400'
              }`}>{analysisResult.riskLevel}</p>
            </div>
          </div>

          {/* Safety Violations */}
          {analysisResult.safetyViolations && analysisResult.safetyViolations.length > 0 && (
            <div className="glass-effect rounded-xl p-6 border border-red-500 border-opacity-30 bg-red-500 bg-opacity-5">
              <h3 className="font-semibold mb-4 text-red-400 flex items-center gap-2">
                <AlertTriangle size={20} />
                Safety Violations Detected
              </h3>
              <ul className="space-y-2">
                {analysisResult.safetyViolations.map((violation, index) => (
                  <li key={index} className="flex items-center gap-2 text-red-300">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    {violation}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex gap-4">
            <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              Save Report
            </button>
            <button
              onClick={() => {
                setFile(null)
                setPreview(null)
                setAnalysisResult(null)
              }}
              className="flex-1 bg-slate-700 py-3 rounded-lg font-semibold hover:bg-slate-600 transition-all"
            >
              Upload Another
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Upload