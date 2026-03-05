// ==================== MAIN APP CONTROLLER ====================

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.sidebarOpen = true;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadPage('dashboard');
    }

    setupEventListeners() {
        // Sidebar toggle
        document.getElementById('toggleSidebar').addEventListener('click', () => {
            this.toggleSidebar();
        });

        // Navigation items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const page = item.getAttribute('data-page');
                this.loadPage(page);
            });
        });
    }

    toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
        this.sidebarOpen = !this.sidebarOpen;
    }

    loadPage(pageName) {
        // Update active nav item
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        this.currentPage = pageName;

        // Load page content based on name
        const mainContent = document.getElementById('mainContent');
        
        switch(pageName) {
            case 'dashboard':
                mainContent.innerHTML = getDashboardPage();
                initDashboard();
                break;
            case 'upload':
                mainContent.innerHTML = getUploadPage();
                initUpload();
                break;
            case 'analysis':
                mainContent.innerHTML = getAnalysisPage();
                initAnalysis();
                break;
            case 'reports':
                mainContent.innerHTML = getReportsPage();
                initReports();
                break;
            case 'predictions':
                mainContent.innerHTML = getPredictionsPage();
                initPredictions();
                break;
            case 'settings':
                mainContent.innerHTML = getSettingsPage();
                initSettings();
                break;
            default:
                mainContent.innerHTML = getDashboardPage();
                initDashboard();
        }
    }
}

// ==================== UTILITY FUNCTIONS ====================

function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ℹ'
    };

    toast.innerHTML = `
        <span>${icons[type]}</span>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function apiCall(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };

    if (data && (method === 'POST' || method === 'PUT')) {
        options.body = JSON.stringify(data);
    }

    return fetch(`http://localhost:5000/api${endpoint}`, options)
        .then(res => res.json())
        .catch(err => {
            console.error('API Error:', err);
            return { success: false, message: 'API Connection Error' };
        });
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new App();
});