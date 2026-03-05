function getReportsPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>Reports</h1>
                <p>Generate and download construction reports</p>
            </div>

            <div class="card">
                <h3 style="margin-bottom: 20px; font-weight: 600;">Generate Report</h3>

                <div class="grid grid-3">
                    <div class="form-group">
                        <label>Report Type</label>
                        <select id="reportType">
                            <option value="all">All Data</option>
                            <option value="safety">Safety Only</option>
                            <option value="progress">Progress Only</option>
                        </select>
                    </div>

                    <div class="form-group">
                        <label>Start Date</label>
                        <input type="date" id="startDate">
                    </div>

                    <div class="form-group">
                        <label>End Date</label>
                        <input type="date" id="endDate">
                    </div>
                </div>

                <button class="btn btn-primary btn-block" id="generateBtn">📊 Generate Report</button>
            </div>

            <div id="reportResult"></div>
        </div>
    `;
}

function initReports() {
    document.getElementById('generateBtn').addEventListener('click', generateReport);
}

function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;

    if (!startDate || !endDate) {
        showToast('Please select date range', 'error');
        return;
    }

    const btn = document.getElementById('generateBtn');
    btn.disabled = true;
    btn.textContent = '⏳ Generating...';

    setTimeout(() => {
        const report = {
            generatedAt: new Date(),
            type: reportType,
            period: { startDate, endDate },
            summary: {
                totalReports: 45,
                avgProgress: 65.5,
                totalViolations: 28,
                highRiskCount: 12,
                avgWorkers: 22
            }
        };

        displayReportResult(report);
        btn.disabled = false;
        btn.textContent = '📊 Generate Report';
        showToast('Report generated successfully!', 'success');
    }, 2000);
}

function displayReportResult(report) {
    const resultDiv = document.getElementById('reportResult');
    resultDiv.innerHTML = `
        <div class="card" style="margin-top: 20px;">
            <div style="display: flex; gap: 16px; margin-bottom: 16px; align-items: center;">
                <span style="font-size: 40px;">📄</span>
                <div>
                    <h3 style="font-weight: 600;">Construction Report</h3>
                    <p style="font-size: 13px; color: #9ca3af;">Generated ${formatDate(report.generatedAt)}</p>
                </div>
            </div>

            <div style="background: rgba(255,255,255,0.02); padding: 12px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #3b82f6;">
                <p><strong>Period:</strong> ${report.period.startDate} to ${report.period.endDate}</p>
                <p><strong>Type:</strong> ${report.type.toUpperCase()}</p>
            </div>

            <div class="grid grid-3">
                <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; text-align: center;">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Total Reports</p>
                    <p style="font-size: 28px; font-weight: bold; color: #3b82f6;">${report.summary.totalReports}</p>
                </div>

                <div style="padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; text-align: center;">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Avg Progress</p>
                    <p style="font-size: 28px; font-weight: bold; color: #10b981;">${report.summary.avgProgress}%</p>
                </div>

                <div style="padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; text-align: center;">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Safety Violations</p>
                    <p style="font-size: 28px; font-weight: bold; color: #ef4444;">${report.summary.totalViolations}</p>
                </div>
            </div>

            <button class="btn btn-success btn-block" style="margin-top: 16px;">📥 Download as PDF</button>
        </div>
    `;
}