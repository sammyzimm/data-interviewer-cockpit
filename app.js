// App state
let currentTab = 'eligible';
let leaderboardFilters = {
    timeRange: 'last-month',
    startDate: null,
    endDate: null,
    subdiscipline: 'all',
    interviewTypes: ['all']
};
let eligibleFilters = ['all'];
let eligibleSortBy = 'subdiscipline';
let pausedPoolFilter = 'all';
let lookupTimeRange = 'last-month';
let lookupStartDate = null;
let lookupEndDate = null;
let currentLookupPerson = null;
let leaderboardChart = null;
let historyActionFilter = 'all';

// Local Storage keys
const STORAGE_PREFIX = 'di_interviewing_';
const ELIGIBLE_NOTES_KEY = STORAGE_PREFIX + 'eligible_notes';
const PAUSED_NOTES_KEY = STORAGE_PREFIX + 'paused_notes';
const ACTION_LOG_KEY = STORAGE_PREFIX + 'action_log';

// Action tracking
function getActionLog() {
    try {
        const log = localStorage.getItem(ACTION_LOG_KEY);
        return log ? JSON.parse(log) : [];
    } catch (e) {
        console.error('Error loading action log:', e);
        return [];
    }
}

function saveActionLog(log) {
    try {
        localStorage.setItem(ACTION_LOG_KEY, JSON.stringify(log));
    } catch (e) {
        console.error('Error saving action log:', e);
    }
}

function addActionLogEntry(person, action, note) {
    const log = getActionLog();
    const entry = {
        person: person,
        action: action,
        note: note || '',
        timestamp: new Date().toISOString(),
        snoozeDateUntil: action === 'snooze' ? new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString() : null
    };
    log.push(entry);
    saveActionLog(log);
    return entry;
}

function isPersonHidden(person) {
    const log = getActionLog();
    const personActions = log.filter(entry => entry.person === person);
    
    if (personActions.length === 0) return false;
    
    // Get most recent action for this person
    const latestAction = personActions[personActions.length - 1];
    
    // Dismissed = always hidden
    if (latestAction.action === 'dismiss') {
        return true;
    }
    
    // Snoozed = hidden until snooze expires
    if (latestAction.action === 'snooze' && latestAction.snoozeDateUntil) {
        const snoozeUntil = new Date(latestAction.snoozeDateUntil);
        const now = new Date();
        if (now < snoozeUntil) {
            return true;
        }
    }
    
    return false;
}

function exportActionLog() {
    const log = getActionLog();
    const dataStr = JSON.stringify(log, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `action_log_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function showUndoNotification(person, actionText, logEntry) {
    // Remove any existing notification
    const existing = document.getElementById('undo-notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.id = 'undo-notification';
    notification.className = 'undo-notification';
    notification.innerHTML = `
        <span>${person} has been ${actionText}.</span>
        <button class="undo-btn" id="undo-action-btn">Undo</button>
    `;
    
    document.body.appendChild(notification);
    
    // Add undo functionality
    const undoBtn = document.getElementById('undo-action-btn');
    let undoTimeout;
    
    undoBtn.addEventListener('click', function() {
        // Remove the last action from log
        const log = getActionLog();
        const index = log.findIndex(entry => 
            entry.person === logEntry.person && 
            entry.timestamp === logEntry.timestamp
        );
        
        if (index !== -1) {
            log.splice(index, 1);
            saveActionLog(log);
        }
        
        // Remove notification immediately
        notification.remove();
        clearTimeout(undoTimeout);
        
        // Re-render views
        renderEligibleView();
        renderHistoryView();
    });
    
    // Auto-remove after 5 seconds
    undoTimeout = setTimeout(() => {
        notification.remove();
    }, 5000);
}

// Notes management
function getNotes(storageKey) {
    try {
        const notes = localStorage.getItem(storageKey);
        return notes ? JSON.parse(notes) : {};
    } catch (e) {
        console.error('Error loading notes:', e);
        return {};
    }
}

function saveNote(storageKey, name, note) {
    try {
        const notes = getNotes(storageKey);
        notes[name] = note;
        localStorage.setItem(storageKey, JSON.stringify(notes));
    } catch (e) {
        console.error('Error saving note:', e);
    }
}

// Color palette for interview types
const interviewTypeColors = {
    'Pair Programming': '#667eea',
    'Technical Deep Dive': '#764ba2',
    'Technical Problem Solving': '#f093fb',
    'Initial Vetting': '#4facfe',
    'Data Interpretation': '#43e97b',
    'Leadership Journey': '#fa709a',
    'Team Placement': '#fee140',
    'Other': '#a8a8a8'
};

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    setupTabs();
    setupFilters();
    setupLookup();
    setupHistory();
    renderAllViews();
});

// Tab functionality
function setupTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tab = this.getAttribute('data-tab');
            switchTab(tab);
        });
    });
}

function switchTab(tab) {
    // Update buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-tab="${tab}"]`).classList.add('active');
    
    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(`${tab}-content`).classList.add('active');
    
    currentTab = tab;
}

