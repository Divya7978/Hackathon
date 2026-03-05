export const generatePredictions = (historicalData) => {
  const recentReports = historicalData.slice(-10)
  
  if (recentReports.length === 0) {
    return {
      delayProbability: 0,
      riskProbability: 50,
      estimatedCompletionDays: 30,
      confidence: 0
    }
  }

  // Calculate average progress
  const avgProgress = recentReports.reduce((sum, r) => sum + r.analysis.constructionProgress, 0) / recentReports.length
  
  // Calculate trend
  const trend = recentReports[recentReports.length - 1].analysis.constructionProgress - recentReports[0].analysis.constructionProgress
  const daysElapsed = recentReports.length
  const dailyProgress = trend / Math.max(daysElapsed, 1)

  // Calculate predictions
  const remainingProgress = 100 - avgProgress
  const estimatedDays = dailyProgress > 0 ? Math.ceil(remainingProgress / dailyProgress) : 30

  const delayProbability = dailyProgress < 1.5 ? Math.min(100, (2 - dailyProgress) * 50) : 0
  
  const avgRisk = recentReports.reduce((sum, r) => {
    const riskValue = r.analysis.riskLevel === 'High' ? 3 : r.analysis.riskLevel === 'Medium' ? 2 : 1
    return sum + riskValue
  }, 0) / recentReports.length

  const riskProbability = (avgRisk / 3) * 100

  return {
    delayProbability: Math.round(delayProbability),
    riskProbability: Math.round(riskProbability),
    estimatedCompletionDays: estimatedDays,
    confidence: Math.min(100, recentReports.length * 10),
    trend: dailyProgress.toFixed(2),
    recommendation: getRecommendation(delayProbability, riskProbability)
  }
}

const getRecommendation = (delayProb, riskProb) => {
  if (delayProb > 70 || riskProb > 70) {
    return 'Immediate action required. Increase resources or review timeline.'
  } else if (delayProb > 40 || riskProb > 50) {
    return 'Monitor progress closely. Consider preventive measures.'
  } else {
    return 'Project on track. Continue current pace.'
  }
}