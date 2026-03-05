function getDashboardPage() {
    const stats = storage.getStats();
    const chartData = storage.getChartData();
    const reports = storage.getReports();

    return `
        <div class="page active">
            <div class="page-header">
                <h1>📊 Dashboard</h1>
                <p>Construction Site Monitoring & Real-time Analysis</p>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 8px;">Last updated: ${formatDate(stats.lastUpdated)}</p>
            </div>

            <!-- Stats Cards with Live Data -->
            <div class="grid grid-4">
                <div class="stat-card blue">
                    <div class="stat-info">
                        <h3>Construction Progress</h3>
                        <div class="value">${stats.totalProgress}%</div>
                        <div class="trend" style="color: ${stats.totalProgress > 50 ? '#10b981' : '#f59e0b'}">
                            ${stats.totalProgress > 50 ? '↑' : '↓'} ${Math.abs(stats.totalProgress - 50)}% from baseline
                        </div>
                    </div>
                    <div class="stat-icon">📈</div>
                </div>

                <div class="stat-card red">
                    <div class="stat-info">
                        <h3>Safety Alerts</h3>
                        <div class="value">${stats.safetyAlerts}</div>
                        <div class="unit">Total Violations</div>
                        <div class="trend" style="color: ${stats.safetyAlerts > 10 ? '#ef4444' : '#10b981'}">
                            ${stats.safetyAlerts > 10 ? '⚠️ High' : '✓ Safe'}
                        </div>
                    </div>
                    <div class="stat-icon">⚠️</div>
                </div>

                <div class="stat-card green">
                    <div class="stat-info">
                        <h3>Active Workers</h3>
                        <div class="value">${stats.activeWorkers}</div>
                        <div class="unit">Average Count</div>
                        <div class="trend" style="color: #10b981;">
                            👥 On Site
                        </div>
                    </div>
                    <div class="stat-icon">👥</div>
                </div>

                <div class="stat-card orange">
                    <div class="stat-info">
                        <h3>Risk Level</h3>
                        <div class="value" style="color: ${stats.riskLevel === 'Low' ? '#10b981' : stats.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444'};">${stats.riskLevel}</div>
                        <div class="unit">Current Status</div>
                        <div class="trend" style="color: ${stats.riskLevel === 'Low' ? '#10b981' : stats.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444'};">
                            ${stats.riskLevel === 'Low' ? '✓ Safe' : stats.riskLevel === 'Medium' ? '! Monitor' : '✕ Critical'}
                        </div>
                    </div>
                    <div class="stat-icon">🎯</div>
                </div>
            </div>

            <!-- Latest Analysis Card -->
            ${reports.length > 0 ? getLatestAnalysisCard(reports[0]) : getNoAnalysisCard()}

            <!-- Charts Section -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
                <!-- Progress Chart -->
                <div class="card">
                    <h3 style="margin-bottom: 16px; font-weight: 600;">📈 Construction Progress Trend</h3>
                    <div style="height: 400px; width: 100%;">
                        <canvas id="progressChart"></canvas>
                    </div>
                </div>

                <!-- Alerts Chart -->
                <div class="card">
                    <h3 style="margin-bottom: 16px; font-weight: 600;">⚠️ Safety Violations Trend</h3>
                    <div style="height: 400px; width: 100%;">
                        <canvas id="alertsChart"></canvas>
                    </div>
                </div>
            </div>

            <!-- Workers Chart -->
            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 16px; font-weight: 600;">👥 Workers Detection Trend</h3>
                <div style="height: 350px; width: 100%;">
                    <canvas id="workersChart"></canvas>
                </div>
            </div>

            <!-- Project Summary -->
            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 16px; font-weight: 600;">📊 Project Summary</h3>
                <div class="grid grid-4">
                    <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; border-left: 4px solid #3b82f6;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Total Reports</p>
                        <p style="font-size: 28px; font-weight: bold; color: #3b82f6;">${storage.getProjectStats().totalReports}</p>
                    </div>
                    <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 8px; border-left: 4px solid #8b5cf6;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Avg Progress</p>
                        <p style="font-size: 28px; font-weight: bold; color: #8b5cf6;">${storage.getProjectStats().avgProgress}%</p>
                    </div>
                    <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid #ef4444;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Total Violations</p>
                        <p style="font-size: 28px; font-weight: bold; color: #ef4444;">${storage.getProjectStats().totalViolations}</p>
                    </div>
                    <div style="padding: 16px; background: rgba(245, 158, 11, 0.1); border-radius: 8px; border-left: 4px solid #f59e0b;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">High Risk</p>
                        <p style="font-size: 28px; font-weight: bold; color: #f59e0b;">${storage.getProjectStats().highRiskCount}</p>
                    </div>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 16px; font-weight: 600;">🔔 Recent Uploads & Analysis</h3>
                <div id="activityFeed">
                    ${getRecentActivity()}
                </div>
            </div>
        </div>
    `;
}