// Setup filters
function setupFilters() {
    // Eligible tab filters
    const subdiscFilters = document.querySelectorAll('.subdisc-filter');
    subdiscFilters.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.value === 'all') {
                if (this.checked) {
                    subdiscFilters.forEach(cb => {
                        if (cb.value !== 'all') cb.checked = false;
                    });
                }
            } else {
                const allCheckbox = document.querySelector('.subdisc-filter[value="all"]');
                if (this.checked) {
                    allCheckbox.checked = false;
                }
            }
        });
    });
    
    document.getElementById('apply-eligible-filters')?.addEventListener('click', function() {
        const checked = Array.from(subdiscFilters)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        eligibleFilters = checked.length > 0 ? checked : ['all'];
        renderEligibleView();
    });
    
    // Eligible sort filter
    document.getElementById('eligible-sort')?.addEventListener('change', function() {
        eligibleSortBy = this.value;
        renderEligibleView();
    });
    
    // Paused pool filter
    document.getElementById('paused-pool-filter')?.addEventListener('change', function() {
        pausedPoolFilter = this.value;
        renderPausedView();
    });
    
    // Leaderboard filters
    const timeRangeFilter = document.getElementById('time-range-filter');
    timeRangeFilter?.addEventListener('change', function() {
        const customRange = document.getElementById('custom-date-range');
        if (this.value === 'custom') {
            customRange.style.display = 'flex';
        } else {
            customRange.style.display = 'none';
        }
    });
    
    const interviewTypeFilters = document.querySelectorAll('.interview-type-filter');
    interviewTypeFilters.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            if (this.value === 'all') {
                if (this.checked) {
                    interviewTypeFilters.forEach(cb => {
                        if (cb.value !== 'all') cb.checked = false;
                    });
                }
            } else {
                const allCheckbox = document.querySelector('.interview-type-filter[value="all"]');
                if (this.checked) {
                    allCheckbox.checked = false;
                }
            }
        });
    });
    
    document.getElementById('apply-leaderboard-filters')?.addEventListener('click', function() {
        // Get time range
        const timeRange = document.getElementById('time-range-filter').value;
        leaderboardFilters.timeRange = timeRange;
        
        if (timeRange === 'custom') {
            leaderboardFilters.startDate = document.getElementById('start-date').value;
            leaderboardFilters.endDate = document.getElementById('end-date').value;
        }
        
        // Get subdiscipline
        leaderboardFilters.subdiscipline = document.getElementById('subdisc-leaderboard-filter').value;
        
        // Get interview types
        const checked = Array.from(interviewTypeFilters)
            .filter(cb => cb.checked)
            .map(cb => cb.value);
        leaderboardFilters.interviewTypes = checked.length > 0 ? checked : ['all'];
        
        renderLeaderboardView();
    });
}

