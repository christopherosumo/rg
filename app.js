// Initialize
let reports = JSON.parse(localStorage.getItem('dcrReports') || '[]');
let customFieldCounter = 0;

// Set current date on page load
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('currentDate').textContent = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Set default date to today
    document.getElementById('reportDate').valueAsDate = new Date();

    // Load reports list
    loadReportsList();
});

// Tab switching
function switchTab(tabName) {
    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');

    if (tabName === 'reports') {
        loadReportsList();
    }
}

// Custom Fields Management
function addCustomField() {
    customFieldCounter++;
    const container = document.getElementById('customFieldsContainer');
    const fieldDiv = document.createElement('div');
    fieldDiv.className = 'dynamic-field';
    fieldDiv.id = `customField${customFieldCounter}`;
    fieldDiv.innerHTML = `
        <div class="form-group">
            <label class="form-label">Field Name</label>
            <input type="text" class="form-input custom-field-name" placeholder="Enter field name">
        </div>
        <div class="form-group">
            <label class="form-label">Field Value</label>
            <input type="text" class="form-input custom-field-value" placeholder="Enter value">
        </div>
        <div class="field-actions">
            <button type="button" class="btn btn-secondary btn-small" onclick="removeCustomField(${customFieldCounter})">Remove</button>
        </div>
    `;
    container.appendChild(fieldDiv);
}

function removeCustomField(id) {
    const field = document.getElementById(`customField${id}`);
    if (field) {
        field.remove();
    }
}

// Form submission
document.getElementById('dailyForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const customFields = {};
    document.querySelectorAll('.dynamic-field').forEach(field => {
        const name = field.querySelector('.custom-field-name').value;
        const value = field.querySelector('.custom-field-value').value;
        if (name && value) {
            customFields[name] = value;
        }
    });

    const report = {
        id: Date.now(),
        date: document.getElementById('reportDate').value,
        project: document.getElementById('project').value,
        weather: {
            condition: document.getElementById('weatherCondition').value,
            temperature: parseFloat(document.getElementById('temperature').value) || 0
        },
        workforce: {
            totalWorkers: parseInt(document.getElementById('totalWorkers').value) || 0,
            laborHours: parseFloat(document.getElementById('laborHours').value) || 0
        },
        equipment: {
            description: document.getElementById('equipment').value,
            hours: parseFloat(document.getElementById('equipmentHours').value) || 0
        },
        activities: {
            workCompleted: document.getElementById('workCompleted').value,
            progress: parseInt(document.getElementById('progress').value) || 0
        },
        materials: document.getElementById('materials').value,
        safety: {
            incidents: parseInt(document.getElementById('incidents').value) || 0,
            inspections: parseInt(document.getElementById('inspections').value) || 0,
            notes: document.getElementById('safetyNotes').value
        },
        delays: document.getElementById('delays').value,
        visitors: document.getElementById('visitors').value,
        customFields: customFields
    };

    reports.push(report);
    localStorage.setItem('dcrReports', JSON.stringify(reports));

    showSuccess('Daily report saved successfully!');
    this.reset();
    document.getElementById('reportDate').valueAsDate = new Date();
    document.getElementById('customFieldsContainer').innerHTML = '';
});

function showSuccess(message) {
    const msgDiv = document.getElementById('successMessage');
    msgDiv.innerHTML = `<div class="success-message">${message}</div>`;
    setTimeout(() => msgDiv.innerHTML = '', 3000);
}

// Load reports list
function loadReportsList() {
    const container = document.getElementById('reportsList');
    
    if (reports.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>No reports yet. Create your first daily report!</p>
            </div>
        `;
        return;
    }

    const sortedReports = [...reports].sort((a, b) => new Date(b.date) - new Date(a.date));
    
    container.innerHTML = sortedReports.map(report => `
        <div class="report-item" onclick="viewReport(${report.id})">
            <div class="report-date">${new Date(report.date).toLocaleDateString('en-US', {
                weekday: 'short',
                year: 'numeric',
                month: 'short',
                day: 'numeric'
            })}</div>
            <div class="report-summary">
                <span class="report-stat">👷 ${report.workforce.totalWorkers} workers</span>
                <span class="report-stat">⏱️ ${report.workforce.laborHours}hrs</span>
                <span class="report-stat">📊 ${report.activities.progress}% progress</span>
                <span class="report-stat">🌤️ ${report.weather.condition}</span>
            </div>
        </div>
    `).join('');
}

function viewReport(id) {
    const report = reports.find(r => r.id === id);
    if (!report) return;

    let customFieldsText = '';
    if (report.customFields && Object.keys(report.customFields).length > 0) {
        customFieldsText = '\n\nCustom Fields:\n';
        for (const [key, value] of Object.entries(report.customFields)) {
            customFieldsText += `${key}: ${value}\n`;
        }
    }

    alert(`Report for ${report.date}
    
Project: ${report.project}
Workers: ${report.workforce.totalWorkers}
Labor Hours: ${report.workforce.laborHours}
Progress: ${report.activities.progress}%
Weather: ${report.weather.condition}, ${report.weather.temperature}°F

Work Completed: ${report.activities.workCompleted}
Materials: ${report.materials}
Safety Incidents: ${report.safety.incidents}
Inspections: ${report.safety.inspections}${customFieldsText}
    `);
}

// Generate Reports
function generateReport(type) {
    const startDate = new Date(document.getElementById('reportStartDate').value);
    const endDate = new Date(document.getElementById('reportEndDate').value);

    if (!startDate || !endDate || isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        alert('Please select both start and end dates');
        return;
    }

    const filteredReports = reports.filter(r => {
        const reportDate = new Date(r.date);
        return reportDate >= startDate && reportDate <= endDate;
    });

    if (filteredReports.length === 0) {
        document.getElementById('generatedReport').innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📊</div>
                <p>No reports found in the selected date range</p>
            </div>
        `;
        return;
    }

    const stats = calculateStats(filteredReports);
    
    document.getElementById('generatedReport').innerHTML = `
        <div class="card">
            <div class="card-header">${type.charAt(0).toUpperCase() + type.slice(1)} Report</div>
            <p style="color: var(--text-muted); margin-bottom: 1.5rem;">
                ${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}
            </p>

            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-value">${filteredReports.length}</div>
                    <div class="stat-label">Total Days</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalWorkers}</div>
                    <div class="stat-label">Total Workers</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalLaborHours}</div>
                    <div class="stat-label">Labor Hours</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalEquipmentHours}</div>
                    <div class="stat-label">Equipment Hours</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.avgProgress}%</div>
                    <div class="stat-label">Avg Progress</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${stats.totalIncidents}</div>
                    <div class="stat-label">Safety Incidents</div>
                </div>
            </div>

            <div class="card-header" style="margin-top: 1.5rem;">Summary</div>
            <p style="line-height: 1.8; color: var(--text-muted);">
                During this ${type} period, ${filteredReports.length} daily reports were filed.
                A total of ${stats.totalWorkers} workers logged ${stats.totalLaborHours} hours.
                Equipment usage totaled ${stats.totalEquipmentHours} hours.
                Average project progress was ${stats.avgProgress}%.
                ${stats.totalIncidents > 0 ? `There were ${stats.totalIncidents} safety incidents reported.` : 'No safety incidents were reported.'}
            </p>
        </div>
    `;
}

