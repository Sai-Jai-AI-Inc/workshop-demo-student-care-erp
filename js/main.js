// js/main.js — SPA router, event delegation, chart init.
// Entry point. ES Module.

import { users, students, communications } from './data.js';
import {
  renderLogin,
  renderShell,
  renderDashboard,
  renderStudents,
  renderStudentDetail,
} from './views.js';

// ─── Auth state ───────────────────────────────────────────────────────────────

let currentUser = null;

function loadSession() {
  try {
    const saved = sessionStorage.getItem('saijai_user');
    if (saved) currentUser = JSON.parse(saved);
  } catch (_) {}
}

function saveSession(user) {
  currentUser = user;
  sessionStorage.setItem('saijai_user', JSON.stringify(user));
}

function clearSession() {
  currentUser = null;
  sessionStorage.removeItem('saijai_user');
}

// ─── Router ───────────────────────────────────────────────────────────────────

function parseHash() {
  const raw = location.hash || '';
  // patterns: #login | #dashboard | #students | #students?filter=x | #student/S001 | #student/S001/tab
  const noHash = raw.replace(/^#/, '');
  const [pathPart, queryPart] = noHash.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const query = {};
  if (queryPart) {
    queryPart.split('&').forEach(pair => {
      const [k, v] = pair.split('=');
      if (k) query[k] = v || '';
    });
  }
  return { segments, query };
}

function route() {
  const app = document.getElementById('app');
  const { segments, query } = parseHash();
  const page = segments[0] || (currentUser ? 'dashboard' : 'login');

  // Not logged in → login
  if (!currentUser && page !== 'login') {
    location.hash = '#login';
    return;
  }

  // Logged in on login page → dashboard
  if (currentUser && page === 'login') {
    location.hash = '#dashboard';
    return;
  }

  let html = '';

  if (page === 'login') {
    html = renderLogin();
  } else if (page === 'dashboard') {
    html = renderShell(currentUser, '#dashboard', 'หน้าหลัก', renderDashboard(currentUser));
  } else if (page === 'students') {
    const filter = query.filter || null;
    const title = filter === 'attention' ? 'นักเรียนที่ต้องการความใส่ใจ' : 'รายชื่อนักเรียน';
    html = renderShell(currentUser, '#students', title, renderStudents(currentUser, filter));
  } else if (page === 'student') {
    const studentId = segments[1];
    const tab = segments[2] || 'academic';
    const s = students.find(s => s.id === studentId);
    const title = s ? `${s.firstName} ${s.lastName}` : 'ข้อมูลนักเรียน';
    html = renderShell(currentUser, '#students', title, renderStudentDetail(studentId, tab));
  } else if (page === 'reports') {
    html = renderShell(currentUser, '#reports', 'รายงานภาพรวม', renderReports(currentUser));
  } else {
    location.hash = '#dashboard';
    return;
  }

  app.innerHTML = html;
  afterRender(page, segments, query);
}

// ─── Post-render hooks ────────────────────────────────────────────────────────

function afterRender(page, segments, query) {
  // GPA chart on academic tab
  if (page === 'student' && (segments[2] || 'academic') === 'academic') {
    initGpaChart();
  }

  // Student search
  window.__searchStudents = function(val) {
    const tbody = document.getElementById('students-tbody');
    if (!tbody) return;
    const rows = tbody.querySelectorAll('tr');
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(val.toLowerCase()) ? '' : 'none';
    });
  };
}