function getLatestAnalysisCard(report) {
    const riskColorMap = {
        'Low': { bg: '#10b981', lightBg: 'rgba(16, 185, 129, 0.1)' },
        'Medium': { bg: '#f59e0b', lightBg: 'rgba(245, 158, 11, 0.1)' },
        'High': { bg: '#ef4444', lightBg: 'rgba(239, 68, 68, 0.1)' }
    };

    const riskColor = riskColorMap[report.analysis.riskLevel];
    const helmetCompliance = Math.round((report.analysis.helmetDetected / report.analysis.workersDetected) * 100);
    const timeAgo = getTimeAgo(new Date(report.uploadedAt));

    return `
        <div class="card" style="margin-top: 20px; background: linear-gradient(135deg, ${riskColor.lightBg} 0%, rgba(255,255,255,0.02) 100%); border: 2px solid ${riskColor.bg};">
            <div style="display: flex; gap: 20px; align-items: flex-start;">
                <!-- Latest Image Thumbnail -->
                <div style="flex-shrink: 0;">
                    <img src="${report.image}" style="width: 150px; height: 150px; object-fit: cover; border-radius: 8px; border: 2px solid ${riskColor.bg};">
                    <p style="text-align: center; font-size: 11px; color: #9ca3af; margin-top: 6px;">${timeAgo}</p>
                </div>

                <!-- Analysis Details -->
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                        <div>
                            <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 4px;">📋 Latest Analysis: ${report.filename}</h3>
                            <p style="font-size: 12px; color: #9ca3af;">Analyzed on ${formatDate(report.uploadedAt)}</p>
                        </div>
                        <span style="padding: 8px 16px; background: ${riskColor.bg}; color: white; border-radius: 20px; font-weight: 600; font-size: 14px;">
                            ${report.analysis.riskLevel} Risk
                        </span>
                    </div>

                    <!-- Analysis Metrics Grid -->
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 12px;">
                        <div style="padding: 12px; background: rgba(59, 130, 246, 0.2); border-radius: 8px;">
                            <p style="font-size: 11px; color: #9ca3af; margin-bottom: 4px;">Progress</p>
                            <p style="font-size: 20px; font-weight: bold; color: #3b82f6;">${report.analysis.constructionProgress}%</p>
                        </div>
                        <div style="padding: 12px; background: rgba(16, 185, 129, 0.2); border-radius: 8px;">
                            <p style="font-size: 11px; color: #9ca3af; margin-bottom: 4px;">Helmet Compliance</p>
                            <p style="font-size: 20px; font-weight: bold; color: #10b981;">${helmetCompliance}%</p>
                        </div>
                        <div style="padding: 12px; background: rgba(139, 92, 246, 0.2); border-radius: 8px;">
                            <p style="font-size: 11px; color: #9ca3af; margin-bottom: 4px;">Workers</p>
                            <p style="font-size: 20px; font-weight: bold; color: #8b5cf6;">${report.analysis.workersDetected}</p>
                        </div>
                        <div style="padding: 12px; background: rgba(245, 158, 11, 0.2); border-radius: 8px;">
                            <p style="font-size: 11px; color: #9ca3af; margin-bottom: 4px;">Confidence</p>
                            <p style="font-size: 20px; font-weight: bold; color: #f59e0b;">${report.analysis.confidence}%</p>
                        </div>
                    </div>

                    <!-- Worker & Helmet Details -->
                    <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 12px;">
                        <div style="padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; border-left: 4px solid #3b82f6;">
                            <p style="font-size: 12px; color: #9ca3af; margin-bottom: 6px;">Worker Detection</p>
                            <p style="font-size: 16px; font-weight: bold; color: #f1f5f9;">
                                ${report.analysis.helmetDetected} of ${report.analysis.workersDetected} with helmets
                            </p>
                        </div>
                        <div style="padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; border-left: 4px solid ${riskColor.bg};">
                            <p style="font-size: 12px; color: #9ca3af; margin-bottom: 6px;">Safety Status</p>
                            <p style="font-size: 16px; font-weight: bold; color: ${riskColor.bg};">
                                ${report.analysis.safetyViolations.length > 0 ? report.analysis.safetyViolations.length + ' Violations Found' : 'No Violations ✓'}
                            </p>
                        </div>
                    </div>

                    <!-- Safety Violations Summary -->
                    ${report.analysis.safetyViolations.length > 0 ? `
                        <div style="padding: 12px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid #ef4444; margin-bottom: 12px;">
                            <p style="font-size: 12px; font-weight: 600; color: #ef4444; margin-bottom: 6px;">⚠️ Violations Detected:</p>
                            <ul style="list-style: none; font-size: 12px; color: #fca5a5;">
                                ${report.analysis.safetyViolations.slice(0, 3).map(v => `<li>• ${v}</li>`).join('')}
                                ${report.analysis.safetyViolations.length > 3 ? `<li>• and ${report.analysis.safetyViolations.length - 3} more...</li>` : ''}
                            </ul>
                        </div>
                    ` : `
                        <div style="padding: 12px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid #10b981; margin-bottom: 12px;">
                            <p style="font-size: 12px; font-weight: 600; color: #10b981;">✓ All Safety Parameters Normal</p>
                            <p style="font-size: 11px; color: #a7f3d0;">No safety violations detected in this analysis.</p>
                        </div>
                    `}

                    <!-- Action Button -->
                    <button class="btn btn-primary" onclick="app.loadPage('analysis')" style="font-size: 12px; padding: 8px 16px;">
                        👁️ View Full Report in Analysis Tab
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getNoAnalysisCard() {
    return `
        <div class="card" style="margin-top: 20px; background: rgba(139, 92, 246, 0.1); border: 2px dashed #8b5cf6; text-align: center; padding: 40px;">
            <p style="font-size: 48px; margin-bottom: 12px;">📸</p>
            <h3 style="font-size: 18px; font-weight: bold; margin-bottom: 8px;">No Analysis Yet</h3>
            <p style="color: #9ca3af; margin-bottom: 16px;">Get started by uploading a construction site image</p>
            <button class="btn btn-primary" onclick="app.loadPage('upload')" style="font-size: 14px;">
                🚀 Go to Upload & Monitor
            </button>
        </div>
    `;
}

function getRecentActivity() {
    const reports = storage.getReports().slice(0, 10);

    if (reports.length === 0) {
        return `
            <div style="text-align: center; padding: 20px; color: #9ca3af;">
                <p>📊 No analysis data yet</p>
                <p style="font-size: 12px; margin-top: 8px;">Upload images to see activity here</p>
            </div>
        `;
    }

    return reports.map((report, index) => {
        const riskColorMap = {
            'Low': { color: '#10b981', icon: '✓', bg: 'rgba(16, 185, 129, 0.1)' },
            'Medium': { color: '#f59e0b', icon: '!', bg: 'rgba(245, 158, 11, 0.1)' },
            'High': { color: '#ef4444', icon: '✕', bg: 'rgba(239, 68, 68, 0.1)' }
        };

        const riskStyle = riskColorMap[report.analysis.riskLevel];
        const timeAgo = getTimeAgo(new Date(report.uploadedAt));
        const helmetCompliance = Math.round((report.analysis.helmetDetected / report.analysis.workersDetected) * 100);

        return `
            <div style="display: flex; gap: 12px; padding: 12px; background: ${riskStyle.bg}; border-radius: 8px; margin-bottom: 12px; border-left: 4px solid ${riskStyle.color};">
                <span style="color: ${riskStyle.color}; font-size: 20px; font-weight: bold; min-width: 24px;">${riskStyle.icon}</span>
                <div style="flex: 1;">
                    <div style="display: flex; justify-content: space-between; align-items: start;">
                        <div>
                            <p style="font-weight: 500; margin-bottom: 4px;">📋 ${report.filename}</p>
                            <p style="font-size: 12px; color: #9ca3af;">${timeAgo}</p>
                        </div>
                        <span style="font-size: 12px; font-weight: 600; color: ${riskStyle.color};">${report.analysis.riskLevel} Risk</span>
                    </div>
                    <div style="display: flex; gap: 16px; margin-top: 6px; font-size: 12px;">
                        <span>📈 Progress: <strong>${report.analysis.constructionProgress}%</strong></span>
                        <span>👥 Workers: <strong>${report.analysis.workersDetected}</strong></span>
                        <span>🛡️ Helmets: <strong>${helmetCompliance}%</strong></span>
                        <span>⚠️ Violations: <strong>${report.analysis.safetyViolations.length}</strong></span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    let interval = seconds / 31536000;

    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return Math.floor(seconds) + " seconds ago";
}

