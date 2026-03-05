import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: String,
  location: String,
  startDate: {
    type: Date,
    required: true
  },
  estimatedEndDate: {
    type: Date,
    required: true
  },
  actualEndDate: Date,
  status: {
    type: String,
    enum: ['Planning', 'Active', 'Paused', 'Completed'],
    default: 'Planning'
  },
  progressPercentage: {
    type: Number,
    default: 0,
    min: 0,
    max: 100
  },
  team: [{
    name: String,
    role: String,
    email: String
  }],
  safetyThresholds: {
    maxAllowedAlerts: { type: Number, default: 10 },
    minHelmetUsage: { type: Number, default: 95 }
  }
}, {
  timestamps: true
})

const Project = mongoose.model('Project', projectSchema)
export default Project