function initGpaChart() {
  const canvas = document.getElementById('gpa-chart');
  if (!canvas) return;

  // Read data from data attributes (safe — no inline scripts needed)
  let labels, gpa;
  try {
    labels = JSON.parse(canvas.dataset.labels || '[]');
    gpa    = JSON.parse(canvas.dataset.values || '[]');
  } catch (_) { return; }
  if (!gpa.length) return;

  // Destroy previous chart if exists
  if (window.__gpaChartInstance) {
    window.__gpaChartInstance.destroy();
  }

  const Chart = window.Chart;
  if (!Chart) return;

  const colors = gpa.map(v => v >= 3.0 ? '#34a853' : v >= 2.0 ? '#fbbc04' : '#ea4335');

  window.__gpaChartInstance = new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'GPA',
        data: gpa,
        borderColor: '#1a73e8',
        backgroundColor: 'rgba(26,115,232,0.08)',
        borderWidth: 2.5,
        pointBackgroundColor: colors,
        pointBorderColor: colors,
        pointRadius: 5,
        fill: true,
        tension: 0.3,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => `GPA: ${ctx.parsed.y.toFixed(2)}`,
          },
        },
      },
      scales: {
        y: {
          min: 0,
          max: 4.0,
          ticks: {
            stepSize: 1,
            font: { family: 'Sarabun', size: 12 },
          },
          grid: { color: '#f0f0f0' },
        },
        x: {
          ticks: { font: { family: 'Sarabun', size: 12 } },
          grid: { display: false },
        },
      },
    },
  });

}

// ─── Reports view (admin) ──────────────────────────────────────────────────────

function renderReports(currentUser) {
  const advisors = users.filter(u => u.role === 'advisor');

  const advisorCards = advisors.map(adv => {
    const myStudents = students.filter(s => s.advisorId === adv.id);
    const atRisk = myStudents.filter(s => s.overallStatus === 'attention').length;
    const good = myStudents.filter(s => s.overallStatus === 'good').length;
    const pendingTasks = myStudents.reduce((acc, s) => {
      const comm = communications[s.id];
      if (!comm) return acc;
      return acc + comm.followups.filter(f => f.status !== 'done').length;
    }, 0);

    return `
    <div class="card">
      <div class="card-header">
        <span class="card-title">${adv.name}</span>
        <span class="badge badge-neutral">${adv.classes.join(', ')}</span>
      </div>
      <div class="card-body">
        <div class="info-grid">
          <div class="info-item">
            <span class="info-label">นักเรียนทั้งหมด</span>
            <span class="info-value" style="font-size:20px;font-weight:700">${myStudents.length}</span>
          </div>
          <div class="info-item">
            <span class="info-label">ต้องใส่ใจ</span>
            <span class="info-value" style="font-size:20px;font-weight:700;color:var(--color-danger)">${atRisk}</span>
          </div>
          <div class="info-item">
            <span class="info-label">สถานะดี</span>
            <span class="info-value" style="font-size:20px;font-weight:700;color:var(--color-success)">${good}</span>
          </div>
          <div class="info-item">
            <span class="info-label">งานค้างติดตาม</span>
            <span class="info-value" style="font-size:20px;font-weight:700;color:var(--color-warning)">${pendingTasks}</span>
          </div>
        </div>
      </div>
    </div>`;
  }).join('');

  // Overall stats
  const totalStudents = students.length;
  const totalAtRisk = students.filter(s => s.overallStatus === 'attention').length;
  const totalGood = students.filter(s => s.overallStatus === 'good').length;
  const totalBehaviorHigh = students.filter(s => s.behaviorRisk === 'high').length;
  const totalWellbeingHigh = students.filter(s => s.wellbeingRisk === 'high').length;
  const totalAcademicHigh = students.filter(s => s.academicRisk === 'high').length;

  return `
  <div class="stats-grid" style="margin-bottom:var(--space-lg)">
    <div class="stat-card">
      <div class="stat-header">
        <div><div class="stat-number">${totalStudents}</div><div class="stat-label">นักเรียนทั้งหมด</div></div>
        <div class="stat-icon stat-icon-blue"><span class="material-symbols-outlined">group</span></div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div><div class="stat-number" style="color:var(--color-danger)">${totalAtRisk}</div><div class="stat-label">ต้องการความใส่ใจ</div></div>
        <div class="stat-icon stat-icon-red"><span class="material-symbols-outlined">warning</span></div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div><div class="stat-number" style="color:var(--color-success)">${totalGood}</div><div class="stat-label">สถานะดี</div></div>
        <div class="stat-icon stat-icon-green"><span class="material-symbols-outlined">check_circle</span></div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div><div class="stat-number" style="color:var(--color-warning)">${advisors.length}</div><div class="stat-label">อาจารย์ที่ปรึกษา</div></div>
        <div class="stat-icon stat-icon-amber"><span class="material-symbols-outlined">supervisor_account</span></div>
      </div>
    </div>
  </div>

  <div class="card row-gap">
    <div class="card-header"><span class="card-title">ความเสี่ยงตามมิติ (นักเรียนระดับสูง)</span></div>
    <div class="card-body">
      <div class="info-grid" style="grid-template-columns:repeat(3,1fr)">
        <div class="info-item" style="text-align:center;padding:var(--space-md)">
          <span style="font-size:32px;font-weight:700;color:var(--color-danger)">${totalAcademicHigh}</span>
          <span class="info-label" style="display:block;margin-top:4px">วิชาการ (สูง)</span>
        </div>
        <div class="info-item" style="text-align:center;padding:var(--space-md)">
          <span style="font-size:32px;font-weight:700;color:var(--color-danger)">${totalWellbeingHigh}</span>
          <span class="info-label" style="display:block;margin-top:4px">สุขภาวะ (สูง)</span>
        </div>
        <div class="info-item" style="text-align:center;padding:var(--space-md)">
          <span style="font-size:32px;font-weight:700;color:var(--color-danger)">${totalBehaviorHigh}</span>
          <span class="info-label" style="display:block;margin-top:4px">พฤติกรรม (สูง)</span>
        </div>
      </div>
    </div>
  </div>

  <div style="margin-bottom:var(--space-sm)">
    <h3 style="font-size:15px;font-weight:600;margin-bottom:var(--space-md)">ภาพรวมรายอาจารย์ที่ปรึกษา</h3>
    <div class="two-col">${advisorCards}</div>
  </div>`;
}

