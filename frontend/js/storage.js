class DataStorage {
    constructor() {
        this.storageKey = 'constructionAI_data';
        this.initializeStorage();
    }

    initializeStorage() {
        try {
            if (!localStorage.getItem(this.storageKey)) {
                const initialData = {
                    reports: [],
                    stats: {
                        totalProgress: 0,
                        safetyAlerts: 0,
                        activeWorkers: 0,
                        riskLevel: 'Low',
                        lastUpdated: new Date()
                    },
                    projectStats: {
                        totalReports: 0,
                        avgProgress: 0,
                        totalViolations: 0,
                        highRiskCount: 0,
                        avgWorkers: 0
                    }
                };
                localStorage.setItem(this.storageKey, JSON.stringify(initialData));
            }
        } catch (error) {
            console.error('Storage initialization error:', error);
        }
    }

    getAllData() {
        try {
            const data = JSON.parse(localStorage.getItem(this.storageKey));
            return data || this.getEmptyData();
        } catch (error) {
            console.error('Error reading storage:', error);
            return this.getEmptyData();
        }
    }

    getEmptyData() {
        return {
            reports: [],
            stats: {
                totalProgress: 0,
                safetyAlerts: 0,
                activeWorkers: 0,
                riskLevel: 'Low',
                lastUpdated: new Date()
            },
            projectStats: {
                totalReports: 0,
                avgProgress: 0,
                totalViolations: 0,
                highRiskCount: 0,
                avgWorkers: 0
            }
        };
    }

    addReport(report) {
        try {
            if (!report || !report.analysis) {
                throw new Error('Invalid report format');
            }

            const data = this.getAllData();
            const newReport = {
                id: Date.now(),
                ...report,
                uploadedAt: report.uploadedAt || new Date().toISOString(),
                image: report.image
            };
            data.reports.unshift(newReport);
            this.updateStats();
            localStorage.setItem(this.storageKey, JSON.stringify(data));
            return newReport;
        } catch (error) {
            console.error('Error adding report:', error);
            throw error;
        }
    }

    getReports() {
        try {
            const data = this.getAllData();
            return data.reports || [];
        } catch (error) {
            console.error('Error getting reports:', error);
            return [];
        }
    }

    getReportById(id) {
        try {
            const data = this.getAllData();
            return data.reports.find(r => r.id === id);
        } catch (error) {
            console.error('Error getting report by ID:', error);
            return null;
        }
    }

    deleteReport(id) {
        try {
            const data = this.getAllData();
            data.reports = data.reports.filter(r => r.id !== id);
            this.updateStats();
            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (error) {
            console.error('Error deleting report:', error);
            throw error;
        }
    }

    updateStats() {
        try {
            const data = this.getAllData();
            const reports = data.reports;

            if (reports.length === 0) {
                data.stats = {
                    totalProgress: 0,
                    safetyAlerts: 0,
                    activeWorkers: 0,
                    riskLevel: 'Low',
                    lastUpdated: new Date()
                };
                data.projectStats = {
                    totalReports: 0,
                    avgProgress: 0,
                    totalViolations: 0,
                    highRiskCount: 0,
                    avgWorkers: 0
                };
            } else {
                const latest = reports[0];
                const totalViolations = reports.reduce((sum, r) => sum + r.analysis.safetyViolations.length, 0);
                const avgProgress = reports.reduce((sum, r) => sum + r.analysis.constructionProgress, 0) / reports.length;
                const avgWorkers = Math.round(reports.reduce((sum, r) => sum + r.analysis.workersDetected, 0) / reports.length);
                const highRiskCount = reports.filter(r => r.analysis.riskLevel === 'High').length;

                let overallRisk = 'Low';
                if (highRiskCount > 0 || totalViolations > 20) {
                    overallRisk = 'High';
                } else if (totalViolations > 10) {
                    overallRisk = 'Medium';
                }

                data.stats = {
                    totalProgress: Math.round(latest.analysis.constructionProgress),
                    safetyAlerts: totalViolations,
                    activeWorkers: avgWorkers,
                    riskLevel: overallRisk,
                    lastUpdated: new Date()
                };

                data.projectStats = {
                    totalReports: reports.length,
                    avgProgress: avgProgress.toFixed(1),
                    totalViolations,
                    highRiskCount,
                    avgWorkers
                };
            }

            localStorage.setItem(this.storageKey, JSON.stringify(data));
        } catch (error) {
            console.error('Error updating stats:', error);
        }
    }

    getStats() {
        try {
            const data = this.getAllData();
            return data.stats;
        } catch (error) {
            console.error('Error getting stats:', error);
            return {
                totalProgress: 0,
                safetyAlerts: 0,
                activeWorkers: 0,
                riskLevel: 'Low',
                lastUpdated: new Date()
            };
        }
    }

    getProjectStats() {
        try {
            const data = this.getAllData();
            return data.projectStats;
        } catch (error) {
            console.error('Error getting project stats:', error);
            return {
                totalReports: 0,
                avgProgress: 0,
                totalViolations: 0,
                highRiskCount: 0,
                avgWorkers: 0
            };
        }
    }

    getChartData() {
        try {
            const reports = this.getReports().slice(0, 10).reverse();
            return reports.map((r, i) => ({
                name: `Report ${i + 1}`,
                progress: r.analysis.constructionProgress,
                alerts: r.analysis.safetyViolations.length,
                workers: r.analysis.workersDetected
            }));
        } catch (error) {
            console.error('Error getting chart data:', error);
            return [];
        }
    }
}

const storage = new DataStorage();