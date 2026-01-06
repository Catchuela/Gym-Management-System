// Data Storage
let members = [];
let payments = [];
let attendance = [];

// Mobile Menu Toggle
function toggleMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    
    sidebar.classList.toggle('mobile-open');
    overlay.classList.toggle('active');
}

// Close mobile menu when clicking a nav item
function closeMobileMenu() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.mobile-overlay');
    
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('mobile-open');
        overlay.classList.remove('active');
    }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Set current date in header
    updateCurrentDate();
    
    // Set default dates
    const today = new Date().toISOString().split('T')[0];
    const startDateInput = document.querySelector('input[name="startDate"]');
    const attendanceDateInput = document.getElementById('attendanceDate');
    
    if (startDateInput) startDateInput.value = today;
    if (attendanceDateInput) attendanceDateInput.value = today;
    
    // Initialize form submission
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleMemberRegistration);
    }
    
    // Load demo data for testing
    loadDemoData();
    
    // Initial render
    updateAllViews();
}

function updateCurrentDate() {
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = new Date().toLocaleDateString('en-US', options);
    }
}

// Demo Data
function loadDemoData() {
    // Add some demo members
    const demoMembers = [
        {
            id: 'MEM0001',
            name: 'John Smith',
            email: 'john.smith@email.com',
            phone: '+1 (555) 123-4567',
            age: '28',
            gender: 'male',
            membershipType: '1-year',
            startDate: '2024-11-15',
            expiryDate: '2025-11-15',
            registeredDate: '2024-11-15'
        },
        {
            id: 'MEM0002',
            name: 'Sarah Johnson',
            email: 'sarah.j@email.com',
            phone: '+1 (555) 234-5678',
            age: '32',
            gender: 'female',
            membershipType: '6-month',
            startDate: '2024-08-01',
            expiryDate: '2025-02-01',
            registeredDate: '2024-08-01'
        },
        {
            id: 'MEM0003',
            name: 'Michael Chen',
            email: 'mchen@email.com',
            phone: '+1 (555) 345-6789',
            age: '25',
            gender: 'male',
            membershipType: '3-month',
            startDate: '2024-11-01',
            expiryDate: '2025-02-01',
            registeredDate: '2024-11-01'
        },
        {
            id: 'MEM0004',
            name: 'Emily Davis',
            email: 'emily.d@email.com',
            phone: '+1 (555) 456-7890',
            age: '29',
            gender: 'female',
            membershipType: '1-month',
            startDate: '2024-12-15',
            expiryDate: '2025-01-15',
            registeredDate: '2024-12-15'
        }
    ];
    
    members = demoMembers;
    
    // Generate demo payments
    demoMembers.forEach(member => {
        payments.push({
            id: 'PAY' + member.id.substring(3),
            memberId: member.id,
            memberName: member.name,
            amount: getMembershipPrice(member.membershipType),
            membershipType: member.membershipType,
            paymentDate: member.startDate,
            method: 'Credit Card',
            status: 'Completed'
        });
    });
    
    // Generate demo attendance
    const today = new Date();
    for (let i = 0; i < 5; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = date.toISOString().split('T')[0];
        
        demoMembers.forEach((member, idx) => {
            if (Math.random() > 0.3) { // 70% chance of attendance
                attendance.push({
                    memberId: member.id,
                    memberName: member.name,
                    date: dateStr,
                    time: `${7 + idx}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')} AM`
                });
            }
        });
    }
}

// Navigation
function showTab(event, tabName) {
    // Close mobile menu
    closeMobileMenu();
    
    // Remove active class from all tabs and nav items
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Add active class to selected tab and nav item
    document.getElementById(tabName).classList.add('active');
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    
    // Update page title
    const titles = {
        'dashboard': { title: 'Dashboard', subtitle: 'Welcome back! Here\'s your gym overview' },
        'members': { title: 'Members', subtitle: 'Manage your gym members' },
        'register': { title: 'New Member', subtitle: 'Register a new gym member' },
        'attendance': { title: 'Attendance', subtitle: 'Track member check-ins' },
        'payments': { title: 'Payments', subtitle: 'View payment history' },
        'reports': { title: 'Reports', subtitle: 'View analytics and reports' }
    };
    
    const pageTitle = document.getElementById('pageTitle');
    const pageSubtitle = document.getElementById('pageSubtitle');
    
    if (pageTitle && titles[tabName]) {
        pageTitle.textContent = titles[tabName].title;
    }
    if (pageSubtitle && titles[tabName]) {
        pageSubtitle.textContent = titles[tabName].subtitle;
    }
    
    // Refresh data for specific tabs
    if (tabName === 'dashboard') {
        updateDashboard();
    } else if (tabName === 'reports') {
        updateReports();
    }
}

