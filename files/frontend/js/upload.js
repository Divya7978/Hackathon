let selectedFile = null;
let analysisResult = null;

function getUploadPage() {
    return `
        <div class="page active">
            <div class="page-header">
                <h1>Upload & Monitor</h1>
                <p>Upload construction site images for AI analysis</p>
            </div>

            <div class="card">
                <div class="form-group">
                    <label>Project ID</label>
                    <input type="text" id="projectId" value="PROJECT_001" placeholder="Enter project ID">
                </div>

                <div class="upload-zone" id="uploadZone">
                    <div class="upload-zone-icon">📸</div>
                    <h3>Drop image here or click to upload</h3>
                    <p>Supported formats: JPG, PNG, WebP (Max 10MB)</p>
                    <input type="file" id="fileInput" accept="image/*">
                </div>

                <div id="preview" style="margin-top: 20px;"></div>

                <button class="btn btn-primary btn-block" id="analyzeBtn" style="margin-top: 20px;">
                    🔍 Analyze Image
                </button>
            </div>

            <div id="resultsContainer"></div>
        </div>
    `;
}

function initUpload() {
    const uploadZone = document.getElementById('uploadZone');
    const fileInput = document.getElementById('fileInput');
    const analyzeBtn = document.getElementById('analyzeBtn');

    // Click to upload
    uploadZone.addEventListener('click', () => fileInput.click());

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadZone.classList.add('drag-over');
    });

    uploadZone.addEventListener('dragleave', () => {
        uploadZone.classList.remove('drag-over');
    });

    uploadZone.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadZone.classList.remove('drag-over');
        if (e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
        }
    });

    // Analyze button
    analyzeBtn.addEventListener('click', handleAnalyze);
}

function handleFileSelect(file) {
    if (file.size > 10 * 1024 * 1024) {
        showToast('File size must be less than 10MB', 'error');
        return;
    }

    selectedFile = file;
    const reader = new FileReader();
    reader.onload = (e) => {
        const preview = document.getElementById('preview');
        preview.innerHTML = `
            <div style="position: relative; display: inline-block;">
                <img src="${e.target.result}" style="max-width: 100%; border-radius: 8px; margin-bottom: 12px;">
                <button onclick="clearFile()" class="btn btn-danger" style="position: absolute; top: 10px; right: 10px;">✕</button>
            </div>
        `;
    };
    reader.readAsDataURL(file);
}

function clearFile() {
    selectedFile = null;
    analysisResult = null;
    document.getElementById('fileInput').value = '';
    document.getElementById('preview').innerHTML = '';
    document.getElementById('resultsContainer').innerHTML = '';
}

async function handleAnalyze() {
    if (!selectedFile) {
        showToast('Please select an image first', 'error');
        return;
    }

    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = '⏳ Analyzing...';

    // Simulate AI analysis
    setTimeout(() => {
        analysisResult = {
            helmetDetected: 18,
            safetyViolations: ['Missing Helmet (1)', 'Unsafe Distance (2)'],
            workersDetected: 20,
            constructionProgress: 65,
            riskLevel: 'Medium',
            confidence: 92
        };

        showResults();
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = '🔍 Analyze Image';
        showToast('Image analysis completed successfully!', 'success');
    }, 2000);
}

function showResults() {
    const resultsContainer = document.getElementById('resultsContainer');
    const riskColor = {
        'Low': '#10b981',
        'Medium': '#f59e0b',
        'High': '#ef4444'
    };

    let violationsHtml = '';
    if (analysisResult.safetyViolations.length > 0) {
        violationsHtml = `
            <div class="card" style="margin-top: 20px; border-left: 4px solid #ef4444; background: rgba(239, 68, 68, 0.05);">
                <h3 style="margin-bottom: 12px; color: #ef4444; font-weight: 600;">⚠️ Safety Violations Detected</h3>
                <ul style="list-style: none;">
                    ${analysisResult.safetyViolations.map(v => `<li style="padding: 6px 0; color: #fca5a5;">• ${v}</li>`).join('')}
                </ul>
            </div>
        `;
    }

    resultsContainer.innerHTML = `
        <h2 style="margin-top: 32px; margin-bottom: 16px; font-weight: 600;">Analysis Results</h2>

        <div class="grid grid-2">
            <div class="card" style="background: rgba(16, 185, 129, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">✓ Helmets Detected</p>
                <div style="font-size: 36px; font-weight: bold; color: #10b981;">${analysisResult.helmetDetected}</div>
            </div>

            <div class="card" style="background: rgba(59, 130, 246, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">👥 Workers Detected</p>
                <div style="font-size: 36px; font-weight: bold; color: #3b82f6;">${analysisResult.workersDetected}</div>
            </div>

            <div class="card" style="background: rgba(139, 92, 246, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">📈 Construction Progress</p>
                <div style="font-size: 36px; font-weight: bold; color: #8b5cf6;">${analysisResult.constructionProgress}%</div>
            </div>

            <div class="card" style="background: rgba(${riskColor[analysisResult.riskLevel] === '#10b981' ? '16,185,129' : riskColor[analysisResult.riskLevel] === '#f59e0b' ? '245,158,11' : '239,68,68'}, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">🎯 Risk Level</p>
                <div style="font-size: 36px; font-weight: bold; color: ${riskColor[analysisResult.riskLevel]};">${analysisResult.riskLevel}</div>
            </div>
        </div>

        ${violationsHtml}

        <div style="display: flex; gap: 12px; margin-top: 20px;">
            <button class="btn btn-success btn-block" onclick="saveReport()">💾 Save Report</button>
            <button class="btn btn-secondary btn-block" onclick="clearFile()">↻ Upload Another</button>
        </div>
    `;
}

function saveReport() {
    showToast('Report saved successfully!', 'success');
}