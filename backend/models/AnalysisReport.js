import mongoose from 'mongoose'

const analysisReportSchema = new mongoose.Schema({
  projectId: {
    type: String,
    required: true,
    index: true
  },
  filename: {
    type: String,
    required: true
  },
  imageUrl: {
    type: String,
    required: true
  },
  uploadedAt: {
    type: Date,
    default: Date.now
  },
  analysis: {
    helmetDetected: {
      type: Number,
      default: 0
    },
    safetyViolations: [{
      type: String
    }],
    workersDetected: {
      type: Number,
      default: 0
    },
    constructionProgress: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    },
    riskLevel: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium'
    },
    confidence: {
      type: Number,
      default: 0,
      min: 0,
      max: 100
    }
  },
  metadata: {
    fileSize: Number,
    mimeType: String,
    uploadedBy: String
  }
}, {
  timestamps: true
})

const AnalysisReport = mongoose.model('AnalysisReport', analysisReportSchema)
export default AnalysisReport