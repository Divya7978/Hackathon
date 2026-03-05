// Simulated AI Analysis - Replace with actual AI model integration
export const analyzeConstructionImage = async (imagePath) => {
  // Simulate AI analysis with realistic data
  const randomProgress = Math.floor(Math.random() * 40) + 50 // 50-90%
  const randomWorkers = Math.floor(Math.random() * 10) + 15 // 15-25
  const randomHelmets = Math.floor(randomWorkers * 0.85) // 85% helmet compliance

  const violations = []
  if (randomHelmets < randomWorkers) {
    violations.push(`Missing Helmet (${randomWorkers - randomHelmets})`)
  }

  if (Math.random() > 0.7) {
    violations.push(`Unsafe Distance (${Math.floor(Math.random() * 3) + 1})`)
  }

  const riskScore = (violations.length * 20 + (100 - randomProgress) * 0.3) / 100
  let riskLevel = 'Low'
  if (riskScore > 0.6) riskLevel = 'High'
  else if (riskScore > 0.3) riskLevel = 'Medium'

  return {
    helmetDetected: randomHelmets,
    safetyViolations: violations,
    workersDetected: randomWorkers,
    constructionProgress: randomProgress,
    riskLevel,
    confidence: Math.floor(Math.random() * 15) + 85 // 85-100%
  }
}

export const validateAnalysisResult = (result) => {
  return {
    helmetDetected: Number(result.helmetDetected) || 0,
    safetyViolations: Array.isArray(result.safetyViolations) ? result.safetyViolations : [],
    workersDetected: Number(result.workersDetected) || 0,
    constructionProgress: Math.min(100, Math.max(0, Number(result.constructionProgress) || 0)),
    riskLevel: ['Low', 'Medium', 'High'].includes(result.riskLevel) ? result.riskLevel : 'Medium',
    confidence: Math.min(100, Math.max(0, Number(result.confidence) || 0))
  }
}