// ─── Event delegation ──────────────────────────────────────────────────────────

document.addEventListener('click', function(e) {
  const target = e.target.closest('[data-action]');
  if (!target) return;

  const action = target.dataset.action;

  if (action === 'navigate') {
    e.preventDefault();
    const hash = target.dataset.hash;
    if (hash) {
      location.hash = hash;
    }
    return;
  }

  if (action === 'quick-login') {
    e.preventDefault();
    const userId = target.dataset.userid;
    const user = users.find(u => u.id === userId);
    if (user) {
      saveSession(user);
      location.hash = '#dashboard';
    }
    return;
  }

  if (action === 'logout') {
    e.preventDefault();
    clearSession();
    location.hash = '#login';
    return;
  }
});

// ─── Toast notification ───────────────────────────────────────────────────────

function showToast(message, type = 'info') {
  const existing = document.getElementById('toast');
  if (existing) existing.remove();

  const colors = {
    error:   { bg: 'var(--color-danger-bg)',  border: 'var(--color-danger)',  color: 'var(--color-danger)' },
    success: { bg: 'var(--color-success-bg)', border: 'var(--color-success)', color: 'var(--color-success)' },
    info:    { bg: 'var(--color-primary-light)', border: 'var(--color-primary)', color: 'var(--color-primary)' },
  };
  const c = colors[type] || colors.info;

  const toast = document.createElement('div');
  toast.id = 'toast';
  toast.style.cssText = `
    position: fixed; bottom: 24px; right: 24px; z-index: 9999;
    background: ${c.bg}; border: 1px solid ${c.border}; color: ${c.color};
    padding: 12px 20px; border-radius: 10px;
    font-family: 'Sarabun', sans-serif; font-size: 14px; font-weight: 500;
    box-shadow: 0 4px 16px rgba(0,0,0,0.12);
    animation: fadeIn 200ms ease;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}

// ─── Init ─────────────────────────────────────────────────────────────────────

loadSession();
window.addEventListener('hashchange', route);

// First load
if (!location.hash || location.hash === '#') {
  location.hash = currentUser ? '#dashboard' : '#login';
} else {
  route();
}
