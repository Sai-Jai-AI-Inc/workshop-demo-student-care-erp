// js/views.js — View render functions. Returns HTML strings.
// ES Module — imports data.

import {
  school, users, students, academics, wellbeings, behaviors, communications,
  getStudentById, getUserById, getStudentsByAdvisor,
  getRiskLabel, getStatusLabel, getMoodLabel, getFollowupStatusLabel,
  getPendingFollowupsCount, getAtRiskStudents,
} from './data.js';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function riskBadge(level) {
  const map = {
    high:   `<span class="badge badge-danger"><span class="risk-dot risk-dot-high"></span>${getRiskLabel(level)}</span>`,
    medium: `<span class="badge badge-warning"><span class="risk-dot risk-dot-medium"></span>${getRiskLabel(level)}</span>`,
    low:    `<span class="badge badge-success"><span class="risk-dot risk-dot-low"></span>${getRiskLabel(level)}</span>`,
  };
  return map[level] || `<span class="badge badge-neutral">${level}</span>`;
}

function statusBadge(status) {
  const map = {
    attention: `<span class="badge badge-danger">${getStatusLabel(status)}</span>`,
    fair:      `<span class="badge badge-warning">${getStatusLabel(status)}</span>`,
    good:      `<span class="badge badge-success">${getStatusLabel(status)}</span>`,
  };
  return map[status] || `<span class="badge badge-neutral">${status}</span>`;
}

function followupStatusBadge(status) {
  const map = {
    overdue:     `<span class="badge badge-danger">${getFollowupStatusLabel(status)}</span>`,
    in_progress: `<span class="badge badge-blue">${getFollowupStatusLabel(status)}</span>`,
    pending:     `<span class="badge badge-neutral">${getFollowupStatusLabel(status)}</span>`,
    done:        `<span class="badge badge-success">${getFollowupStatusLabel(status)}</span>`,
  };
  return map[status] || `<span class="badge badge-neutral">${status}</span>`;
}

function initials(s) {
  return (s.firstName || '').charAt(0) + (s.lastName || '').charAt(0);
}

function formatDate(iso) {
  if (!iso) return '-';
  const d = new Date(iso.replace('2568', '2025').replace('2567', '2024').replace('2566', '2023'));
  return iso; // show as-is Thai format
}

function gpaColor(gpa) {
  if (gpa >= 3.0) return 'gpa-high';
  if (gpa >= 2.0) return 'gpa-medium';
  return 'gpa-low';
}

function gradeBarClass(risk) {
  return { high: 'grade-bar-low', medium: 'grade-bar-medium', low: 'grade-bar-high' }[risk] || 'grade-bar-high';
}

function gradeLetterClass(grade) {
  if (grade.startsWith('A')) return 'grade-A';
  if (grade.startsWith('B')) return 'grade-B';
  if (grade.startsWith('C')) return 'grade-C';
  if (grade.startsWith('D')) return 'grade-D';
  if (grade === 'F') return 'grade-F';
  return '';
}

function contactIcon(method) {
  const map = { 'โทรศัพท์': 'call', 'Line': 'chat', 'นัดพบที่โรงเรียน': 'groups', 'อีเมล': 'mail' };
  return map[method] || 'chat';
}

// ─── Sidebar ───────────────────────────────────────────────────────────────────

