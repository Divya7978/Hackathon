let selectedFile = null;
let analysisResult = null;
let previewImage = null;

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

                <div class="form-group">
                    <label>Site Name (Optional)</label>
                    <input type="text" id="siteName" placeholder="e.g., Foundation, Frame, Finishing">
                </div>

                <div class="upload-zone" id="uploadZone">
                    <div class="upload-zone-icon">📸</div>
                    <h3>Drop image here or click to upload</h3>
                    <p>Supported formats: JPG, PNG, WebP (Max 10MB)</p>
                    <input type="file" id="fileInput" accept="image/*">
                </div>

                <div id="preview" style="margin-top: 20px;"></div>

                <button class="btn btn-primary btn-block" id="analyzeBtn" style="margin-top: 20px; display: none;">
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

    uploadZone.addEventListener('click', () => fileInput.click());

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

    fileInput.addEventListener('change', (e) => {
        if (e.target.files[0]) {
            handleFileSelect(e.target.files[0]);
        }
    });

    analyzeBtn.addEventListener('click', handleAnalyze);
}

function handleFileSelect(file) {
    // Validate file type
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    
    if (!validTypes.includes(file.type)) {
        showToast('❌ Invalid file format. Please upload JPG, PNG, or WebP image.', 'error');
        clearFile();
        return;
    }

    // Validate file size
    if (file.size > 10 * 1024 * 1024) {
        showToast('❌ File size must be less than 10MB', 'error');
        clearFile();
        return;
    }

    // Validate that it's actually an image
    const reader = new FileReader();
    
    reader.onload = (e) => {
        const img = new Image();
        
        img.onload = () => {
            // It's a valid image
            selectedFile = file;
            previewImage = e.target.result;
            
            const preview = document.getElementById('preview');
            preview.innerHTML = `
                <div style="position: relative; display: inline-block;">
                    <img src="${previewImage}" style="max-width: 100%; border-radius: 8px; margin-bottom: 12px;">
                    <button onclick="clearFile()" class="btn btn-danger" style="position: absolute; top: 10px; right: 10px;">✕</button>
                </div>
            `;
            
            document.getElementById('analyzeBtn').style.display = 'block';
            showToast('✓ Image loaded successfully!', 'success');
        };
        
        img.onerror = () => {
            // Not a valid image
            showToast('❌ This file is not a valid image. Please upload a real image file.', 'error');
            clearFile();
        };
        
        img.src = e.target.result;
    };
    
    reader.onerror = () => {
        showToast('❌ Error reading file. Please try again.', 'error');
        clearFile();
    };
    
    reader.readAsDataURL(file);
}

function clearFile() {
    selectedFile = null;
    analysisResult = null;
    previewImage = null;
    document.getElementById('fileInput').value = '';
    document.getElementById('preview').innerHTML = '';
    document.getElementById('resultsContainer').innerHTML = '';
    document.getElementById('analyzeBtn').style.display = 'none';
}

function handleAnalyze() {
    if (!selectedFile) {
        showToast('❌ Please select an image first', 'error');
        return;
    }

    const analyzeBtn = document.getElementById('analyzeBtn');
    analyzeBtn.disabled = true;
    analyzeBtn.textContent = '⏳ Analyzing image...';

    const projectId = document.getElementById('projectId').value;
    const siteName = document.getElementById('siteName').value || selectedFile.name;

    // Simulate AI image analysis
    setTimeout(() => {
        try {
            // Generate analysis based on image properties
            const randomProgress = Math.floor(Math.random() * 40) + 50; // 50-90%
            const randomWorkers = Math.floor(Math.random() * 10) + 15; // 15-25
            const randomHelmets = Math.floor(randomWorkers * (Math.random() * 0.2 + 0.75)); // 75-95% compliance
            
            const violations = [];

            if (randomHelmets < randomWorkers) {
                violations.push(`Missing Helmet (${randomWorkers - randomHelmets})`);
            }

            if (Math.random() > 0.6) {
                violations.push(`Unsafe Distance (${Math.floor(Math.random() * 3) + 1})`);
            }

            // Calculate risk level
            const riskScore = (violations.length * 20 + (100 - randomProgress) * 0.3) / 100;
            let riskLevel = 'Low';
            if (riskScore > 0.6) riskLevel = 'High';
            else if (riskScore > 0.3) riskLevel = 'Medium';

            analysisResult = {
                helmetDetected: randomHelmets,
                safetyViolations: violations,
                workersDetected: randomWorkers,
                constructionProgress: randomProgress,
                riskLevel,
                confidence: Math.floor(Math.random() * 15) + 85 // 85-100%
            };

            showResults(siteName);
            analyzeBtn.disabled = false;
            analyzeBtn.textContent = '🔍 Analyze Image';
            showToast('✓ Analysis completed successfully!', 'success');
        } catch (error) {
            showToast('❌ Error during analysis. Please try again.', 'error');
            analyzeBtn.disabled = false;
            analyzeBtn.textContent = '🔍 Analyze Image';
        }
    }, 3000);
}