// Setup lookup search
function setupLookup() {
    const searchInput = document.getElementById('interviewer-search');
    const suggestionsDiv = document.getElementById('search-suggestions');
    
    if (!searchInput) return;
    
    // Get all unique interviewers
    const allInterviewers = new Set();
    
    // Add from pool membership
    if (window.poolMembership) {
        Object.keys(window.poolMembership).forEach(name => allInterviewers.add(name));
    }
    
    // Add from interview activity
    if (window.interviewActivity) {
        window.interviewActivity.forEach(interview => {
            allInterviewers.add(interview.interviewer);
        });
    }
    
    const interviewersList = Array.from(allInterviewers).sort();
    
    // Handle input changes
    searchInput.addEventListener('input', function() {
        const query = this.value.trim().toLowerCase();
        
        if (query.length < 2) {
            suggestionsDiv.innerHTML = '';
            suggestionsDiv.style.display = 'none';
            return;
        }
        
        // Filter interviewers
        const matches = interviewersList.filter(name => 
            name.toLowerCase().includes(query)
        ).slice(0, 10); // Limit to 10 suggestions
        
        if (matches.length === 0) {
            suggestionsDiv.innerHTML = '<div class="suggestion-item no-results">No matches found</div>';
            suggestionsDiv.style.display = 'block';
            return;
        }
        
        // Render suggestions
        suggestionsDiv.innerHTML = matches.map(name => 
            `<div class="suggestion-item" data-name="${name}">${name}</div>`
        ).join('');
        suggestionsDiv.style.display = 'block';
        
        // Add click handlers
        document.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', function() {
                const selectedName = this.dataset.name;
                if (selectedName) {
                    searchInput.value = selectedName;
                    suggestionsDiv.style.display = 'none';
                    currentLookupPerson = selectedName;
                    renderLookupResults(selectedName);
                }
            });
        });
    });
    
    // Hide suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !suggestionsDiv.contains(e.target)) {
            suggestionsDiv.style.display = 'none';
        }
    });
    
    // Handle Enter key
    searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const firstSuggestion = suggestionsDiv.querySelector('.suggestion-item');
            if (firstSuggestion && firstSuggestion.dataset.name) {
                const selectedName = firstSuggestion.dataset.name;
                searchInput.value = selectedName;
                suggestionsDiv.style.display = 'none';
                currentLookupPerson = selectedName;
                renderLookupResults(selectedName);
            }
        }
    });
    
    // Time range filter
    const timeRangeFilter = document.getElementById('lookup-time-range');
    timeRangeFilter?.addEventListener('change', function() {
        const customRange = document.getElementById('lookup-custom-date-range');
        if (this.value === 'custom') {
            customRange.style.display = 'flex';
        } else {
            customRange.style.display = 'none';
        }
        
        lookupTimeRange = this.value;
        
        // Re-render if someone is already selected
        if (currentLookupPerson) {
            renderLookupResults(currentLookupPerson);
        }
    });
    
    // Custom date inputs
    document.getElementById('lookup-start-date')?.addEventListener('change', function() {
        lookupStartDate = this.value;
        if (currentLookupPerson) {
            renderLookupResults(currentLookupPerson);
        }
    });
    
    document.getElementById('lookup-end-date')?.addEventListener('change', function() {
        lookupEndDate = this.value;
        if (currentLookupPerson) {
            renderLookupResults(currentLookupPerson);
        }
    });
}

// Setup history filters
function setupHistory() {
    // Action filter
    const actionFilter = document.getElementById('history-action-filter');
    actionFilter?.addEventListener('change', function() {
        historyActionFilter = this.value;
        renderHistoryView();
    });
    
    // Export button
    const exportBtn = document.getElementById('export-log-btn');
    exportBtn?.addEventListener('click', function() {
        exportActionLog();
    });
}

