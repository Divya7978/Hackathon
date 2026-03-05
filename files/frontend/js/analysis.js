let reports = [
    {
        id: 1,
        filename: 'construction-site-001.jpg',
        uploadedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        analysis: {
            helmetDetected: 18,
            workersDetected: 20,
            constructionProgress: 65,
            riskLevel: 'Medium',
            safetyViolations: ['Missing Helmet (1)']
        },
        image: 'https://via.placeholder.com/400x300?text=Construction+1'
    },
    {
        id: 2,
        filename: 'construction-site-002.jpg',
        uploadedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
        analysis: {
            helmetDetected: 22,
            workersDetected: 22,
            constructionProgress: 62,
            riskLevel: 'Low',
            safetyViolations: []
        },
        image: 'https://via.placeholder.com/400x300?text=Construction+2'
    },
    {
        id: 3,
        filename: 'construction-site-003.jpg',
        uploadedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
        analysis: {
            helmetDetected: 15,
            workersDetected: 18,
            constructionProgress: 58,
            riskLevel: 'High',
            safetyViolations: ['Missing Helmet (3)', 'Unsafe Distance (2)']
        },
        image: 'https://via.placeholder.com/400x300?text=Construction+3'
    }
];

function getAnalysisPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>Analysis Reports</h1>
                <p>View all image analysis reports and safety assessments</p>
            </div>

            <div class="card">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px;">
                    <div class="form-group">
                        <label>Search Reports</label>
                        <input type="text" id="searchInput" placeholder="Search by filename...">
                    </div>
                    <div class="form-group">
                        <label>Risk Level</label>
                        <select id="riskFilter">
                            <option>All</option>
                            <option>Low</option>
                            <option>Medium</option>
                            <option>High</option>
                        </select>
                    </div>
                </div>
            </div>

            <div id="reportsContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; margin-top: 20px;"></div>
        </div>
    `;
}

function initAnalysis() {
    document.getElementById('searchInput').addEventListener('input', filterReports);
    document.getElementById('riskFilter').addEventListener('change', filterReports);
    displayReports(reports);
}

function displayReports(reportsToShow) {
    const container = document.getElementById('reportsContainer');
    
    if (reportsToShow.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #9ca3af;">No reports found</p>';
        return;
    }

    container.innerHTML = reportsToShow.map(report => `
        <div class="card">
            <img src="${report.image}" style="width: 100%; height: 180px; object-fit: cover; border-radius: 8px; margin-bottom: 12px;">
            <p style="font-weight: 600; font-size: 14px; margin-bottom: 4px;">${report.filename}</p>
            <p style="font-size: 12px; color: #9ca3af; margin-bottom: 12px;">${formatDate(report.uploadedAt)}</p>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; font-size: 13px;">
                <div>
                    <p style="color: #9ca3af;">Workers</p>
                    <p style="font-weight: 600; color: #3b82f6;">${report.analysis.workersDetected}</p>
                </div>
                <div>
                    <p style="color: #9ca3af;">Progress</p>
                    <p style="font-weight: 600; color: #8b5cf6;">${report.analysis.constructionProgress}%</p>
                </div>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <span style="font-size: 12px; color: #9ca3af;">Risk:</span>
                <span class="btn btn-${report.analysis.riskLevel.toLowerCase()}" style="padding: 4px 12px; font-size: 11px;">
                    ${report.analysis.riskLevel}
                </span>
            </div>

            <div style="display: flex; gap: 8px;">
                <button class="btn btn-primary" style="flex: 1;" onclick="viewReport(${report.id})">👁️ View</button>
                <button class="btn btn-danger" style="flex: 1;" onclick="deleteReport(${report.id})">🗑️ Delete</button>
            </div>
        </div>
    `).join('');
}

function filterReports() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const riskLevel = document.getElementById('riskFilter').value;

    let filtered = reports;

    if (searchTerm) {
        filtered = filtered.filter(r => r.filename.toLowerCase().includes(searchTerm));
    }

    if (riskLevel !== 'All') {
        filtered = filtered.filter(r => r.analysis.riskLevel === riskLevel);
    }

    displayReports(filtered);
}

function viewReport(id) {
    const report = reports.find(r => r.id === id);
    if (!report) return;

    const violationsHtml = report.analysis.safetyViolations.length > 0 ? `
        <div style="margin-top: 16px; padding: 12px; background: rgba(239, 68, 68, 0.1); border-radius: 8px; border-left: 4px solid #ef4444;">
            <p style="font-weight: 600; color: #ef4444; margin-bottom: 8px;">Safety Violations</p>
            <ul style="list-style: none; color: #fca5a5;">
                ${report.analysis.safetyViolations.map(v => `<li>• ${v}</li>`).join('')}
            </ul>
        </div>
    ` : '';

    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${report.filename}</h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
            </div>

            <img src="${report.image}" style="width: 100%; border-radius: 8px; margin-bottom: 16px;">

            <div class="grid grid-2">
                <div class="card">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Helmets Detected</p>
                    <p style="font-size: 28px; font-weight: bold; color: #10b981;">${report.analysis.helmetDetected}</p>
                </div>
                <div class="card">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Workers</p>
                    <p style="font-size: 28px; font-weight: bold; color: #3b82f6;">${report.analysis.workersDetected}</p>
                </div>
                <div class="card">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Progress</p>
                    <p style="font-size: 28px; font-weight: bold; color: #8b5cf6;">${report.analysis.constructionProgress}%</p>
                </div>
                <div class="card">
                    <p style="color: #9ca3af; margin-bottom: 8px;">Risk Level</p>
                    <p style="font-size: 28px; font-weight: bold; color: ${['Low', 'Medium', 'High'].indexOf(report.analysis.riskLevel) === 0 ? '#10b981' : ['Low', 'Medium', 'High'].indexOf(report.analysis.riskLevel) === 1 ? '#f59e0b' : '#ef4444'};">${report.analysis.riskLevel}</p>
                </div>
            </div>

            ${violationsHtml}
        </div>
    `;

    document.body.appendChild(modal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

function deleteReport(id) {
    if (confirm('Are you sure you want to delete this report?')) {
        reports = reports.filter(r => r.id !== id);
        filterReports();
        showToast('Report deleted successfully', 'success');
    }
}