// Member Registration
function handleMemberRegistration(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const member = {
        id: 'MEM' + String(members.length + 1).padStart(4, '0'),
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        age: formData.get('age'),
        gender: formData.get('gender'),
        emergency: formData.get('emergency'),
        membershipType: formData.get('membershipType'),
        startDate: formData.get('startDate'),
        expiryDate: calculateExpiryDate(formData.get('startDate'), formData.get('membershipType')),
        registeredDate: new Date().toISOString().split('T')[0]
    };
    
    members.push(member);
    
    // Create payment record
    const payment = {
        id: 'PAY' + String(payments.length + 1).padStart(4, '0'),
        memberId: member.id,
        memberName: member.name,
        amount: getMembershipPrice(member.membershipType),
        membershipType: member.membershipType,
        paymentDate: new Date().toISOString().split('T')[0],
        method: 'Credit Card',
        status: 'Completed'
    };
    
    payments.push(payment);
    
    showAlert('registerAlert', `✓ Member registered successfully! Member ID: ${member.id}`, 'success');
    e.target.reset();
    
    // Reset date to today
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('input[name="startDate"]').value = today;
    
    updateAllViews();
}

// Utility Functions
function calculateExpiryDate(startDate, membershipType) {
    const start = new Date(startDate);
    let months = 0;
    
    switch(membershipType) {
        case '1-month': months = 1; break;
        case '3-month': months = 3; break;
        case '6-month': months = 6; break;
        case '1-year': months = 12; break;
    }
    
    start.setMonth(start.getMonth() + months);
    return start.toISOString().split('T')[0];
}

function getMembershipStatus(expiryDate) {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Expired';
    if (diffDays <= 7) return 'Expiring Soon';
    return 'Active';
}

function getMembershipPrice(type) {
    const prices = {
        '1-month': 50,
        '3-month': 135,
        '6-month': 250,
        '1-year': 450
    };
    return prices[type] || 0;
}

function formatMembershipType(type) {
    const types = {
        '1-month': 'Monthly',
        '3-month': 'Quarterly',
        '6-month': 'Half-Yearly',
        '1-year': 'Annual'
    };
    return types[type] || type;
}

