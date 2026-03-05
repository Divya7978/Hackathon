let app; // Global app instance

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
        document.getElementById('toggleSidebar').addEventListener('click', () => {
            this.toggleSidebar();
        });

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
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        
        const navItem = document.querySelector(`[data-page="${pageName}"]`);
        if (navItem) {
            navItem.classList.add('active');
        }

        this.currentPage = pageName;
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
            case 'settings':
                mainContent.innerHTML = getSettingsPage();
                initSettings();
                break;
            default:
                mainContent.innerHTML = getDashboardPage();
                initDashboard();
        }
        
        // Scroll to top
        mainContent.scrollTop = 0;
    }
}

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
    if (typeof date === 'string') {
        date = new Date(date);
    }
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

document.addEventListener('DOMContentLoaded', () => {
    app = new App();
});