export function renderSidebar(currentUser, currentHash) {
  const isAdmin = currentUser.role === 'admin';
  const active = (hash) => currentHash === hash ? 'active' : '';

  return `
  <aside class="sidebar">
    <div class="nav-brand">
      <div class="nav-brand-icon">ใจ</div>
      <div class="nav-brand-text">
        <span class="nav-brand-name">สายใจ ERP</span>
        <span class="nav-brand-sub">${school.shortName}</span>
      </div>
    </div>

    <nav class="nav-section">
      <div class="nav-section-label">เมนูหลัก</div>

      <button class="nav-link ${active('#dashboard')}" data-action="navigate" data-hash="#dashboard">
        <span class="material-symbols-outlined">dashboard</span>
        หน้าหลัก
      </button>

      <button class="nav-link ${active('#students')}" data-action="navigate" data-hash="#students">
        <span class="material-symbols-outlined">group</span>
        นักเรียน
      </button>

      ${isAdmin ? `
      <button class="nav-link ${active('#reports')}" data-action="navigate" data-hash="#reports">
        <span class="material-symbols-outlined">bar_chart</span>
        รายงาน
      </button>
      ` : ''}

      <div class="nav-section-label" style="margin-top:12px">ข้อมูลด่วน</div>

      <button class="nav-link" data-action="navigate" data-hash="#students?filter=attention">
        <span class="material-symbols-outlined">warning</span>
        นักเรียนต้องใส่ใจ
      </button>

      <button class="nav-link" data-action="navigate" data-hash="#students?filter=followup">
        <span class="material-symbols-outlined">task_alt</span>
        รอติดตาม
      </button>
    </nav>

    <div class="nav-footer">
      <div class="nav-user">
        <div class="nav-user-avatar">${currentUser.avatar}</div>
        <div class="nav-user-info">
          <div class="nav-user-name">${currentUser.shortName}</div>
          <div class="nav-user-role">${currentUser.role === 'admin' ? 'ผู้บริหาร' : 'อาจารย์ที่ปรึกษา'}</div>
        </div>
        <button class="btn btn-sm btn-secondary" data-action="logout" title="ออกจากระบบ" style="padding:6px;">
          <span class="material-symbols-outlined" style="font-size:16px">logout</span>
        </button>
      </div>
    </div>
  </aside>`;
}

// ─── App shell ────────────────────────────────────────────────────────────────

export function renderShell(currentUser, currentHash, pageTitle, pageContent) {
  return `
  <div class="app-shell">
    ${renderSidebar(currentUser, currentHash)}
    <div class="main-area">
      <div class="topbar">
        <span class="topbar-title">${pageTitle}</span>
        <div class="topbar-actions">
          <span style="font-size:13px;color:var(--color-text-muted)">ภาคเรียนที่ ${school.term}/${school.year}</span>
        </div>
      </div>
      <div class="page-content">
        ${pageContent}
      </div>
    </div>
  </div>`;
}

// ─── Login ────────────────────────────────────────────────────────────────────