function renderLookupResults(name) {
    const resultsContainer = document.getElementById('lookup-results');
    
    // Get pool memberships
    const pools = window.poolMembership?.[name] || [];
    
    // Get interview activity (all)
    let allInterviews = (window.interviewActivity || []).filter(i => i.interviewer === name);
    
    // Apply time range filter
    let startDate = null;
    let endDate = null;
    
    if (lookupTimeRange === 'custom') {
        startDate = lookupStartDate;
        endDate = lookupEndDate;
    } else if (lookupTimeRange !== 'all') {
        const now = new Date();
        endDate = now.toISOString().split('T')[0];
        
        if (lookupTimeRange === 'last-month') {
            const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
            startDate = lastMonth.toISOString().split('T')[0];
            endDate = lastMonthEnd.toISOString().split('T')[0];
        } else if (lookupTimeRange === 'last-30') {
            const thirtyDaysAgo = new Date(now);
            thirtyDaysAgo.setDate(now.getDate() - 30);
            startDate = thirtyDaysAgo.toISOString().split('T')[0];
        } else if (lookupTimeRange === 'last-60') {
            const sixtyDaysAgo = new Date(now);
            sixtyDaysAgo.setDate(now.getDate() - 60);
            startDate = sixtyDaysAgo.toISOString().split('T')[0];
        } else if (lookupTimeRange === 'last-90') {
            const ninetyDaysAgo = new Date(now);
            ninetyDaysAgo.setDate(now.getDate() - 90);
            startDate = ninetyDaysAgo.toISOString().split('T')[0];
        }
    }
    
    // Filter interviews by date range
    const interviews = allInterviews.filter(interview => {
        if (!startDate && !endDate) return true;
        
        const interviewDate = new Date(interview.start_time);
        const interviewDateStr = interviewDate.toISOString().split('T')[0];
        
        if (startDate && interviewDateStr < startDate) return false;
        if (endDate && interviewDateStr > endDate) return false;
        
        return true;
    });
    
    // Count by type
    const typeCounts = {};
    interviews.forEach(interview => {
        const type = interview.interview_type;
        typeCounts[type] = (typeCounts[type] || 0) + 1;
    });
    
    // Determine time range display text
    let timeRangeText = 'All Time';
    if (lookupTimeRange === 'last-month') {
        timeRangeText = 'Last Complete Month';
    } else if (lookupTimeRange === 'last-30') {
        timeRangeText = 'Last 30 Days';
    } else if (lookupTimeRange === 'last-60') {
        timeRangeText = 'Last 60 Days';
    } else if (lookupTimeRange === 'last-90') {
        timeRangeText = 'Last 90 Days';
    } else if (lookupTimeRange === 'custom' && startDate && endDate) {
        timeRangeText = `${startDate} to ${endDate}`;
    }
    
    // Build HTML
    let html = `
        <div class="lookup-person-header">
            <h3>${name}</h3>
            <div class="lookup-stats">
                <div class="lookup-stat">
                    <span class="stat-label">Total Interviews (${timeRangeText})</span>
                    <span class="stat-value">${interviews.length}</span>
                </div>
                <div class="lookup-stat">
                    <span class="stat-label">Pool Memberships</span>
                    <span class="stat-value">${pools.length}</span>
                </div>
            </div>
        </div>
    `;
    
    // Pool memberships section
    html += '<div class="lookup-section">';
    html += '<h4>Interview Pool Memberships</h4>';
    
    if (pools.length === 0) {
        html += '<p class="no-data-small">Not in any interview pools</p>';
    } else {
        html += '<table class="data-table">';
        html += '<thead><tr><th>Pool</th><th>Role</th></tr></thead>';
        html += '<tbody>';
        pools.forEach(pool => {
            html += `<tr><td>${pool.pool}</td><td>${pool.role}</td></tr>`;
        });
        html += '</tbody></table>';
    }
    html += '</div>';
    
    // Interview activity section
    html += '<div class="lookup-section">';
    html += '<h4>Interview Activity</h4>';
    
    if (interviews.length === 0) {
        html += '<p class="no-data-small">No interviews conducted in this period</p>';
    } else {
        // Summary by type
        html += '<div class="type-summary">';
        Object.entries(typeCounts).sort((a, b) => b[1] - a[1]).forEach(([type, count]) => {
            html += `<span class="interview-type-badge">${type}: ${count}</span>`;
        });
        html += '</div>';
        
        // Interview list
        html += '<table class="data-table">';
        html += '<thead><tr><th>Date</th><th>Interview Type</th><th>Job</th></tr></thead>';
        html += '<tbody>';
        interviews.slice(0, 50).forEach(interview => {
            const date = new Date(interview.start_time).toLocaleDateString();
            // Simplify job name by removing "Data Insights - " prefix
            const simplifiedJob = interview.job.replace(/^Data Insights - /, '');
            html += `
                <tr>
                    <td>${date}</td>
                    <td>${interview.interview_type}</td>
                    <td class="job-cell">${simplifiedJob}</td>
                </tr>
            `;
        });
        html += '</tbody></table>';
        
        if (interviews.length > 50) {
            html += `<p class="note-text">Showing 50 of ${interviews.length} interviews</p>`;
        }
    }
    html += '</div>';
    
    resultsContainer.innerHTML = html;
}

// Render all views
function renderAllViews() {
    renderEligibleView();
    renderPausedView();
    renderLeaderboardView();
    renderSummaryView();
    renderHistoryView();
}

