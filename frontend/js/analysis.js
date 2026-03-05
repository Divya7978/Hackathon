function getAnalysisPage() {
    const reports = storage.getReports();

    return `
        <div class="page active">
            <div class="page-header">
                <h1>Analysis Reports</h1>
                <p>View all saved image analysis reports and detailed safety assessments</p>
            </div>

            <div class="card">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div class="form-group">
                        <label>🔍 Search Reports</label>
                        <input type="text" id="searchInput" placeholder="Search by filename...">
                    </div>
                    <div class="form-group">
                        <label>⚠️ Filter by Risk Level</label>
                        <select id="riskFilter">
                            <option>All</option>
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                        </select>
                    </div>
                </div>
                <p style="font-size: 13px; color: #9ca3af;">
                    Total Reports: <strong style="color: #3b82f6;">${reports.length}</strong>
                </p>
            </div>

            <div id="reportsContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-top: 20px;"></div>
        </div>
    `;
}

function initAnalysis() {
    const reports = storage.getReports();
    displayReports(reports);

    document.getElementById('searchInput').addEventListener('input', filterReports);
    document.getElementById('riskFilter').addEventListener('change', filterReports);
}

function displayReports(reportsToShow) {
    const container = document.getElementById('reportsContainer');
    
    if (reportsToShow.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1;">
                <div style="text-align: center; color: #9ca3af; padding: 40px; background: rgba(255,255,255,0.02); border-radius: 8px;">
                    <p style="font-size: 48px; margin-bottom: 12px;">📊</p>
                    <p style="font-size: 16px;">No reports found</p>
                    <p style="font-size: 14px; margin-top: 8px;">Go to <strong>Upload & Monitor</strong> to upload images and generate reports.</p>
                </div>
            </div>
        `;
        return;
    }

    container.innerHTML = reportsToShow.map(report => {
        const riskColorMap = {
            'Low': { bg: 'rgba(16, 185, 129, 0.2)', text: '#10b981', icon: '✓' },
            'Medium': { bg: 'rgba(245, 158, 11, 0.2)', text: '#f59e0b', icon: '!' },
            'High': { bg: 'rgba(239, 68, 68, 0.2)', text: '#ef4444', icon: '✕' }
        };
        
        const riskStyle = riskColorMap[report.analysis.riskLevel];

        return `
            <div class="card" style="cursor: pointer; transition: all 0.3s;">
                <img src="${report.image}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 12px;">
                
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 12px;">
                    <div style="flex: 1;">
                        <p style="font-weight: 600; font-size: 14px; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${report.filename}</p>
                        <p style="font-size: 11px; color: #9ca3af;">${formatDate(report.uploadedAt)}</p>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; font-size: 13px;">
                    <div style="padding: 8px; background: rgba(59, 130, 246, 0.1); border-radius: 6px;">
                        <p style="color: #9ca3af; font-size: 11px;">Progress</p>
                        <p style="font-weight: 600; color: #3b82f6;">${report.analysis.constructionProgress}%</p>
                    </div>
                    <div style="padding: 8px; background: rgba(139, 92, 246, 0.1); border-radius: 6px;">
                        <p style="color: #9ca3af; font-size: 11px;">Workers</p>
                        <p style="font-weight: 600; color: #8b5cf6;">${report.analysis.workersDetected}</p>
                    </div>
                </div>

                <div style="padding: 8px; background: ${riskStyle.bg}; border-radius: 6px; margin-bottom: 12px; text-align: center;">
                    <p style="font-size: 11px; color: #9ca3af;">Risk Level</p>
                    <p style="font-weight: 600; color: ${riskStyle.text}; font-size: 14px;">
                        ${riskStyle.icon} ${report.analysis.riskLevel}
                    </p>
                </div>

                <div style="display: flex; gap: 8px;">
                    <button class="btn btn-primary" style="flex: 1; font-size: 12px; padding: 8px 12px;" onclick="viewDetailedReport(${report.id})">👁️ View</button>
                    <button class="btn btn-danger" style="flex: 1; font-size: 12px; padding: 8px 12px;" onclick="deleteReport(${report.id})">🗑️ Delete</button>
                </div>
            </div>
        `;
    }).join('');
}

function filterReports() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const riskLevel = document.getElementById('riskFilter').value;

    let filtered = storage.getReports();

    if (searchTerm) {
        filtered = filtered.filter(r => r.filename.toLowerCase().includes(searchTerm));
    }

    if (riskLevel !== 'All') {
        filtered = filtered.filter(r => r.analysis.riskLevel === riskLevel);
    }

    displayReports(filtered);
}

function viewDetailedReport(id) {
    const report = storage.getReportById(id);
    if (!report) {
        showToast('❌ Report not found', 'error');
        return;
    }

    const riskColorCode = report.analysis.riskLevel === 'Low' ? '#10b981' : 
                          report.analysis.riskLevel === 'Medium' ? '#f59e0b' : '#ef4444';

    const helmetCompliancePercent = Math.round((report.analysis.helmetDetected / report.analysis.workersDetected) * 100);

    const violationsHtml = report.analysis.safetyViolations.length > 0 ? `
        <div style="margin-top: 20px; padding: 16px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid #ef4444;">
            <p style="font-weight: 600; color: #ef4444; margin-bottom: 12px; font-size: 16px;">⚠️ Safety Violations Detected</p>
            <ul style="list-style: none; color: #fca5a5;">
                ${report.analysis.safetyViolations.map(v => `<li style="padding: 6px 0; font-size: 14px;">• ${v}</li>`).join('')}
            </ul>
        </div>
    ` : `
        <div style="margin-top: 20px; padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid #10b981;">
            <p style="font-weight: 600; color: #10b981; font-size: 16px;">✓ No Safety Violations Detected</p>
            <p style="color: #a7f3d0; font-size: 14px;">All safety parameters are within acceptable range.</p>
        </div>
    `;

    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 900px; max-height: 95vh; overflow-y: auto;">
            <div class="modal-header">
                <div>
                    <h2 style="margin-bottom: 4px;">📋 ${report.filename}</h2>
                    <p style="font-size: 12px; color: #9ca3af;">Uploaded: ${formatDate(report.uploadedAt)}</p>
                </div>
                <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
            </div>

            <!-- Full Size Image -->
            <div style="margin-bottom: 20px;">
                <h3 style="font-weight: 600; margin-bottom: 12px; font-size: 16px;">📸 Uploaded Image</h3>
                <img src="${report.image}" style="width: 100%; max-height: 500px; object-fit: cover; border-radius: 8px; border: 2px solid rgba(255,255,255,0.1);">
            </div>

            <!-- Analysis Summary -->
            <div style="margin-bottom: 20px;">
                <h3 style="font-weight: 600; margin-bottom: 12px; font-size: 16px;">📊 Analysis Summary</h3>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px;">
                    <div style="padding: 16px; background: rgba(59, 130, 246, 0.1); border-radius: 8px; border-left: 4px solid #3b82f6;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Construction Progress</p>
                        <p style="font-size: 32px; font-weight: bold; color: #3b82f6;">${report.analysis.constructionProgress}%</p>
                        <div style="width: 100%; height: 6px; background: rgba(255,255,255,0.1); border-radius: 3px; margin-top: 8px;">
                            <div style="width: ${report.analysis.constructionProgress}%; height: 100%; background: #3b82f6; border-radius: 3px;"></div>
                        </div>
                    </div>

                    <div style="padding: 16px; background: rgba(139, 92, 246, 0.1); border-radius: 8px; border-left: 4px solid #8b5cf6;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Overall Risk Level</p>
                        <p style="font-size: 32px; font-weight: bold; color: ${riskColorCode};">${report.analysis.riskLevel}</p>
                        <p style="font-size: 12px; color: #9ca3af; margin-top: 8px;">Analysis Confidence: ${report.analysis.confidence}%</p>
                    </div>
                </div>
            </div>

            <!-- Workers & Safety -->
            <div style="margin-bottom: 20px;">
                <h3 style="font-weight: 600; margin-bottom: 12px; font-size: 16px;">👥 Workers & Safety Compliance</h3>
                <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
                    <div style="padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid #10b981;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Total Workers</p>
                        <p style="font-size: 28px; font-weight: bold; color: #10b981;">${report.analysis.workersDetected}</p>
                    </div>

                    <div style="padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid #10b981;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">With Helmets</p>
                        <p style="font-size: 28px; font-weight: bold; color: #10b981;">${report.analysis.helmetDetected}</p>
                    </div>

                    <div style="padding: 16px; background: rgba(16, 185, 129, 0.1); border-radius: 8px; border-left: 4px solid #10b981;">
                        <p style="color: #9ca3af; font-size: 12px; margin-bottom: 8px;">Helmet Compliance</p>
                        <p style="font-size: 28px; font-weight: bold; color: #10b981;">${helmetCompliancePercent}%</p>
                    </div>
                </div>
            </div>

            <!-- Safety Violations -->
            ${violationsHtml}

            <!-- Report Info -->
            <div style="margin-top: 20px; padding: 12px; background: rgba(255,255,255,0.02); border-radius: 8px; border-left: 4px solid #3b82f6;">
                <p style="font-size: 12px; color: #9ca3af;">Report ID: <strong>${id}</strong></p>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">Project ID: <strong>${report.projectId || 'N/A'}</strong></p>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">Generated: <strong>${formatDate(report.uploadedAt)}</strong></p>
            </div>

            <!-- Action Buttons -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 20px;">
                <button class="btn btn-success btn-block" onclick="downloadReport(${id})">📥 Download Report</button>
                <button class="btn btn-secondary btn-block" onclick="this.closest('.modal').remove()">Close</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function deleteReport(id) {
    const confirmation = confirm('⚠️ Are you sure you want to delete this report? This action cannot be undone.');
    
    if (confirmation) {
        try {
            storage.deleteReport(id);
            showToast('✓ Report deleted successfully!', 'success');
            // Refresh the display
            setTimeout(() => {
                const reports = storage.getReports();
                displayReports(reports);
            }, 500);
        } catch (error) {
            showToast('❌ Error deleting report: ' + error.message, 'error');
        }
    }
}

function downloadReport(id) {
    const report = storage.getReportById(id);
    if (!report) {
        showToast('❌ Report not found', 'error');
        return;
    }

    const helmetCompliance = Math.round((report.analysis.helmetDetected / report.analysis.workersDetected) * 100);

    const reportText = `
╔═══════════════════════════════════════════════════════════╗
║    CONSTRUCTION SITE ANALYSIS REPORT                      ║
║    Generated by ConstructAI Safety Monitoring System       ║
╚═══════════════════════════════════════════════════════════╝

📋 REPORT INFORMATION
─────────────────────────────────────────────────────────────
Report ID:              ${id}
Report Name:            ${report.filename}
Project ID:             ${report.projectId || 'N/A'}
Generated:              ${formatDate(report.uploadedAt)}
Date:                   ${new Date(report.uploadedAt).toLocaleDateString()}
Time:                   ${new Date(report.uploadedAt).toLocaleTimeString()}

📈 CONSTRUCTION PROGRESS
─────────────────────────────────────────────────────────────
Progress Percentage:    ${report.analysis.constructionProgress}%
Status:                 ${report.analysis.constructionProgress > 75 ? 'Excellent' : report.analysis.constructionProgress > 50 ? 'Good' : 'In Progress'}

👥 WORKER SAFETY ANALYSIS
─────────────────────────────────────────────────────────────
Total Workers Detected: ${report.analysis.workersDetected}
Workers with Helmets:   ${report.analysis.helmetDetected}
Helmet Compliance Rate: ${helmetCompliance}%
Compliance Status:      ${helmetCompliance > 90 ? 'EXCELLENT ✓' : helmetCompliance > 80 ? 'GOOD ✓' : 'NEEDS ATTENTION !'}

🎯 RISK ASSESSMENT
─────────────────────────────────────────────────────────────
Overall Risk Level:     ${report.analysis.riskLevel}
Risk Status:            ${report.analysis.riskLevel === 'Low' ? '✓ SAFE' : report.analysis.riskLevel === 'Medium' ? '! MONITOR' : '✕ CRITICAL'}
Analysis Confidence:    ${report.analysis.confidence}%

⚠️  SAFETY VIOLATIONS DETECTED
─────────────────────────────────────────────────────────────
${report.analysis.safetyViolations.length === 0 ? 
    'No violations detected. All safety parameters are within acceptable range. ✓' : 
    report.analysis.safetyViolations.map((v, i) => `${i + 1}. ${v}`).join('\n')}

📝 RECOMMENDATIONS
─────────────────────────────────────────────────────────────
${getRecommendations(report.analysis)}

═════════════════════════════════════════════════════════════
Report generated by ConstructAI Safety Monitoring System
This report is confidential and for authorized use only.
═════════════════════════════════════════════════════════════
    `;

    const blob = new Blob([reportText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `construction_report_${id}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    showToast('✓ Report downloaded successfully!', 'success');
}

function getRecommendations(analysis) {
    const recommendations = [];
    
    if (analysis.riskLevel === 'High') {
        recommendations.push('• ✕ CRITICAL: Immediate action required');
        recommendations.push('• Increase safety personnel on site');
    }
    
    if (analysis.safetyViolations.length > 0) {
        recommendations.push('• Address all safety violations immediately');
        recommendations.push('• Conduct safety briefing with team');
    }
    
    if ((analysis.helmetDetected / analysis.workersDetected) < 0.9) {
        recommendations.push('• Enforce 100% helmet compliance');
        recommendations.push('• Inspect all PPE equipment');
    }
    
    if (analysis.constructionProgress < 50) {
        recommendations.push('• Assess project timeline');
        recommendations.push('• Review resource allocation');
    }
    
    if (recommendations.length === 0) {
        recommendations.push('• Continue current safety practices');
        recommendations.push('• Maintain high safety standards');
    }
    
    return recommendations.join('\n');
}