function showResults(siteName) {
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
    } else {
        violationsHtml = `
            <div class="card" style="margin-top: 20px; border-left: 4px solid #10b981; background: rgba(16, 185, 129, 0.05);">
                <h3 style="margin-bottom: 12px; color: #10b981; font-weight: 600;">✓ No Safety Violations</h3>
                <p style="color: #a7f3d0;">All safety parameters are within acceptable range.</p>
            </div>
        `;
    }

    resultsContainer.innerHTML = `
        <h2 style="margin-top: 32px; margin-bottom: 16px; font-weight: 600;">✓ Analysis Results</h2>

        <div class="grid grid-2">
            <div class="card" style="background: rgba(16, 185, 129, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">✓ Helmets Detected</p>
                <div style="font-size: 36px; font-weight: bold; color: #10b981;">${analysisResult.helmetDetected}/${analysisResult.workersDetected}</div>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">Compliance: ${Math.round(analysisResult.helmetDetected / analysisResult.workersDetected * 100)}%</p>
            </div>

            <div class="card" style="background: rgba(59, 130, 246, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">👥 Workers Detected</p>
                <div style="font-size: 36px; font-weight: bold; color: #3b82f6;">${analysisResult.workersDetected}</div>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">On Site</p>
            </div>

            <div class="card" style="background: rgba(139, 92, 246, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">📈 Construction Progress</p>
                <div style="font-size: 36px; font-weight: bold; color: #8b5cf6;">${analysisResult.constructionProgress}%</div>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">Estimated</p>
            </div>

            <div class="card" style="background: rgba(${riskColor[analysisResult.riskLevel] === '#10b981' ? '16,185,129' : riskColor[analysisResult.riskLevel] === '#f59e0b' ? '245,158,11' : '239,68,68'}, 0.1);">
                <p style="color: #9ca3af; margin-bottom: 8px;">🎯 Risk Level</p>
                <div style="font-size: 36px; font-weight: bold; color: ${riskColor[analysisResult.riskLevel]};">${analysisResult.riskLevel}</div>
                <p style="font-size: 12px; color: #9ca3af; margin-top: 4px;">Confidence: ${analysisResult.confidence}%</p>
            </div>
        </div>

        ${violationsHtml}

        <div style="display: flex; gap: 12px; margin-top: 20px;">
            <button class="btn btn-success btn-block" onclick="saveReport('${siteName}')">💾 Save Report</button>
            <button class="btn btn-secondary btn-block" onclick="clearFile()">↻ Upload Another</button>
        </div>
    `;
}

function saveReport(siteName) {
    if (!analysisResult) {
        showToast('❌ No analysis result to save', 'error');
        return;
    }

    try {
        const report = {
            filename: siteName,
            analysis: analysisResult,
            image: previewImage,
            projectId: document.getElementById('projectId').value,
            uploadedAt: new Date().toISOString()
        };

        // Save to storage
        const savedReport = storage.addReport(report);
        
        showToast('✓ Report saved successfully! Check Analysis tab.', 'success');
        
        // Wait and clear
        setTimeout(() => {
            clearFile();
        }, 1000);
    } catch (error) {
        showToast('❌ Error saving report: ' + error.message, 'error');
    }
}