export function renderLogin() {
  return `
  <div class="login-page">
    <div class="login-card">
      <div class="login-logo">
        <div class="login-logo-icon">ใจ</div>
        <div class="login-logo-title">สายใจ ERP</div>
        <div class="login-logo-sub">ระบบดูแลนักเรียนแบบองค์รวม<br>${school.name}</div>
      </div>

      <div class="login-role-btns">
        <button class="login-role-btn" data-action="quick-login" data-userid="T001">
          <span class="material-symbols-outlined">person</span>
          <span class="login-role-btn-label">อาจารย์ที่ปรึกษา</span>
          <span class="login-role-btn-sub">อ.กนกวรรณ</span>
        </button>
        <button class="login-role-btn" data-action="quick-login" data-userid="T002">
          <span class="material-symbols-outlined">person</span>
          <span class="login-role-btn-label">อาจารย์ที่ปรึกษา</span>
          <span class="login-role-btn-sub">อ.สมศักดิ์</span>
        </button>
        <button class="login-role-btn" data-action="quick-login" data-userid="A001">
          <span class="material-symbols-outlined">admin_panel_settings</span>
          <span class="login-role-btn-label">ผู้บริหาร</span>
          <span class="login-role-btn-sub">ผอ.วิมลรัตน์</span>
        </button>
      </div>

      <p style="text-align:center;font-size:12px;color:var(--color-text-muted);margin-top:20px;">
        กดปุ่มด้านบนเพื่อเข้าสู่ระบบในบทบาทที่ต้องการ
      </p>
    </div>
  </div>`;
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export function renderDashboard(currentUser) {
  const isAdmin = currentUser.role === 'admin';
  const myStudents = isAdmin ? students : getStudentsByAdvisor(currentUser.id);
  const atRisk = myStudents.filter(s => s.overallStatus === 'attention');
  const pendingFollowups = getPendingFollowupsCount(currentUser.id);
  const goodStanding = myStudents.filter(s => s.overallStatus === 'good');

  const atRiskRows = atRisk.map(s => {
    const flags = [];
    if (s.academicRisk === 'high')   flags.push(`<span class="badge badge-danger">วิชาการ</span>`);
    if (s.wellbeingRisk === 'high')  flags.push(`<span class="badge badge-danger">สุขภาวะ</span>`);
    if (s.behaviorRisk === 'high')   flags.push(`<span class="badge badge-danger">พฤติกรรม</span>`);
    if (s.academicRisk === 'medium') flags.push(`<span class="badge badge-warning">วิชาการ</span>`);
    if (s.wellbeingRisk === 'medium')flags.push(`<span class="badge badge-warning">สุขภาวะ</span>`);
    if (s.behaviorRisk === 'medium') flags.push(`<span class="badge badge-warning">พฤติกรรม</span>`);
    const advisor = getUserById(s.advisorId);
    return `
    <li class="alert-item" data-action="navigate" data-hash="#student/${s.id}">
      <div class="alert-avatar">${initials(s)}</div>
      <div class="alert-info">
        <div class="alert-name">${s.firstName} ${s.lastName} (${s.nickName})</div>
        <div class="alert-detail">${s.class} · ${advisor ? advisor.shortName : ''}</div>
      </div>
      <div class="alert-flags">${flags.join('')}</div>
      <span class="material-symbols-outlined" style="color:var(--color-text-muted);font-size:18px">chevron_right</span>
    </li>`;
  }).join('');

  const recentActivities = [
    { time: '2 ชม.ที่แล้ว', text: 'บันทึกพฤติกรรม: พิชัย บุญมาก — ข่มขู่น้องปีล่าง', color: 'var(--color-danger)' },
    { time: 'เมื่อวาน',    text: 'ติดต่อผู้ปกครอง: ประภา ทองดี — เรื่องสุขภาวะนักเรียน', color: 'var(--color-primary)' },
    { time: '2 วันที่แล้ว', text: 'เพิ่มบันทึกสุขภาวะ: รัชนี เพชรดี — ระดับ 2/5', color: '#fbbc04' },
    { time: '3 วันที่แล้ว', text: 'ตั้งงานติดตาม: สมชาย วงศ์สุวรรณ — นัดพบผู้ปกครอง', color: 'var(--color-success)' },
    { time: '5 วันที่แล้ว', text: 'อัปเดตผลการเรียน: ธนชัย ชัยมงคล — GPA 1.6', color: 'var(--color-danger)' },
  ];

  const activityHtml = recentActivities.map(a => `
    <div class="activity-item">
      <div class="activity-dot" style="background:${a.color}"></div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>`).join('');

  return `
  <div class="stats-grid">
    <div class="stat-card">
      <div class="stat-header">
        <div>
          <div class="stat-number">${myStudents.length}</div>
          <div class="stat-label">นักเรียนทั้งหมด</div>
        </div>
        <div class="stat-icon stat-icon-blue">
          <span class="material-symbols-outlined">group</span>
        </div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div>
          <div class="stat-number" style="color:var(--color-danger)">${atRisk.length}</div>
          <div class="stat-label">ต้องการความใส่ใจ</div>
        </div>
        <div class="stat-icon stat-icon-red">
          <span class="material-symbols-outlined">warning</span>
        </div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div>
          <div class="stat-number" style="color:var(--color-warning)">${pendingFollowups}</div>
          <div class="stat-label">รอติดตาม</div>
        </div>
        <div class="stat-icon stat-icon-amber">
          <span class="material-symbols-outlined">task_alt</span>
        </div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-header">
        <div>
          <div class="stat-number" style="color:var(--color-success)">${goodStanding.length}</div>
          <div class="stat-label">สถานะดี</div>
        </div>
        <div class="stat-icon stat-icon-green">
          <span class="material-symbols-outlined">check_circle</span>
        </div>
      </div>
    </div>
  </div>

  <div class="dashboard-grid">
    <div class="card">
      <div class="card-header">
        <span class="card-title">
          <span class="material-symbols-outlined" style="font-size:18px;color:var(--color-danger);vertical-align:middle">warning</span>
          นักเรียนที่ต้องการความใส่ใจ
        </span>
        <button class="btn btn-sm btn-secondary" data-action="navigate" data-hash="#students?filter=attention">
          ดูทั้งหมด
        </button>
      </div>
      ${atRisk.length > 0
        ? `<ul class="alert-list">${atRiskRows}</ul>`
        : `<div class="empty-state"><span class="material-symbols-outlined">check_circle</span><p>ไม่มีนักเรียนที่ต้องให้ความใส่ใจเป็นพิเศษ</p></div>`}
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">กิจกรรมล่าสุด</span>
      </div>
      <div class="card-body-sm">
        ${activityHtml}
      </div>
    </div>
  </div>`;
}

// ─── Students list ─────────────────────────────────────────────────────────────

export function renderStudents(currentUser, filter) {
  const isAdmin = currentUser.role === 'admin';
  let list = isAdmin ? students : getStudentsByAdvisor(currentUser.id);

  if (filter === 'attention') {
    list = list.filter(s => s.overallStatus === 'attention');
  }

  const rows = list.map(s => {
    const advisor = getUserById(s.advisorId);
    const comm = communications[s.id] || { followups: [] };
    const pendingTasks = comm.followups.filter(f => f.status !== 'done').length;
    const hasOverdue = comm.followups.some(f => f.status === 'overdue');

    return `
    <tr data-action="navigate" data-hash="#student/${s.id}">
      <td>
        <div class="student-name-cell">
          <div class="student-mini-avatar">${initials(s)}</div>
          <div>
            <div class="student-mini-name">${s.firstName} ${s.lastName}</div>
            <div class="student-mini-nick">(${s.nickName}) ${s.class}</div>
          </div>
        </div>
      </td>
      ${isAdmin ? `<td style="font-size:13px;color:var(--color-text-muted)">${advisor ? advisor.shortName : '-'}</td>` : ''}
      <td>${riskBadge(s.academicRisk)}</td>
      <td>${riskBadge(s.wellbeingRisk)}</td>
      <td>${riskBadge(s.behaviorRisk)}</td>
      <td>
        ${pendingTasks > 0
          ? `<span class="badge ${hasOverdue ? 'badge-danger' : 'badge-warning'}">${pendingTasks} งาน</span>`
          : `<span class="badge badge-success">ไม่มีค้างชำระ</span>`}
      </td>
      <td>${statusBadge(s.overallStatus)}</td>
      <td>
        <button class="btn btn-sm btn-secondary" data-action="navigate" data-hash="#student/${s.id}">
          <span class="material-symbols-outlined">arrow_forward</span>
          ดูข้อมูล
        </button>
      </td>
    </tr>`;
  }).join('');

  const filterBtnActive = (f) => filter === f
    ? 'btn btn-primary btn-sm'
    : 'btn btn-secondary btn-sm';

  return `
  <div class="search-filter-bar">
    <div class="search-input-wrap">
      <span class="material-symbols-outlined">search</span>
      <input class="search-input" id="student-search" placeholder="ค้นหาชื่อ นักเรียน..." oninput="window.__searchStudents(this.value)">
    </div>
    <button class="${filterBtnActive(null)}" data-action="navigate" data-hash="#students">ทั้งหมด</button>
    <button class="${filterBtnActive('attention')}" data-action="navigate" data-hash="#students?filter=attention">
      <span class="material-symbols-outlined">warning</span> ต้องใส่ใจ
    </button>
  </div>

  <div class="card">
    <div class="card-header">
      <span class="card-title">รายชื่อนักเรียน (${list.length} คน)</span>
    </div>
    <div class="table-wrap">
      <table class="data-table" id="students-table">
        <thead>
          <tr>
            <th>นักเรียน</th>
            ${isAdmin ? '<th>อาจารย์ที่ปรึกษา</th>' : ''}
            <th>วิชาการ</th>
            <th>สุขภาวะ</th>
            <th>พฤติกรรม</th>
            <th>งานติดตาม</th>
            <th>สถานะรวม</th>
            <th></th>
          </tr>
        </thead>
        <tbody id="students-tbody">
          ${rows}
        </tbody>
      </table>
    </div>
  </div>`;
}

// ─── Student detail ────────────────────────────────────────────────────────────

export function renderStudentDetail(studentId, tab = 'academic') {
  const s = getStudentById(studentId);
  if (!s) return `<div class="empty-state"><p>ไม่พบข้อมูลนักเรียน</p></div>`;

  const advisor = getUserById(s.advisorId);
  const acad = academics[studentId];
  const well = wellbeings[studentId];
  const beh = behaviors[studentId];
  const comm = communications[studentId];

  // Count issues for tab badges
  const behaviorIssues = beh ? beh.incidents.filter(i => !i.resolved).length : 0;
  const followupIssues = comm ? comm.followups.filter(f => f.status === 'overdue').length : 0;
  const wellbeingIssues = well && well.overallScore <= 2 ? 1 : 0;

  const tabBadge = (n) => n > 0 ? `<span class="tab-badge">${n}</span>` : '';

  const profileHeader = `
  <div class="page-header">
    <button class="back-btn" data-action="navigate" data-hash="#students">
      <span class="material-symbols-outlined">arrow_back</span> กลับ
    </button>
  </div>

  <div class="student-profile-header">
    <div class="student-big-avatar">${initials(s)}</div>
    <div class="student-profile-info">
      <div class="student-profile-name">${s.firstName} ${s.lastName}</div>
      <div class="student-profile-meta">
        ชื่อเล่น: ${s.nickName} &nbsp;·&nbsp; ${s.class} &nbsp;·&nbsp; ${s.gender === 'M' ? 'ชาย' : 'หญิง'}
        &nbsp;·&nbsp; ${advisor ? advisor.shortName : ''}
      </div>
      <div class="student-profile-badges">
        ${statusBadge(s.overallStatus)}
        <span class="badge badge-neutral"><span class="material-symbols-outlined" style="font-size:12px">call</span>${s.parentPhone}</span>
        <span class="badge badge-neutral">${s.parentName}</span>
      </div>
    </div>
    <div class="student-profile-actions">
      <button class="btn btn-sm btn-primary" data-action="navigate" data-hash="#student/${s.id}/communication">
        <span class="material-symbols-outlined">add_task</span> เพิ่มงานติดตาม
      </button>
      <button class="btn btn-sm btn-secondary">
        <span class="material-symbols-outlined">print</span> พิมพ์
      </button>
    </div>
  </div>`;

  const tabs = `
  <div class="tab-bar">
    <button class="tab-btn ${tab === 'academic' ? 'active' : ''}" data-action="navigate" data-hash="#student/${s.id}/academic">
      <span class="material-symbols-outlined">school</span> วิชาการ
    </button>
    <button class="tab-btn ${tab === 'wellbeing' ? 'active' : ''}" data-action="navigate" data-hash="#student/${s.id}/wellbeing">
      <span class="material-symbols-outlined">favorite</span> สุขภาวะ ${tabBadge(wellbeingIssues)}
    </button>
    <button class="tab-btn ${tab === 'behavior' ? 'active' : ''}" data-action="navigate" data-hash="#student/${s.id}/behavior">
      <span class="material-symbols-outlined">shield</span> พฤติกรรม ${tabBadge(behaviorIssues)}
    </button>
    <button class="tab-btn ${tab === 'communication' ? 'active' : ''}" data-action="navigate" data-hash="#student/${s.id}/communication">
      <span class="material-symbols-outlined">forum</span> การสื่อสาร ${tabBadge(followupIssues)}
    </button>
  </div>
  <div style="margin-top:var(--space-md)"></div>`;

  let tabContent = '';

  if (tab === 'academic') tabContent = renderAcademicTab(acad, s);
  else if (tab === 'wellbeing') tabContent = renderWellbeingTab(well, s);
  else if (tab === 'behavior') tabContent = renderBehaviorTab(beh, s);
  else if (tab === 'communication') tabContent = renderCommunicationTab(comm, s);

  return profileHeader + tabs + tabContent;
}

// ─── Academic tab ─────────────────────────────────────────────────────────────

function renderAcademicTab(acad, s) {
  if (!acad) return `<div class="empty-state"><span class="material-symbols-outlined">school</span><p>ยังไม่มีข้อมูลวิชาการ</p></div>`;

  const gpaClass = gpaColor(acad.currentGPA);
  const attendColor = acad.attendance >= 90 ? 'var(--color-success)' : acad.attendance >= 75 ? 'var(--color-warning)' : 'var(--color-danger)';

  const subjectRows = acad.subjects.map(sub => `
    <tr>
      <td>${sub.name}</td>
      <td>
        <div class="grade-score-bar">
          <div class="grade-bar-track">
            <div class="grade-bar-fill ${gradeBarClass(sub.risk)}" style="width:${sub.score}%"></div>
          </div>
          <span style="font-size:13px;min-width:28px;text-align:right">${sub.score}</span>
        </div>
      </td>
      <td><span class="grade-letter ${gradeLetterClass(sub.grade)}">${sub.grade}</span></td>
      <td>${riskBadge(sub.risk)}</td>
    </tr>`).join('');

  const gpaLabels = JSON.stringify(acad.gpaHistory.map(g => g.term));
  const gpaValues = JSON.stringify(acad.gpaHistory.map(g => g.gpa));

  return `
  <div class="two-col">
    <div class="card row-gap">
      <div class="card-header"><span class="card-title">GPA ปัจจุบัน</span></div>
      <div class="card-body" style="text-align:center;padding:var(--space-lg)">
        <div class="gpa-big ${gpaClass}">${acad.currentGPA.toFixed(1)}</div>
        <div style="font-size:13px;color:var(--color-text-muted);margin-top:4px">เกรดเฉลี่ยสะสม</div>
      </div>
    </div>
    <div class="card row-gap">
      <div class="card-header"><span class="card-title">การเข้าเรียน</span></div>
      <div class="card-body">
        <div class="attendance-bar">
          <div class="attendance-pct" style="color:${attendColor}">${acad.attendance}%</div>
          <div>
            <div style="font-size:14px;font-weight:500;">การเข้าเรียน</div>
            <div class="attendance-label">${acad.attendance >= 90 ? 'สม่ำเสมอ ✓' : acad.attendance >= 75 ? 'ต้องปรับปรุง' : 'ขาดเรียนบ่อย ⚠'}</div>
          </div>
        </div>
        <div class="grade-bar-track" style="height:8px">
          <div class="grade-bar-fill ${acad.attendance >= 90 ? 'grade-bar-high' : acad.attendance >= 75 ? 'grade-bar-medium' : 'grade-bar-low'}" style="width:${acad.attendance}%"></div>
        </div>
      </div>
    </div>
  </div>

  <div class="card row-gap">
    <div class="card-header"><span class="card-title">แนวโน้ม GPA (4 เทอมที่ผ่านมา)</span></div>
    <div class="card-body">
      <div class="chart-wrap">
        <canvas id="gpa-chart"
          data-labels='${gpaLabels}'
          data-values='${gpaValues}'></canvas>
      </div>
    </div>
  </div>

  <div class="card row-gap">
    <div class="card-header"><span class="card-title">ผลการเรียนรายวิชา</span></div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>วิชา</th><th>คะแนน</th><th>เกรด</th><th>ความเสี่ยง</th></tr></thead>
        <tbody>${subjectRows}</tbody>
      </table>
    </div>
  </div>

  <div class="card">
    <div class="card-header"><span class="card-title">บันทึกอาจารย์</span></div>
    <div class="card-body">
      <p style="font-size:14px;line-height:1.7">${acad.notes}</p>
    </div>
  </div>`;
}

// ─── Wellbeing tab ────────────────────────────────────────────────────────────

function renderWellbeingTab(well, s) {
  if (!well) return `<div class="empty-state"><span class="material-symbols-outlined">favorite</span><p>ยังไม่มีข้อมูลสุขภาวะ</p></div>`;

  const scoreEmoji = ['', '😢', '😔', '😐', '😊', '😄'][well.overallScore] || '😐';
  const scoreLabel = getMoodLabel(well.overallScore);
  const scoreColor = well.overallScore >= 4 ? 'var(--color-success)' : well.overallScore >= 3 ? 'var(--color-warning)' : 'var(--color-danger)';

  const moodEntries = well.entries.map(e => `
    <div class="mood-entry">
      <div class="mood-emoji">${e.emoji}</div>
      <div class="mood-info">
        <div class="mood-label">${e.label}</div>
        <div class="mood-date">${e.date}</div>
        ${e.note && e.note !== '-' ? `<div class="mood-note">${e.note}</div>` : ''}
      </div>
    </div>`).join('');

  const flagsHtml = well.riskFlags.length > 0
    ? `<div class="risk-flags">${well.riskFlags.map(f => `<span class="badge badge-danger"><span class="material-symbols-outlined" style="font-size:12px">flag</span>${f}</span>`).join('')}</div>`
    : `<span class="badge badge-success">ไม่มีสัญญาณเตือน</span>`;

  return `
  <div class="two-col">
    <div class="card row-gap">
      <div class="card-header"><span class="card-title">สุขภาวะโดยรวม</span></div>
      <div class="card-body" style="text-align:center;padding:var(--space-xl) var(--space-lg)">
        <div style="font-size:48px;margin-bottom:8px">${scoreEmoji}</div>
        <div style="font-size:24px;font-weight:700;color:${scoreColor}">${scoreLabel}</div>
        <div style="font-size:13px;color:var(--color-text-muted);margin-top:4px">${well.overallScore}/5</div>
      </div>
    </div>
    <div class="card row-gap">
      <div class="card-header"><span class="card-title">สัญญาณเตือน</span></div>
      <div class="card-body">
        ${flagsHtml}
        ${well.riskFlags.length > 0 ? `
        <div style="margin-top:var(--space-md)">
          <button class="btn btn-primary btn-sm">
            <span class="material-symbols-outlined">psychology</span>
            ส่งพบนักจิตวิทยา
          </button>
        </div>` : ''}
      </div>
    </div>
  </div>

  <div class="two-col">
    <div class="card">
      <div class="card-header">
        <span class="card-title">บันทึกสุขภาวะรายสัปดาห์</span>
        <button class="btn btn-sm btn-primary">
          <span class="material-symbols-outlined">add</span> บันทึกใหม่
        </button>
      </div>
      <div class="card-body-sm">
        ${moodEntries}
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">บันทึกนักจิตวิทยา / แนะแนว</span></div>
      <div class="card-body">
        <div class="counselor-note-box">
          <span class="material-symbols-outlined" style="font-size:16px;vertical-align:middle;margin-right:4px">psychology</span>
          ${well.counselorNotes}
        </div>
      </div>
    </div>
  </div>`;
}

// ─── Behavior tab ──────────────────────────────────────────────────────────────

function renderBehaviorTab(beh, s) {
  if (!beh) return `<div class="empty-state"><span class="material-symbols-outlined">shield</span><p>ยังไม่มีข้อมูลพฤติกรรม</p></div>`;

  const severityBadge = (sev) => {
    const map = { high: 'badge-danger', medium: 'badge-warning', low: 'badge-neutral' };
    const label = { high: 'รุนแรง', medium: 'ปานกลาง', low: 'เล็กน้อย' };
    return `<span class="badge ${map[sev] || 'badge-neutral'}">${label[sev] || sev}</span>`;
  };

  const incidents = beh.incidents.length > 0
    ? beh.incidents.map(i => `
      <div class="incident-item">
        <div class="incident-header">
          <span class="incident-type">${i.type}</span>
          <span class="incident-date">${i.date}</span>
        </div>
        <div class="incident-desc">${i.description}</div>
        <div style="display:flex;align-items:center;gap:var(--space-sm);flex-wrap:wrap">
          ${severityBadge(i.severity)}
          ${i.resolved
            ? `<span class="badge badge-success"><span class="material-symbols-outlined" style="font-size:12px">check</span>แก้ไขแล้ว</span>`
            : `<span class="badge badge-danger"><span class="material-symbols-outlined" style="font-size:12px">pending</span>อยู่ระหว่างดำเนินการ</span>`}
          <span class="incident-action" style="color:var(--color-text-muted)">การดำเนินการ: ${i.action}</span>
        </div>
      </div>`).join('')
    : `<div class="empty-state" style="padding:32px">
        <span class="material-symbols-outlined">check_circle</span>
        <p>ไม่มีบันทึกเหตุการณ์</p>
      </div>`;

  const recognitions = beh.recognitions.length > 0
    ? beh.recognitions.map(r => `
      <div class="recognition-item">
        <span class="material-symbols-outlined">star</span>
        <div>
          <div style="font-weight:500">${r.type}</div>
          <div style="font-size:12px;color:var(--color-text-muted)">${r.date} · ${r.description}</div>
        </div>
      </div>`).join('')
    : `<div style="font-size:13px;color:var(--color-text-muted);padding:var(--space-sm) 0">ยังไม่มีบันทึกการยกย่อง</div>`;

  return `
  <div class="card row-gap">
    <div class="card-header">
      <span class="card-title">
        <span class="material-symbols-outlined" style="font-size:18px;vertical-align:middle;margin-right:4px">warning</span>
        เหตุการณ์พฤติกรรม (${beh.incidents.length})
      </span>
      <button class="btn btn-sm btn-primary">
        <span class="material-symbols-outlined">add</span> บันทึกเหตุการณ์
      </button>
    </div>
    <div class="card-body">${incidents}</div>
  </div>

  <div class="card">
    <div class="card-header">
      <span class="card-title">
        <span class="material-symbols-outlined" style="font-size:18px;vertical-align:middle;color:var(--color-success);margin-right:4px">star</span>
        การยกย่องชมเชย (${beh.recognitions.length})
      </span>
      <button class="btn btn-sm btn-success-soft">
        <span class="material-symbols-outlined">add</span> บันทึกคำชม
      </button>
    </div>
    <div class="card-body">${recognitions}</div>
  </div>`;
}

// ─── Communication tab ────────────────────────────────────────────────────────

function renderCommunicationTab(comm, s) {
  if (!comm) return `<div class="empty-state"><span class="material-symbols-outlined">forum</span><p>ยังไม่มีข้อมูลการสื่อสาร</p></div>`;

  const contacts = comm.contacts.length > 0
    ? comm.contacts.map(c => `
      <div class="contact-item">
        <div class="contact-icon">
          <span class="material-symbols-outlined">${contactIcon(c.method)}</span>
        </div>
        <div class="contact-info">
          <div class="contact-topic">${c.topic}</div>
          <div class="contact-meta">${c.date} · ${c.method} · ${c.staff}</div>
          <div class="contact-outcome">${c.outcome}</div>
        </div>
      </div>`).join('')
    : `<div style="font-size:13px;color:var(--color-text-muted);padding:var(--space-sm) 0">ยังไม่มีบันทึกการติดต่อ</div>`;

  const followups = comm.followups.length > 0
    ? comm.followups.map(f => `
      <div class="followup-item ${f.status}">
        <div class="followup-check ${f.status === 'done' ? 'done' : ''}"></div>
        <div class="followup-body">
          <div class="followup-task">${f.task}</div>
          <div class="followup-meta">
            <span>กำหนด: ${f.dueDate}</span>
            <span>ผู้รับผิดชอบ: ${f.assignee}</span>
            ${followupStatusBadge(f.status)}
          </div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0">
          ${f.status !== 'done' ? `<button class="btn btn-sm btn-success-soft" title="เสร็จสิ้น"><span class="material-symbols-outlined" style="font-size:16px">check</span></button>` : ''}
        </div>
      </div>`).join('')
    : `<div style="font-size:13px;color:var(--color-text-muted);padding:var(--space-sm) 0">ไม่มีงานติดตาม</div>`;

  return `
  <div class="card row-gap">
    <div class="card-header">
      <span class="card-title">
        <span class="material-symbols-outlined" style="font-size:18px;vertical-align:middle;margin-right:4px">forum</span>
        ประวัติการติดต่อผู้ปกครอง (${comm.contacts.length})
      </span>
      <button class="btn btn-sm btn-primary">
        <span class="material-symbols-outlined">add</span> บันทึกการติดต่อ
      </button>
    </div>
    <div class="card-body">${contacts}</div>
  </div>

  <div class="card">
    <div class="card-header">
      <span class="card-title">
        <span class="material-symbols-outlined" style="font-size:18px;vertical-align:middle;margin-right:4px">task_alt</span>
        งานติดตาม (${comm.followups.length})
      </span>
      <button class="btn btn-sm btn-primary">
        <span class="material-symbols-outlined">add</span> เพิ่มงานติดตาม
      </button>
    </div>
    <div class="card-body">
      <div style="margin-bottom:var(--space-sm)">
        ${comm.followups.some(f => f.status === 'overdue')
          ? `<div style="background:var(--color-danger-bg);border:1px solid var(--color-danger);border-radius:var(--radius-sm);padding:var(--space-sm) var(--space-md);font-size:13px;color:var(--color-danger);margin-bottom:var(--space-sm)">
              <span class="material-symbols-outlined" style="font-size:14px;vertical-align:middle">warning</span>
              มีงานติดตามที่เกินกำหนด
            </div>` : ''}
      </div>
      ${followups}
    </div>
  </div>`;
}
