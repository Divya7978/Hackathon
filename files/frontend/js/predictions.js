function getPredictionsPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>AI Predictions</h1>
                <p>Predictive analytics for your construction project</p>
            </div>

            <div class="grid grid-3">
                <div class="card" style="background: rgba(245, 158, 11, 0.1);">
                    <div style="display: flex; gap: 12px; margin-bottom: 12px; align-items: center;">
                        <span style="font-size: 28px;">⚠️</span>
                        <h3 style="font-weight: 600;">Delay Probability</h3>
                    </div>
                    <p style="font-size: 32px; font-weight: bold; color: #f59e0b;">35%</p>
                    <p style="font-size: 12px; color: #9ca3af; margin-top: 8px;">Chance of project delay</p>
                </div>

                <div class="card" style="background: rgba(239, 68, 68, 0.1);">
                    <div style="display: flex; gap: 12px; margin-bottom: 12px; align-items: center;">
                        <span style="font-size: 28px;">🎯</span>
                        <h3 style="font-weight: 600;">Risk Probability</h3>
                    </div>
                    <p style="font-size: 32px; font-weight: bold; color: #ef4444;">42%</p>
                    <p style="font-size: 12px; color: #9ca3af; margin-top: 8px;">Safety risk likelihood</p>
                </div>

                <div class="card" style="background: rgba(16, 185, 129, 0.1);">
                    <div style="display: flex; gap: 12px; margin-bottom: 12px; align-items: center;">
                        <span style="font-size: 28px;">📅</span>
                        <h3 style="font-weight: 600;">Est. Completion</h3>
                    </div>
                    <p style="font-size: 32px; font-weight: bold; color: #10b981;">28</p>
                    <p style="font-size: 12px; color: #9ca3af; margin-top: 8px;">Days remaining</p>
                </div>
            </div>

            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 16px; font-weight: 600;">🤖 AI Recommendation</h3>
                <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; border-left: 4px solid #3b82f6;">
                    <p style="color: #93c5fd; font-size: 14px;">Project on track. Continue