// Dashboard
function updateDashboard() {
    const activeCount = members.filter(m => getMembershipStatus(m.expiryDate) !== 'Expired').length;
    const today = new Date();
    const sevenDaysLater = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    
    const expiringMembers = members.filter(m => {
        const expiry = new Date(m.expiryDate);
        return expiry >= today && expiry <= sevenDaysLater;
    });
    
    const todayDate = new Date().toISOString().split('T')[0];
    const todayAttendanceCount = attendance.filter(a => a.date === todayDate).length;
    
    // Calculate total revenue this month
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const monthlyRevenue = payments
        .filter(p => {
            const paymentDate = new Date(p.paymentDate);
            return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
        })
        .reduce((sum, p) => sum + p.amount, 0);
    
    // Update stats
    document.getElementById('totalMembers').textContent = members.length;
    document.getElementById('activeMembers').textContent = activeCount;
    document.getElementById('expiringCount').textContent = expiringMembers.length;
    document.getElementById('todayAttendance').textContent = todayAttendanceCount;
    document.getElementById('totalRevenue').textContent = '$' + monthlyRevenue;
    document.getElementById('expiringBadge').textContent = expiringMembers.length;
    
    // Render expiring members table
    const tbody = document.querySelector('#expiringTable tbody');
    tbody.innerHTML = '';
    
    expiringMembers.forEach(member => {
        const diffTime = new Date(member.expiryDate) - today;
        const daysLeft = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${member.name}</strong><br><small>${member.id}</small></td>
            <td>${member.phone}</td>
            <td>${member.expiryDate}</td>
            <td><span class="status-badge status-expiring">${daysLeft} days</span></td>
            <td>
                <button class="btn btn-warning" onclick="renewMembership('${member.id}')" style="padding: 8px 15px; font-size: 0.85em;">
                    Renew
                </button>
            </td>
        `;
        tbody.appendChild(row);
    });
    
    if (expiringMembers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: var(--gray);">No memberships expiring in the next 7 days</td></tr>';
    }
    
    // Update recent check-ins
    const recentCheckinsDiv = document.getElementById('recentCheckins');
    const todayCheckins = attendance.filter(a => a.date === todayDate).slice(0, 5);
    
    recentCheckinsDiv.innerHTML = '<h4 style="margin-bottom: 15px; color: var(--gray);">Recent Check-ins</h4>';
    
    if (todayCheckins.length === 0) {
        recentCheckinsDiv.innerHTML += '<p style="color: var(--gray); text-align: center;">No check-ins yet today</p>';
    } else {
        todayCheckins.forEach(checkin => {
            const div = document.createElement('div');
            div.className = 'checkin-item';
            div.innerHTML = `<strong>${checkin.memberName}</strong> <small>${checkin.time}</small>`;
            recentCheckinsDiv.appendChild(div);
        });
    }
}

// Members
function renderMembers() {
    const tbody = document.querySelector('#membersTable tbody');
    tbody.innerHTML = '';
    
    members.forEach(member => {
        const status = getMembershipStatus(member.expiryDate);
        const statusClass = status === 'Active' ? 'status-active' : 
                          status === 'Expiring Soon' ? 'status-expiring' : 'status-expired';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${member.id}</strong></td>
            <td><strong>${member.name}</strong><br><small>${member.email}</small></td>
            <td>${member.phone}</td>
            <td>${formatMembershipType(member.membershipType)}</td>
            <td>${member.startDate}</td>
            <td>${member.expiryDate}</td>
            <td><span class="status-badge ${statusClass}">${status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning" onclick="renewMembership('${member.id}')">Renew</button>
                    <button class="btn btn-danger" onclick="deleteMember('${member.id}')">Delete</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function searchMembers() {
    const searchTerm = document.getElementById('memberSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#membersTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

function filterMembers() {
    const filter = document.getElementById('statusFilter').value;
    const rows = document.querySelectorAll('#membersTable tbody tr');
    
    rows.forEach(row => {
        if (filter === 'all') {
            row.style.display = '';
        } else {
            const statusCell = row.querySelector('.status-badge');
            if (statusCell) {
                const status = statusCell.textContent.trim().toLowerCase().replace(' ', '-');
                row.style.display = status.includes(filter) ? '' : 'none';
            }
        }
    });
}

function renewMembership(memberId) {
    const member = members.find(m => m.id === memberId);
    if (!member) return;
    
    const newType = prompt(
        `Current: ${formatMembershipType(member.membershipType)}\n\n` +
        `Select new membership:\n` +
        `1 - Monthly ($50)\n` +
        `2 - Quarterly ($135)\n` +
        `3 - Half-Yearly ($250)\n` +
        `4 - Annual ($450)\n\n` +
        `Enter number (1-4):`
    );
    
    const typeMap = {
        '1': '1-month',
        '2': '3-month',
        '3': '6-month',
        '4': '1-year'
    };
    
    const selectedType = typeMap[newType];
    
    if (!selectedType) {
        alert('Invalid selection!');
        return;
    }
    
    const today = new Date().toISOString().split('T')[0];
    member.startDate = today;
    member.expiryDate = calculateExpiryDate(today, selectedType);
    member.membershipType = selectedType;
    
    // Create payment record
    const payment = {
        id: 'PAY' + String(payments.length + 1).padStart(4, '0'),
        memberId: member.id,
        memberName: member.name,
        amount: getMembershipPrice(selectedType),
        membershipType: selectedType,
        paymentDate: today,
        method: 'Credit Card',
        status: 'Completed'
    };
    
    payments.push(payment);
    
    updateAllViews();
    alert('✓ Membership renewed successfully!');
}

function deleteMember(memberId) {
    if (!confirm('Are you sure you want to delete this member?')) return;
    
    members = members.filter(m => m.id !== memberId);
    updateAllViews();
}

// Attendance
function markAttendance() {
    const memberId = document.getElementById('attendanceMemberId').value.trim().toUpperCase();
    const date = document.getElementById('attendanceDate').value;
    
    if (!memberId || !date) {
        showAlert('attendanceAlert', '⚠️ Please enter Member ID and date', 'danger');
        return;
    }
    
    const member = members.find(m => m.id === memberId);
    if (!member) {
        showAlert('attendanceAlert', '❌ Member not found! Please check the Member ID.', 'danger');
        return;
    }
    
    const status = getMembershipStatus(member.expiryDate);
    if (status === 'Expired') {
        showAlert('attendanceAlert', '⚠️ Member membership has expired! Please renew first.', 'danger');
        return;
    }
    
    // Check if already marked for today
    const alreadyMarked = attendance.some(a => 
        a.memberId === member.id && a.date === date
    );
    
    if (alreadyMarked) {
        showAlert('attendanceAlert', '⚠️ Attendance already marked for this member today!', 'danger');
        return;
    }
    
    const record = {
        memberId: member.id,
        memberName: member.name,
        date: date,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
    
    attendance.unshift(record); // Add to beginning
    renderAttendance();
    updateDashboard();
    
    document.getElementById('attendanceMemberId').value = '';
    showAlert('attendanceAlert', `✓ Attendance marked for ${member.name}`, 'success');
}

function renderAttendance() {
    const tbody = document.querySelector('#attendanceTable tbody');
    tbody.innerHTML = '';
    
    attendance.forEach(record => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${record.memberId}</strong></td>
            <td>${record.memberName}</td>
            <td>${record.date}</td>
            <td>${record.time}</td>
            <td><span class="status-badge status-active">Present</span></td>
        `;
        tbody.appendChild(row);
    });
}