function initDashboard() {
    if (typeof Chart === 'undefined') {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
        script.onload = createCharts;
        document.head.appendChild(script);
    } else {
        createCharts();
    }
}

function createCharts() {
    const chartData = storage.getChartData();

    // Progress Chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'line',
            data: {
                labels: chartData.map(d => d.name),
                datasets: [{
                    label: 'Progress %',
                    data: chartData.map(d => d.progress),
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff',
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f1f5f9', font: { size: 14, weight: 'bold' } }
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    }
                }
            }
        });
    }

    // Alerts Chart
    const alertsCtx = document.getElementById('alertsChart');
    if (alertsCtx) {
        new Chart(alertsCtx, {
            type: 'bar',
            data: {
                labels: chartData.map(d => d.name),
                datasets: [{
                    label: 'Safety Violations',
                    data: chartData.map(d => d.alerts),
                    backgroundColor: '#8b5cf6',
                    borderColor: '#8b5cf6',
                    borderWidth: 0,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f1f5f9', font: { size: 14, weight: 'bold' } }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    }
                }
            }
        });
    }

    // Workers Chart
    const workersCtx = document.getElementById('workersChart');
    if (workersCtx) {
        new Chart(workersCtx, {
            type: 'line',
            data: {
                labels: chartData.map(d => d.name),
                datasets: [{
                    label: 'Workers Detected',
                    data: chartData.map(d => d.workers),
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f1f5f9', font: { size: 14, weight: 'bold' } }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af', font: { size: 12 } }
                    }
                }
            }
        });
    }
}