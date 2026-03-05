function getDashboardPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>Dashboard</h1>
                <p>Construction Site Monitoring & Analysis</p>
            </div>

            <!-- Stats Cards -->
            <div class="grid grid-4">
                <div class="stat-card blue">
                    <div class="stat-info">
                        <h3>Construction Progress</h3>
                        <div class="value">65%</div>
                        <div class="trend up">↑ 5% from last week</div>
                    </div>
                    <div class="stat-icon">📈</div>
                </div>

                <div class="stat-card red">
                    <div class="stat-info">
                        <h3>Safety Alerts</h3>
                        <div class="value">12</div>
                        <div class="unit">Active Alerts</div>
                        <div class="trend down">↓ 2% from last week</div>
                    </div>
                    <div class="stat-icon">⚠️</div>
                </div>

                <div class="stat-card green">
                    <div class="stat-info">
                        <h3>Active Workers</h3>
                        <div class="value">24</div>
                        <div class="unit">On Site</div>
                        <div class="trend up">↑ 3% from last week</div>
                    </div>
                    <div class="stat-icon">👥</div>
                </div>

                <div class="stat-card orange">
                    <div class="stat-info">
                        <h3>Risk Level</h3>
                        <div class="value">Medium</div>
                        <div class="unit">Current Status</div>
                    </div>
                    <div class="stat-icon">🎯</div>
                </div>
            </div>

            <!-- Charts -->
            <div class="grid grid-2">
                <div class="card">
                    <h3 style="margin-bottom: 16px; font-weight: 600;">Progress Trend</h3>
                    <canvas id="progressChart"></canvas>
                </div>

                <div class="card">
                    <h3 style="margin-bottom: 16px; font-weight: 600;">Safety Alerts Trend</h3>
                    <canvas id="alertsChart"></canvas>
                </div>
            </div>

            <!-- Recent Activity -->
            <div class="card" style="margin-top: 20px;">
                <h3 style="margin-bottom: 16px; font-weight: 600;">Recent Activity</h3>
                <div style="space-y: 12px;">
                    <div style="display: flex; gap: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; margin-bottom: 12px;">
                        <span style="color: #10b981; font-size: 20px;">✓</span>
                        <div>
                            <p style="font-weight: 500;">Worker Safety Check Completed</p>
                            <p style="font-size: 12px; color: #9ca3af;">2 hours ago</p>
                        </div>
                    </div>

                    <div style="display: flex; gap: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; margin-bottom: 12px;">
                        <span style="color: #f59e0b; font-size: 20px;">!</span>
                        <div>
                            <p style="font-weight: 500;">Safety Alert: Missing Helmet Detected</p>
                            <p style="font-size: 12px; color: #9ca3af;">4 hours ago</p>
                        </div>
                    </div>

                    <div style="display: flex; gap: 12px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                        <span style="color: #3b82f6; font-size: 20px;">📊</span>
                        <div>
                            <p style="font-weight: 500;">Progress Report Generated</p>
                            <p style="font-size: 12px; color: #9ca3af;">6 hours ago</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initDashboard() {
    // Load Chart.js from CDN if not already loaded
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
    // Progress Chart
    const progressCtx = document.getElementById('progressChart');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Progress %',
                    data: [10, 20, 35, 50, 65, 78],
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#3b82f6',
                    pointBorderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f1f5f9' }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af' }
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
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
                datasets: [{
                    label: 'Alerts',
                    data: [5, 8, 10, 12, 12, 10],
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
                        labels: { color: '#f1f5f9' }
                    }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af' }
                    },
                    x: {
                        grid: { color: 'rgba(255, 255, 255, 0.1)' },
                        ticks: { color: '#9ca3af' }
                    }
                }
            }
        });
    }
}