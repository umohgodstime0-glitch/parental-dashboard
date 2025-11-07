// Application State
const state = {
    isLoggedIn: localStorage.getItem('parent_logged_in') === 'true',
    currentPage: 'dashboard',
    currentChild: 'all',
    children: [
        { name: 'Emma Johnson', age: 14, grade: '8th Grade' },
        { name: 'Noah Johnson', age: 12, grade: '6th Grade' }
    ],
    messages: JSON.parse(localStorage.getItem('parent_messages')) || [
        { user: 'Mrs. Anderson (Math Teacher)', message: 'Emma did excellent on her algebra test this week!', timestamp: new Date().toISOString() },
        { user: 'Mr. Thompson (Science Teacher)', message: 'Noah has been very engaged in our physics lessons.', timestamp: new Date().toISOString() },
        { user: 'Sarah Johnson', message: 'Great job on your science project, Emma!', timestamp: new Date().toISOString() }
    ],
    childMessages: JSON.parse(localStorage.getItem('child_messages')) || [
        { user: 'Emma', message: 'Mom, I got 95% on my math test!', timestamp: new Date().toISOString() },
        { user: 'Sarah Johnson', message: 'That\'s amazing! I\'m so proud of you!', timestamp: new Date().toISOString() }
    ],
    settings: JSON.parse(localStorage.getItem('parent_settings')) || {
        rewatchPermission: true,
        spendingControl: true,
        safeMode: false,
        homeworkAlerts: true,
        performanceAlerts: true,
        voiceNotifications: false,
        darkTheme: true
    }
};

// Initialize the application
function init() {
    // Check if user is logged in
    if (state.isLoggedIn) {
        showDashboard();
    } else {
        showLogin();
    }

    setupEventListeners();
    loadCharts();
    updateProgressRings();
    loadMessages();

    // Apply saved settings
    applySettings();
}

// Show login page
function showLogin() {
    document.getElementById('login-page').classList.add('active');
    document.getElementById('dashboard-page').classList.remove('active');
}

// Show dashboard
function showDashboard() {
    document.getElementById('login-page').classList.remove('active');
    document.getElementById('dashboard-page').classList.add('active');
    showPage('dashboard');
}

// Login function
function login() {
    const email = document.getElementById('loginEmail').value;
    const code = document.getElementById('loginCode').value;

    // Simple validation
    if (email && code) {
        state.isLoggedIn = true;
        localStorage.setItem('parent_logged_in', 'true');
        showDashboard();
    } else {
        alert('Please enter both email and access code.');
    }
}

// Logout function
function logout() {
    state.isLoggedIn = false;
    localStorage.setItem('parent_logged_in', 'false');
    showLogin();
}

// Show a specific page
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        if (page.id !== 'login-page' && page.id !== 'dashboard-page') {
            page.classList.remove('active');
        }
    });

    // Show the requested page
    document.getElementById(`${pageId}-page`).classList.add('active');
    document.getElementById(`${pageId}-main`).classList.add('active');
    state.currentPage = pageId;

    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });
}

// Load charts with sample data
function loadCharts() {
    // Weekly Learning Chart
    const weeklyLearningChart = document.getElementById('weeklyLearningChart');
    weeklyLearningChart.innerHTML = '';

    const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const learningData = [2.5, 3.2, 1.8, 4.1, 3.5, 2.0, 1.5];

    weekDays.forEach((day, index) => {
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';

        const barHeight = (learningData[index] / 5) * 100;

        barItem.innerHTML = `
            <div class="bar" style="height: ${barHeight}%">
                <div class="bar-value">${learningData[index]}h</div>
            </div>
            <div class="bar-label">${day}</div>
        `;

        weeklyLearningChart.appendChild(barItem);
    });

    // Subject Performance Chart
    const subjectPerformanceChart = document.getElementById('subjectPerformanceChart');
    subjectPerformanceChart.innerHTML = '';

    const subjects = ['Math', 'Science', 'English', 'History', 'Art'];
    const performanceData = [92, 78, 85, 88, 95];

    subjects.forEach((subject, index) => {
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';

        const barHeight = performanceData[index];

        barItem.innerHTML = `
            <div class="bar" style="height: ${barHeight}%">
                <div class="bar-value">${performanceData[index]}%</div>
            </div>
            <div class="bar-label">${subject}</div>
        `;

        subjectPerformanceChart.appendChild(barItem);
    });

    // Score Comparison Chart
    const scoreComparisonChart = document.getElementById('scoreComparisonChart');
    scoreComparisonChart.innerHTML = '';

    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May'];
    const scoreData = [75, 82, 78, 87, 90];

    months.forEach((month, index) => {
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';

        const barHeight = scoreData[index];

        barItem.innerHTML = `
            <div class="bar" style="height: ${barHeight}%">
                <div class="bar-value">${scoreData[index]}%</div>
            </div>
            <div class="bar-label">${month}</div>
        `;

        scoreComparisonChart.appendChild(barItem);
    });

    // Study Schedule Chart
    const studyScheduleChart = document.getElementById('studyScheduleChart');
    studyScheduleChart.innerHTML = '';

    const scheduleDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const scheduleData = [2, 1.5, 2.5, 1, 3];

    scheduleDays.forEach((day, index) => {
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';

        const barHeight = (scheduleData[index] / 3) * 100;

        barItem.innerHTML = `
            <div class="bar" style="height: ${barHeight}%">
                <div class="bar-value">${scheduleData[index]}h</div>
            </div>
            <div class="bar-label">${day}</div>
        `;

        studyScheduleChart.appendChild(barItem);
    });

    // Load heatmap
    const heatmap = document.querySelector('.heatmap');
    heatmap.innerHTML = '';

    for (let i = 0; i < 28; i++) {
        const cell = document.createElement('div');
        cell.className = 'heatmap-cell';

        // Randomly activate some cells for demo
        if (Math.random() > 0.5) {
            cell.classList.add('active');
        }

        heatmap.appendChild(cell);
    }
}