function calculateStats(reports) {
    const totalWorkers = reports.reduce((sum, r) => sum + r.workforce.totalWorkers, 0);
    const totalLaborHours = reports.reduce((sum, r) => sum + r.workforce.laborHours, 0);
    const totalEquipmentHours = reports.reduce((sum, r) => sum + r.equipment.hours, 0);
    const avgProgress = reports.length > 0 
        ? Math.round(reports.reduce((sum, r) => sum + r.activities.progress, 0) / reports.length)
        : 0;
    const totalIncidents = reports.reduce((sum, r) => sum + r.safety.incidents, 0);

    return {
        totalWorkers,
        totalLaborHours,
        totalEquipmentHours,
        avgProgress,
        totalIncidents
    };
}

// Analytics
function loadAnalytics() {
    const startDate = new Date(document.getElementById('analyticsStartDate').value);
    const endDate = new Date(document.getElementById('analyticsEndDate').value);

    if (!startDate || !endDate || isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
        alert('Please select both start and end dates');
        return;
    }

    const filteredReports = reports.filter(r => {
        const reportDate = new Date(r.date);
        return reportDate >= startDate && reportDate <= endDate;
    }).sort((a, b) => new Date(a.date) - new Date(b.date));

    if (filteredReports.length === 0) {
        document.getElementById('analyticsContent').innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📈</div>
                <p>No data available for the selected date range</p>
            </div>
        `;
        return;
    }

    const stats = calculateStats(filteredReports);

    document.getElementById('analyticsContent').innerHTML = `
        <div class="stats-grid" style="margin-top: 1.5rem;">
            <div class="stat-card">
                <div class="stat-value">${filteredReports.length}</div>
                <div class="stat-label">Reports</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.totalWorkers}</div>
                <div class="stat-label">Total Workers</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.totalLaborHours}</div>
                <div class="stat-label">Labor Hours</div>
            </div>
            <div class="stat-card">
                <div class="stat-value">${stats.totalEquipmentHours}</div>
                <div class="stat-label">Equipment Hours</div>
            </div>
        </div>

        <div class="card-header" style="margin-top: 1.5rem;">Progress Over Time</div>
        <div class="chart-container">
            <canvas id="progressChart"></canvas>
        </div>

        <div class="card-header">Resource Usage</div>
        <div class="chart-container">
            <canvas id="resourceChart"></canvas>
        </div>
    `;

    // Progress Chart
    const progressCtx = document.getElementById('progressChart').getContext('2d');
    new Chart(progressCtx, {
        type: 'line',
        data: {
            labels: filteredReports.map(r => new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [{
                label: 'Progress (%)',
                data: filteredReports.map(r => r.activities.progress),
                borderColor: '#D4A574',
                backgroundColor: 'rgba(212, 165, 116, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#3E3731', font: { size: 14 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: { color: '#E0D5C7' },
                    ticks: { color: '#8B8378' }
                },
                x: {
                    grid: { color: '#E0D5C7' },
                    ticks: { color: '#8B8378' }
                }
            }
        }
    });

    // Resource Chart
    const resourceCtx = document.getElementById('resourceChart').getContext('2d');
    new Chart(resourceCtx, {
        type: 'bar',
        data: {
            labels: filteredReports.map(r => new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
            datasets: [
                {
                    label: 'Labor Hours',
                    data: filteredReports.map(r => r.workforce.laborHours),
                    backgroundColor: '#D4A574',
                    borderRadius: 6
                },
                {
                    label: 'Equipment Hours',
                    data: filteredReports.map(r => r.equipment.hours),
                    backgroundColor: '#8B7355',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#3E3731', font: { size: 14 } }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#E0D5C7' },
                    ticks: { color: '#8B8378' }
                },
                x: {
                    grid: { color: '#E0D5C7' },
                    ticks: { color: '#8B8378' }
                }
            }
        }
    });
}