function searchAttendance() {
    const searchTerm = document.getElementById('attendanceSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#attendanceTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Payments
function renderPayments() {
    const tbody = document.querySelector('#paymentsTable tbody');
    tbody.innerHTML = '';
    
    // Sort by date (newest first)
    const sortedPayments = [...payments].sort((a, b) => 
        new Date(b.paymentDate) - new Date(a.paymentDate)
    );
    
    sortedPayments.forEach(payment => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${payment.id}</strong></td>
            <td>${payment.memberName}<br><small>${payment.memberId}</small></td>
            <td>${formatMembershipType(payment.membershipType)}</td>
            <td><strong>$${payment.amount}</strong></td>
            <td>${payment.paymentDate}</td>
            <td>${payment.method}</td>
            <td><span class="status-badge status-active">${payment.status}</span></td>
        `;
        tbody.appendChild(row);
    });
}

function searchPayments() {
    const searchTerm = document.getElementById('paymentSearch').value.toLowerCase();
    const rows = document.querySelectorAll('#paymentsTable tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Reports
function updateReports() {
    const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
    
    // Calculate average attendance rate
    const uniqueDates = [...new Set(attendance.map(a => a.date))];
    const avgAttendancePerDay = uniqueDates.length > 0 ? 
        (attendance.length / uniqueDates.length) : 0;
    const attendanceRate = members.length > 0 ? 
        ((avgAttendancePerDay / members.length) * 100).toFixed(0) : 0;
    
    // Calculate retention rate (members with active status)
    const activeCount = members.filter(m => getMembershipStatus(m.expiryDate) !== 'Expired').length;
    const retentionRate = members.length > 0 ? 
        ((activeCount / members.length) * 100).toFixed(0) : 0;
    
    // This month stats
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const newMembersThisMonth = members.filter(m => {
        const regDate = new Date(m.registeredDate);
        return regDate.getMonth() === currentMonth && regDate.getFullYear() === currentYear;
    }).length;
    
    const paymentsThisMonth = payments.filter(p => {
        const paymentDate = new Date(p.paymentDate);
        return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
    });
    
    const renewalsThisMonth = paymentsThisMonth.length - newMembersThisMonth;
    
    // Update UI
    document.getElementById('reportTotalRevenue').textContent = '$' + totalRevenue;
    document.getElementById('reportAvgAttendance').textContent = attendanceRate + '%';
    document.getElementById('reportRetention').textContent = retentionRate + '%';
    document.getElementById('reportNewMembers').textContent = newMembersThisMonth;
    document.getElementById('reportRenewals').textContent = Math.max(0, renewalsThisMonth);
    document.getElementById('reportPaymentCount').textContent = paymentsThisMonth.length;
}

// Alert System
function showAlert(elementId, message, type) {
    const alertDiv = document.getElementById(elementId);
    if (!alertDiv) return;
    
    alertDiv.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    
    setTimeout(() => {
        alertDiv.innerHTML = '';
    }, 5000);
}

// Update All Views
function updateAllViews() {
    renderMembers();
    renderPayments();
    renderAttendance();
    updateDashboard();
    updateReports();
}