// Update progress rings
function updateProgressRings() {
    const rings = document.querySelectorAll('.progress-ring-fill');
    const values = [78, 87, 100, 85]; // Corresponding to the progress values

    rings.forEach((ring, index) => {
        const circumference = 2 * Math.PI * 54;
        const offset = circumference - (values[index] / 100) * circumference;
        ring.style.strokeDashoffset = offset;
    });
}

// Load messages
function loadMessages() {
    const teacherMessages = document.getElementById('teacherMessages');
    const childMessages = document.getElementById('childMessages');

    teacherMessages.innerHTML = '';
    childMessages.innerHTML = '';

    // Load teacher messages
    state.messages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${msg.user.includes('Johnson') ? 'message-sent' : 'message-received'}`;

        const time = new Date(msg.timestamp);
        const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageElement.innerHTML = `
            <div class="message-header">
                <span>${msg.user}</span>
                <span>${timeString}</span>
            </div>
            <div>${msg.message}</div>
        `;

        teacherMessages.appendChild(messageElement);
    });

    // Load child messages
    state.childMessages.forEach(msg => {
        const messageElement = document.createElement('div');
        messageElement.className = `message ${msg.user === 'Sarah Johnson' ? 'message-sent' : 'message-received'}`;

        const time = new Date(msg.timestamp);
        const timeString = time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        messageElement.innerHTML = `
            <div class="message-header">
                <span>${msg.user}</span>
                <span>${timeString}</span>
            </div>
            <div>${msg.message}</div>
        `;

        childMessages.appendChild(messageElement);
    });

    // Scroll to bottom
    teacherMessages.scrollTop = teacherMessages.scrollHeight;
    childMessages.scrollTop = childMessages.scrollHeight;
}

// Send message to teacher
function sendMessage() {
    const input = document.getElementById('messageInput');
    const message = input.value.trim();

    if (message) {
        state.messages.push({
            user: 'Sarah Johnson',
            message,
            timestamp: new Date().toISOString()
        });

        localStorage.setItem('parent_messages', JSON.stringify(state.messages));
        loadMessages();

        // Clear input
        input.value = '';
    }
}

// Send message to child
function sendChildMessage() {
    const input = document.getElementById('childMessageInput');
    const message = input.value.trim();

    if (message) {
        state.childMessages.push({
            user: 'Sarah Johnson',
            message,
            timestamp: new Date().toISOString()
        });

        localStorage.setItem('child_messages', JSON.stringify(state.childMessages));
        loadMessages();

        // Clear input
        input.value = '';
    }
}

// Apply settings from localStorage
function applySettings() {
    document.getElementById('rewatchToggle').checked = state.settings.rewatchPermission;
    document.getElementById('spendingToggle').checked = state.settings.spendingControl;
    document.getElementById('safeModeToggle').checked = state.settings.safeMode;
    document.getElementById('homeworkAlertsToggle').checked = state.settings.homeworkAlerts;
    document.getElementById('performanceAlertsToggle').checked = state.settings.performanceAlerts;
    document.getElementById('voiceNotificationsToggle').checked = state.settings.voiceNotifications;
    document.getElementById('themeToggle').checked = !state.settings.darkTheme;
}

// Save settings to localStorage
function saveSettings() {
    state.settings.rewatchPermission = document.getElementById('rewatchToggle').checked;
    state.settings.spendingControl = document.getElementById('spendingToggle').checked;
    state.settings.safeMode = document.getElementById('safeModeToggle').checked;
    state.settings.homeworkAlerts = document.getElementById('homeworkAlertsToggle').checked;
    state.settings.performanceAlerts = document.getElementById('performanceAlertsToggle').checked;
    state.settings.voiceNotifications = document.getElementById('voiceNotificationsToggle').checked;
    state.settings.darkTheme = !document.getElementById('themeToggle').checked;

    localStorage.setItem('parent_settings', JSON.stringify(state.settings));

    // Show confirmation
    alert('Settings saved successfully!');
}

// Download progress report
function downloadReport() {
    alert('In a real application, this would generate and download a PDF report.');
}

// Setup event listeners
function setupEventListeners() {
    // Login button
    document.getElementById('loginBtn').addEventListener('click', login);

    // Logout button
    document.getElementById('logoutBtn').addEventListener('click', logout);

    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Sidebar items
    document.querySelectorAll('.sidebar-item[data-page]').forEach(item => {
        item.addEventListener('click', function() {
            const page = this.getAttribute('data-page');
            showPage(page);
        });
    });

    // Send message buttons
    document.getElementById('sendMessageBtn').addEventListener('click', sendMessage);
    document.getElementById('sendChildMessageBtn').addEventListener('click', sendChildMessage);

    // Message input enter key
    document.getElementById('messageInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    document.getElementById('childMessageInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendChildMessage();
        }
    });

    // Download report button
    document.getElementById('downloadReportBtn').addEventListener('click', downloadReport);

    // Settings toggles
    document.querySelectorAll('.toggle-input').forEach(toggle => {
        toggle.addEventListener('change', saveSettings);
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('change', function() {
        // In a real app, this would switch between dark and light themes
        alert('Theme preference saved. Refresh to see changes.');
    });
}

// Initialize the app when the DOM is loaded
document.addEventListener('DOMContentLoaded', init);