// VIEW 1: Eligible But Not Trained
function renderEligibleView() {
    const data = window.eligibleNotTrained || [];
    const notes = getNotes(ELIGIBLE_NOTES_KEY);
    
    // Filter out hidden people (dismissed or snoozed)
    let filtered = data.filter(item => !isPersonHidden(item.name));
    
    // Apply subdiscipline filter
    if (!eligibleFilters.includes('all')) {
        filtered = filtered.filter(item => eligibleFilters.includes(item.subdiscipline));
    }
    
    // Sort data
    filtered.sort((a, b) => {
        if (eligibleSortBy === 'name') {
            return a.name.localeCompare(b.name);
        } else if (eligibleSortBy === 'tenure') {
            return b.tenure_years - a.tenure_years;
        } else {
            // Default: subdiscipline
            return a.subdiscipline.localeCompare(b.subdiscipline);
        }
    });
    
    // Update stats
    const totalEligible = filtered.length;
    const c7Count = filtered.filter(item => item.is_c7_plus && !item.is_manager).length;
    const mgrCount = filtered.filter(item => item.is_manager).length;
    
    document.getElementById('eligible-count').textContent = totalEligible;
    document.getElementById('eligible-c7-count').textContent = c7Count;
    document.getElementById('eligible-mgr-count').textContent = mgrCount;
    
    // Render table
    const tableContainer = document.getElementById('eligible-table');
    
    if (filtered.length === 0) {
        tableContainer.innerHTML = '<p class="no-data">No eligible employees found.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Title</th>
                    <th>Subdiscipline</th>
                    <th>Tenure (Years)</th>
                    <th>Track</th>
                    <th style="min-width: 200px;">Notes</th>
                    <th style="min-width: 180px;">Actions</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    filtered.forEach(item => {
        const currentNote = notes[item.name] || '';
        html += `
            <tr>
                <td>${item.name}</td>
                <td>${item.title}</td>
                <td>${item.subdiscipline}</td>
                <td>${item.tenure_years}</td>
                <td>${item.track}</td>
                <td>
                    <textarea 
                        class="note-textarea" 
                        data-person="${item.name}" 
                        data-storage-key="${ELIGIBLE_NOTES_KEY}"
                        placeholder="Add note..."
                    >${currentNote}</textarea>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn action-action" data-person="${item.name}" title="Take action (will enable Slack message later)">⚡ Action</button>
                        <button class="action-btn action-snooze" data-person="${item.name}" title="Hide for 60 days">💤 Snooze</button>
                        <button class="action-btn action-dismiss" data-person="${item.name}" title="Don't show again">🚫 Dismiss</button>
                    </div>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    tableContainer.innerHTML = html;
    
    // Attach event listeners to note textareas
    document.querySelectorAll('.note-textarea').forEach(textarea => {
        textarea.addEventListener('blur', function() {
            const name = this.dataset.person;
            const storageKey = this.dataset.storageKey;
            const note = this.value;
            saveNote(storageKey, name, note);
        });
    });
    
    // Attach event listeners to action buttons
    document.querySelectorAll('.action-btn').forEach(button => {
        button.addEventListener('click', function() {
            const person = this.dataset.person;
            const actionType = this.classList.contains('action-action') ? 'action' :
                              this.classList.contains('action-snooze') ? 'snooze' :
                              'dismiss';
            
            // Get the current note for this person
            const noteTextarea = document.querySelector(`.note-textarea[data-person="${person}"]`);
            const note = noteTextarea ? noteTextarea.value : '';
            
            // Add to log
            const logEntry = addActionLogEntry(person, actionType, note);
            
            // Show feedback with undo option
            const actionText = actionType === 'action' ? 'marked for action' :
                              actionType === 'snooze' ? 'snoozed for 60 days' :
                              'dismissed';
            showUndoNotification(person, actionText, logEntry);
            
            // Re-render the view
            renderEligibleView();
        });
    });
}

// VIEW 2: Interviewers with 0 Limits for 60+ Days
function renderPausedView() {
    const data = window.pausedInterviewers || [];
    const notes = getNotes(PAUSED_NOTES_KEY);
    
    // Get all unique pools for dropdown
    const allPools = new Set();
    data.forEach(item => {
        item.pools.forEach(pool => allPools.add(pool));
    });
    const sortedPools = Array.from(allPools).sort();
    
    // Populate pool filter dropdown
    const poolFilter = document.getElementById('paused-pool-filter');
    if (poolFilter) {
        const currentValue = poolFilter.value;
        poolFilter.innerHTML = '<option value="all">All Pools</option>';
        sortedPools.forEach(pool => {
            poolFilter.innerHTML += `<option value="${pool}">${pool}</option>`;
        });
        poolFilter.value = currentValue; // Restore selected value
    }
    
    // Filter data by pool
    let filtered = data;
    if (pausedPoolFilter !== 'all') {
        filtered = data.filter(item => item.pools.includes(pausedPoolFilter));
    }
    
    // Update stats
    const totalPaused = filtered.length;
    document.getElementById('paused-count').textContent = totalPaused;
    
    // Render table
    const tableContainer = document.getElementById('paused-table');
    
    if (filtered.length === 0) {
        tableContainer.innerHTML = '<p class="no-data">No active interviewers with 0 limits for 60+ days.</p>';
        return;
    }
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Pools with 0 Limits</th>
                    <th>Days at 0 Limits</th>
                    <th>First 0-Limit Date</th>
                    <th style="min-width: 200px;">Notes</th>
                </tr>
            </thead>
            <tbody>
        `;
    
    filtered.forEach(item => {
        const poolsHtml = item.pools.join(', ');
        const daysAtZero = item.days_at_zero_limits || 0;
        const firstZeroDate = item.first_zero_date || 'Unknown';
        const currentNote = notes[item.name] || '';
        
        html += `
            <tr>
                <td>${item.name}</td>
                <td>${poolsHtml}</td>
                <td>${daysAtZero} days</td>
                <td>${firstZeroDate}</td>
                <td>
                    <textarea 
                        class="note-textarea" 
                        data-person="${item.name}" 
                        data-storage-key="${PAUSED_NOTES_KEY}"
                        placeholder="Add note..."
                    >${currentNote}</textarea>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    tableContainer.innerHTML = html;
    
    // Attach event listeners to note textareas
    document.querySelectorAll('.note-textarea').forEach(textarea => {
        textarea.addEventListener('blur', function() {
            const name = this.dataset.person;
            const storageKey = this.dataset.storageKey;
            const note = this.value;
            saveNote(storageKey, name, note);
        });
    });
}

// VIEW 3: Leaderboard
function renderLeaderboardView() {
    const filters = leaderboardFilters;
    
    // Calculate date range
    let startDate = null;
    let endDate = null;
    
    if (filters.timeRange === 'custom') {
        startDate = filters.startDate;
        endDate = filters.endDate;
    } else if (filters.timeRange !== 'all') {
        const now = new Date();
        endDate = now.toISOString().split('T')[0];
        
        if (filters.timeRange === 'last-month') {
            // Last complete month
            const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
            startDate = lastMonth.toISOString().split('T')[0];
            endDate = lastMonthEnd.toISOString().split('T')[0];
        } else if (filters.timeRange === 'last-30') {
            const thirtyDaysAgo = new Date(now);
            thirtyDaysAgo.setDate(now.getDate() - 30);
            startDate = thirtyDaysAgo.toISOString().split('T')[0];
        } else if (filters.timeRange === 'last-60') {
            const sixtyDaysAgo = new Date(now);
            sixtyDaysAgo.setDate(now.getDate() - 60);
            startDate = sixtyDaysAgo.toISOString().split('T')[0];
        } else if (filters.timeRange === 'last-90') {
            const ninetyDaysAgo = new Date(now);
            ninetyDaysAgo.setDate(now.getDate() - 90);
            startDate = ninetyDaysAgo.toISOString().split('T')[0];
        }
    }
    
    // Process leaderboard data
    const data = window.processLeaderboardData(
        window.interviewActivity || [],
        filters.interviewTypes,
        filters.subdiscipline,
        startDate,
        endDate
    );
    
    // Update stats
    const totalInterviews = data.reduce((sum, item) => sum + item.count, 0);
    const activeInterviewers = data.length;
    const average = activeInterviewers > 0 ? (totalInterviews / activeInterviewers).toFixed(1) : 0;
    
    document.getElementById('leaderboard-total').textContent = totalInterviews;
    document.getElementById('leaderboard-count').textContent = activeInterviewers;
    document.getElementById('leaderboard-avg').textContent = average;
    
    // Render leaderboard
    const leaderboardEl = document.getElementById('leaderboard-table');
    
    if (data.length === 0) {
        leaderboardEl.innerHTML = '<p class="no-data">No interview data for selected filters.</p>';
        return;
    }
    
    let html = `
        <div class="leaderboard-header">
            <div>Rank</div>
            <div>Interviewer</div>
            <div>Interviews</div>
            <div>Interview Types</div>
        </div>
    `;
    
    data.forEach((item, index) => {
        const rank = index + 1;
        const rankClass = rank <= 3 ? 'top-3' : '';
        
        // Format interview types
        const typesHtml = Object.entries(item.types)
            .sort((a, b) => b[1] - a[1])
            .map(([type, count]) => `
                <span class="interview-type-badge">${type}: ${count}</span>
            `)
            .join('');
        
        html += `
            <div class="leaderboard-row">
                <div class="rank ${rankClass}">#${rank}</div>
                <div class="interviewer-name">${item.name}</div>
                <div class="interview-count">${item.count}</div>
                <div class="interview-types">${typesHtml}</div>
            </div>
        `;
    });
    
    leaderboardEl.innerHTML = html;
    
    // Create chart
    createLeaderboardChart(data);
}

function createLeaderboardChart(data) {
    const ctx = document.getElementById('leaderboard-chart');
    if (!ctx) return;
    
    // Destroy existing chart
    if (leaderboardChart) {
        leaderboardChart.destroy();
    }
    
    // Limit to top 20
    const topData = data.slice(0, 20);
    
    // Get all interview types
    const allTypes = new Set();
    topData.forEach(item => {
        Object.keys(item.types).forEach(type => allTypes.add(type));
    });
    const types = Array.from(allTypes).sort();
    
    // Prepare datasets
    const datasets = types.map(type => ({
        label: type,
        data: topData.map(item => item.types[type] || 0),
        backgroundColor: interviewTypeColors[type] || '#a8a8a8',
        borderColor: 'white',
        borderWidth: 2
    }));
    
    // Create chart
    leaderboardChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: topData.map(item => item.name),
            datasets: datasets
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: `Top ${topData.length} Interviewers`,
                    font: { size: 16, weight: 'bold' },
                    color: '#495057',
                    padding: 20
                },
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        padding: 15,
                        font: { size: 12 },
                        usePointStyle: true,
                        pointStyle: 'circle'
                    }
                },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    callbacks: {
                        footer: function(tooltipItems) {
                            let total = 0;
                            tooltipItems.forEach(item => {
                                total += item.parsed.y;
                            });
                            return 'Total: ' + total;
                        }
                    }
                }
            },
            scales: {
                x: {
                    stacked: true,
                    ticks: {
                        autoSkip: false,
                        maxRotation: 45,
                        minRotation: 45,
                        font: { size: 10 }
                    },
                    grid: { display: false }
                },
                y: {
                    stacked: true,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1,
                        font: { size: 12 }
                    },
                    title: {
                        display: true,
                        text: 'Number of Interviews',
                        font: { size: 14, weight: 'bold' },
                        color: '#495057'
                    }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false
            }
        }
    });
}

// VIEW 4: Summary
function renderSummaryView() {
    const summary = window.summaryStats || {};
    const poolStats = window.poolStats || {};
    const container = document.getElementById('summary-grid');
    
    if (Object.keys(summary).length === 0 && Object.keys(poolStats).length === 0) {
        container.innerHTML = '<p class="no-data">No summary data available.</p>';
        return;
    }
    
    let html = '';
    
    // Section 1: Pool-Based Statistics (by Subdiscipline + Interview Type)
    html += '<div class="summary-section-header"><h2>Pool Statistics by Interview Type</h2><p class="section-description">Shows pool membership and activity broken down by subdiscipline and interview type</p></div>';
    
    // Group by subdiscipline
    const poolStatsBySubdisc = {
        'Data Engineering': [],
        'Product Data Science': [],
        'Business Analytics': [],
        'Cross-Subdiscipline': []
    };
    
    Object.entries(poolStats).forEach(([poolKey, stats]) => {
        if (poolKey.startsWith('DE - ')) {
            poolStatsBySubdisc['Data Engineering'].push([poolKey, stats]);
        } else if (poolKey.startsWith('PDS - ')) {
            poolStatsBySubdisc['Product Data Science'].push([poolKey, stats]);
        } else if (poolKey.startsWith('BA - ')) {
            poolStatsBySubdisc['Business Analytics'].push([poolKey, stats]);
        } else {
            poolStatsBySubdisc['Cross-Subdiscipline'].push([poolKey, stats]);
        }
    });
    
    // Render grouped cards
    Object.entries(poolStatsBySubdisc).forEach(([subdiscGroup, items]) => {
        if (items.length === 0) return;
        
        html += `<div class="subdisc-group-header">${subdiscGroup}</div>`;
        
        items.forEach(([poolKey, stats]) => {
            html += `
                <div class="summary-card pool-stats-card">
                    <h3>${poolKey}</h3>
                    <div class="summary-stats">
                        <div class="summary-stat">
                            <span class="stat-label">Trained Pool Members</span>
                            <span class="stat-value">${stats.trained_members}</span>
                        </div>
                        <div class="summary-stat">
                            <span class="stat-label">Interviews Completed</span>
                            <span class="stat-value">${stats.interviews_completed}</span>
                        </div>
                        <div class="summary-stat highlight">
                            <span class="stat-label">Avg per Member</span>
                            <span class="stat-value">${stats.avg_per_member}</span>
                        </div>
                    </div>
                </div>
            `;
        });
    });
    
    // Section 2: Subdiscipline Summary
    html += '<div class="summary-section-header"><h2>Subdiscipline Statistics</h2></div>';
    
    Object.entries(summary).forEach(([subdisc, stats]) => {
        if (subdisc === 'Other') return; // Skip "Other" category
        
        // Top 10 table
        const top10Html = stats.top_10
            .map((item, index) => `
                <tr>
                    <td>#${index + 1}</td>
                    <td>${item.name}</td>
                    <td>${item.count}</td>
                </tr>
            `)
            .join('');
        
        html += `
            <div class="summary-card">
                <h3>${subdisc}</h3>
                <div class="summary-stats">
                    <div class="summary-stat">
                        <span class="stat-label">Total Interviews</span>
                        <span class="stat-value">${stats.total_interviews}</span>
                    </div>
                    <div class="summary-stat">
                        <span class="stat-label">Trained Interviewers</span>
                        <span class="stat-value">${stats.unique_interviewers}</span>
                    </div>
                    <div class="summary-stat highlight">
                        <span class="stat-label">Avg per Interviewer</span>
                        <span class="stat-value">${stats.avg_per_interviewer}</span>
                    </div>
                </div>
                <h4>Top 10 Interviewers</h4>
                <table class="top-10-table">
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>Name</th>
                            <th>Interviews</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${top10Html}
                    </tbody>
                </table>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// VIEW 6: History
function renderHistoryView() {
    const log = getActionLog();
    
    // Filter by action type
    let filtered = log;
    if (historyActionFilter !== 'all') {
        filtered = log.filter(entry => entry.action === historyActionFilter);
    }
    
    // Calculate stats
    const totalActions = log.length;
    
    // Count currently snoozed (not expired)
    const now = new Date();
    const currentlySnoozed = log.filter(entry => {
        if (entry.action !== 'snooze' || !entry.snoozeDateUntil) return false;
        const snoozeUntil = new Date(entry.snoozeDateUntil);
        return now < snoozeUntil;
    }).length;
    
    // Count dismissed (get unique people with most recent action = dismiss)
    const peopleMap = {};
    log.forEach(entry => {
        peopleMap[entry.person] = entry;
    });
    const dismissed = Object.values(peopleMap).filter(entry => entry.action === 'dismiss').length;
    
    // Update stats
    document.getElementById('history-total').textContent = totalActions;
    document.getElementById('history-snoozed').textContent = currentlySnoozed;
    document.getElementById('history-dismissed').textContent = dismissed;
    
    // Render table
    const tableContainer = document.getElementById('history-table');
    
    if (filtered.length === 0) {
        tableContainer.innerHTML = '<p class="no-data">No action history found.</p>';
        return;
    }
    
    // Sort by timestamp (most recent first)
    filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    
    let html = `
        <table class="data-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <th>Person</th>
                    <th>Action</th>
                    <th>Note</th>
                    <th>Undo</th>
                </tr>
            </thead>
            <tbody>
    `;
    
    filtered.forEach(entry => {
        const date = new Date(entry.timestamp).toLocaleString();
        
        // Determine action label with status for snooze
        let actionLabel = entry.action.toUpperCase();
        if (entry.action === 'snooze' && entry.snoozeDateUntil) {
            const snoozeUntil = new Date(entry.snoozeDateUntil);
            const now = new Date();
            if (now < snoozeUntil) {
                const daysLeft = Math.ceil((snoozeUntil - now) / (1000 * 60 * 60 * 24));
                actionLabel = `💤 SNOOZE (${daysLeft}d left)`;
            } else {
                actionLabel = '💤 SNOOZE (Expired)';
            }
        } else if (entry.action === 'action') {
            actionLabel = '⚡ ACTION';
        } else if (entry.action === 'dismiss') {
            actionLabel = '🚫 DISMISS';
        }
        
        const actionBadge = entry.action === 'action' ? 'action-badge' :
                           entry.action === 'snooze' ? 'snooze-badge' :
                           'dismiss-badge';
        
        html += `
            <tr>
                <td>${date}</td>
                <td>${entry.person}</td>
                <td><span class="action-badge ${actionBadge}">${actionLabel}</span></td>
                <td class="note-cell">${entry.note || '<em>No note</em>'}</td>
                <td>
                    <button class="history-undo-btn" data-person="${entry.person}" data-timestamp="${entry.timestamp}" title="Undo this action">↩️ Undo</button>
                </td>
            </tr>
        `;
    });
    
    html += '</tbody></table>';
    tableContainer.innerHTML = html;
    
    // Attach event listeners to undo buttons
    document.querySelectorAll('.history-undo-btn').forEach(button => {
        button.addEventListener('click', function() {
            const person = this.dataset.person;
            const timestamp = this.dataset.timestamp;
            
            // Remove the action from log
            const log = getActionLog();
            const index = log.findIndex(entry => 
                entry.person === person && 
                entry.timestamp === timestamp
            );
            
            if (index !== -1) {
                log.splice(index, 1);
                saveActionLog(log);
            }
            
            // Re-render both views
            renderEligibleView();
            renderHistoryView();
        });
    });
}
