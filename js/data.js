// js/data.js — Thai mock data for Sai Jai Student Care ERP
// All content in Thai. ES Module export.

export const school = {
  name: 'โรงเรียนสาธิตแห่งมหาวิทยาลัยกรุงเทพ',
  shortName: 'รร.สาธิต มกท.',
  year: '2568',
  term: '1',
};

export const users = [
  {
    id: 'T001',
    name: 'อาจารย์กนกวรรณ รัตนโรจน์',
    shortName: 'อ.กนกวรรณ',
    role: 'advisor',
    email: '',
    password: '1234',
    classes: ['ม.4/1', 'ม.4/2'],
    avatar: 'กน',
  },
  {
    id: 'T002',
    name: 'อาจารย์สมศักดิ์ วิชิตชัย',
    shortName: 'อ.สมศักดิ์',
    role: 'advisor',
    email: '',
    password: '1234',
    classes: ['ม.5/1', 'ม.5/2'],
    avatar: 'สศ',
  },
  {
    id: 'A001',
    name: 'ผอ.วิมลรัตน์ ชัยสิทธิ์',
    shortName: 'ผอ.วิมลรัตน์',
    role: 'admin',
    email: '',
    password: 'admin',
    classes: [],
    avatar: 'วร',
  },
];

export const students = [
  { id: 'S001', firstName: 'สมชาย',   lastName: 'วงศ์สุวรรณ', nickName: 'ชาย',  class: 'ม.4/1', gender: 'M', advisorId: 'T001', parentName: 'นายสมพงษ์ วงศ์สุวรรณ',  parentPhone: '081-234-5678', academicRisk: 'high',   wellbeingRisk: 'medium', behaviorRisk: 'low',    overallStatus: 'attention' },
  { id: 'S002', firstName: 'นภา',      lastName: 'ศรีวิไล',    nickName: 'แนน',  class: 'ม.4/1', gender: 'F', advisorId: 'T001', parentName: 'นางศรีนภา ศรีวิไล',     parentPhone: '082-345-6789', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
  { id: 'S003', firstName: 'อภิชาติ',  lastName: 'มาลัยรัตน์', nickName: 'โต้',  class: 'ม.4/1', gender: 'M', advisorId: 'T001', parentName: 'นางมาลี มาลัยรัตน์',    parentPhone: '083-456-7890', academicRisk: 'medium', wellbeingRisk: 'low',    behaviorRisk: 'high',   overallStatus: 'attention' },
  { id: 'S004', firstName: 'ประภา',    lastName: 'ทองดี',       nickName: 'พลอย', class: 'ม.4/1', gender: 'F', advisorId: 'T001', parentName: 'นายทองดี ทองดี',       parentPhone: '084-567-8901', academicRisk: 'low',    wellbeingRisk: 'high',   behaviorRisk: 'low',    overallStatus: 'attention' },
  { id: 'S005', firstName: 'วิชัย',    lastName: 'สุขสม',       nickName: 'เจมส์',class: 'ม.4/2', gender: 'M', advisorId: 'T001', parentName: 'นางสุขใจ สุขสม',       parentPhone: '085-678-9012', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
  { id: 'S006', firstName: 'สุดา',     lastName: 'รักดี',       nickName: 'ดา',   class: 'ม.4/2', gender: 'F', advisorId: 'T001', parentName: 'นายรักดี รักดี',       parentPhone: '086-789-0123', academicRisk: 'medium', wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'fair' },
  { id: 'S007', firstName: 'ธนชัย',   lastName: 'ชัยมงคล',    nickName: 'เบิ้ม', class: 'ม.4/2', gender: 'M', advisorId: 'T001', parentName: 'นางมงคล ชัยมงคล',     parentPhone: '087-890-1234', academicRisk: 'high',   wellbeingRisk: 'medium', behaviorRisk: 'low',    overallStatus: 'attention' },
  { id: 'S008', firstName: 'มาลินี',  lastName: 'วงษ์สวัสดิ์', nickName: 'มิ้น', class: 'ม.4/2', gender: 'F', advisorId: 'T001', parentName: 'นายวงษ์ วงษ์สวัสดิ์',  parentPhone: '088-901-2345', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
  { id: 'S009', firstName: 'พิชัย',   lastName: 'บุญมาก',      nickName: 'แจ็ค', class: 'ม.5/1', gender: 'M', advisorId: 'T002', parentName: 'นางบุญมา บุญมาก',     parentPhone: '089-012-3456', academicRisk: 'medium', wellbeingRisk: 'low',    behaviorRisk: 'high',   overallStatus: 'attention' },
  { id: 'S010', firstName: 'สมหญิง', lastName: 'ใจดี',         nickName: 'จิ๋ว', class: 'ม.5/1', gender: 'F', advisorId: 'T002', parentName: 'นายใจดี ใจดี',         parentPhone: '090-123-4567', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
  { id: 'S011', firstName: 'รัชนี',   lastName: 'เพชรดี',      nickName: 'เพชร', class: 'ม.5/1', gender: 'F', advisorId: 'T002', parentName: 'นายเพชร เพชรดี',       parentPhone: '091-234-5678', academicRisk: 'medium', wellbeingRisk: 'high',   behaviorRisk: 'low',    overallStatus: 'attention' },
  { id: 'S012', firstName: 'กิตติ',   lastName: 'ศักดิ์สม',   nickName: 'กัน',  class: 'ม.5/1', gender: 'M', advisorId: 'T002', parentName: 'นางสม ศักดิ์สม',      parentPhone: '092-345-6789', academicRisk: 'low',    wellbeingRisk: 'medium', behaviorRisk: 'low',    overallStatus: 'fair' },
  { id: 'S013', firstName: 'วรรณิภา', lastName: 'แสงสว่าง',   nickName: 'ฝ้าย', class: 'ม.5/2', gender: 'F', advisorId: 'T002', parentName: 'นายแสง แสงสว่าง',     parentPhone: '093-456-7890', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
  { id: 'S014', firstName: 'ทวีศักดิ์',lastName: 'มานะ',       nickName: 'บิ๊ก', class: 'ม.5/2', gender: 'M', advisorId: 'T002', parentName: 'นางมา มานะ',           parentPhone: '094-567-8901', academicRisk: 'high',   wellbeingRisk: 'medium', behaviorRisk: 'medium',  overallStatus: 'attention' },
  { id: 'S015', firstName: 'จิราภา',  lastName: 'ดีมาก',       nickName: 'จิ',   class: 'ม.5/2', gender: 'F', advisorId: 'T002', parentName: 'นายดี ดีมาก',          parentPhone: '095-678-9012', academicRisk: 'low',    wellbeingRisk: 'low',    behaviorRisk: 'low',    overallStatus: 'good' },
];

// ─── Academic data ────────────────────────────────────────────────────────────

export const academics = {
  S001: {
    gpaHistory: [
      { term: '1/2566', gpa: 2.5 }, { term: '2/2566', gpa: 2.2 },
      { term: '1/2567', gpa: 1.9 }, { term: '2/2567', gpa: 1.7 },
    ],
    currentGPA: 1.7,
    attendance: 74,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 42, grade: 'D',  risk: 'high' },
      { name: 'ภาษาไทย',     score: 65, grade: 'C',  risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 35, grade: 'F',  risk: 'high' },
      { name: 'วิทยาศาสตร์', score: 58, grade: 'D+', risk: 'medium' },
      { name: 'สังคมศึกษา',  score: 72, grade: 'C+', risk: 'low' },
      { name: 'พลศึกษา',     score: 85, grade: 'B+', risk: 'low' },
    ],
    notes: 'ผลการเรียนต่ำกว่าเกณฑ์ในหลายวิชา โดยเฉพาะคณิตศาสตร์และภาษาอังกฤษ การเข้าเรียนไม่สม่ำเสมอ ควรพบผู้ปกครองด่วน',
  },
  S002: {
    gpaHistory: [
      { term: '1/2566', gpa: 3.5 }, { term: '2/2566', gpa: 3.6 },
      { term: '1/2567', gpa: 3.7 }, { term: '2/2567', gpa: 3.8 },
    ],
    currentGPA: 3.8,
    attendance: 97,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 88, grade: 'A',  risk: 'low' },
      { name: 'ภาษาไทย',     score: 91, grade: 'A',  risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 85, grade: 'A',  risk: 'low' },
      { name: 'วิทยาศาสตร์', score: 82, grade: 'B+', risk: 'low' },
      { name: 'สังคมศึกษา',  score: 90, grade: 'A',  risk: 'low' },
      { name: 'พลศึกษา',     score: 95, grade: 'A',  risk: 'low' },
    ],
    notes: 'นักเรียนมีผลการเรียนดีเยี่ยม สม่ำเสมอในทุกวิชา',
  },
  S003: {
    gpaHistory: [
      { term: '1/2566', gpa: 2.8 }, { term: '2/2566', gpa: 2.6 },
      { term: '1/2567', gpa: 2.5 }, { term: '2/2567', gpa: 2.4 },
    ],
    currentGPA: 2.4,
    attendance: 88,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 60, grade: 'C',  risk: 'medium' },
      { name: 'ภาษาไทย',     score: 70, grade: 'C+', risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 55, grade: 'D+', risk: 'medium' },
      { name: 'วิทยาศาสตร์', score: 65, grade: 'C',  risk: 'low' },
      { name: 'สังคมศึกษา',  score: 68, grade: 'C+', risk: 'low' },
      { name: 'พลศึกษา',     score: 78, grade: 'B',  risk: 'low' },
    ],
    notes: 'ผลการเรียนอยู่ในเกณฑ์พอใช้ แต่มีปัญหาพฤติกรรมที่ต้องติดตาม',
  },
  S004: {
    gpaHistory: [
      { term: '1/2566', gpa: 3.2 }, { term: '2/2566', gpa: 3.0 },
      { term: '1/2567', gpa: 2.8 }, { term: '2/2567', gpa: 2.7 },
    ],
    currentGPA: 2.7,
    attendance: 82,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 65, grade: 'C',  risk: 'low' },
      { name: 'ภาษาไทย',     score: 72, grade: 'C+', risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 68, grade: 'C',  risk: 'low' },
      { name: 'วิทยาศาสตร์', score: 70, grade: 'C+', risk: 'low' },
      { name: 'สังคมศึกษา',  score: 75, grade: 'B',  risk: 'low' },
      { name: 'พลศึกษา',     score: 80, grade: 'B',  risk: 'low' },
    ],
    notes: 'ผลการเรียนลดลงเล็กน้อย อาจเกี่ยวข้องกับสภาพจิตใจที่ต้องติดตาม',
  },
  S007: {
    gpaHistory: [
      { term: '1/2566', gpa: 2.3 }, { term: '2/2566', gpa: 2.0 },
      { term: '1/2567', gpa: 1.8 }, { term: '2/2567', gpa: 1.6 },
    ],
    currentGPA: 1.6,
    attendance: 71,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 38, grade: 'F',  risk: 'high' },
      { name: 'ภาษาไทย',     score: 58, grade: 'D+', risk: 'medium' },
      { name: 'ภาษาอังกฤษ', score: 40, grade: 'D',  risk: 'high' },
      { name: 'วิทยาศาสตร์', score: 48, grade: 'D',  risk: 'high' },
      { name: 'สังคมศึกษา',  score: 62, grade: 'C',  risk: 'low' },
      { name: 'พลศึกษา',     score: 75, grade: 'B',  risk: 'low' },
    ],
    notes: 'ผลการเรียนต่ำมากและลดลงอย่างต่อเนื่อง เข้าเรียนน้อย ยังไม่ได้ติดต่อผู้ปกครอง',
  },
  S009: {
    gpaHistory: [
      { term: '1/2566', gpa: 2.7 }, { term: '2/2566', gpa: 2.6 },
      { term: '1/2567', gpa: 2.5 }, { term: '2/2567', gpa: 2.5 },
    ],
    currentGPA: 2.5,
    attendance: 90,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 62, grade: 'C',  risk: 'low' },
      { name: 'ภาษาไทย',     score: 68, grade: 'C+', risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 58, grade: 'D+', risk: 'medium' },
      { name: 'วิทยาศาสตร์', score: 70, grade: 'C+', risk: 'low' },
      { name: 'สังคมศึกษา',  score: 72, grade: 'C+', risk: 'low' },
      { name: 'พลศึกษา',     score: 88, grade: 'A',  risk: 'low' },
    ],
    notes: 'ผลการเรียนพอใช้ มีปัญหาพฤติกรรมมากกว่าวิชาการ',
  },
  S011: {
    gpaHistory: [
      { term: '1/2566', gpa: 3.0 }, { term: '2/2566', gpa: 2.9 },
      { term: '1/2567', gpa: 2.6 }, { term: '2/2567', gpa: 2.5 },
    ],
    currentGPA: 2.5,
    attendance: 79,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 58, grade: 'D+', risk: 'medium' },
      { name: 'ภาษาไทย',     score: 72, grade: 'C+', risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 65, grade: 'C',  risk: 'low' },
      { name: 'วิทยาศาสตร์', score: 60, grade: 'C',  risk: 'low' },
      { name: 'สังคมศึกษา',  score: 70, grade: 'C+', risk: 'low' },
      { name: 'พลศึกษา',     score: 75, grade: 'B',  risk: 'low' },
    ],
    notes: 'ผลการเรียนลดลงในช่วง 2 เทอมที่ผ่านมา สัมพันธ์กับปัญหาสุขภาวะที่ต้องดูแล',
  },
  S014: {
    gpaHistory: [
      { term: '1/2566', gpa: 2.4 }, { term: '2/2566', gpa: 2.2 },
      { term: '1/2567', gpa: 2.0 }, { term: '2/2567', gpa: 1.9 },
    ],
    currentGPA: 1.9,
    attendance: 76,
    subjects: [
      { name: 'คณิตศาสตร์',  score: 45, grade: 'D',  risk: 'high' },
      { name: 'ภาษาไทย',     score: 60, grade: 'C',  risk: 'low' },
      { name: 'ภาษาอังกฤษ', score: 42, grade: 'D',  risk: 'high' },
      { name: 'วิทยาศาสตร์', score: 55, grade: 'D+', risk: 'medium' },
      { name: 'สังคมศึกษา',  score: 65, grade: 'C',  risk: 'low' },
      { name: 'พลศึกษา',     score: 80, grade: 'B',  risk: 'low' },
    ],
    notes: 'ผลการเรียนต่ำลงต่อเนื่อง มีปัญหาทั้งวิชาการและพฤติกรรม ต้องติดตามเป็นพิเศษ',
  },
};

// Default academic data for good-standing students
const defaultGoodAcademic = (id) => ({
  gpaHistory: [
    { term: '1/2566', gpa: 3.1 }, { term: '2/2566', gpa: 3.2 },
    { term: '1/2567', gpa: 3.3 }, { term: '2/2567', gpa: 3.4 },
  ],
  currentGPA: 3.4,
  attendance: 94,
  subjects: [
    { name: 'คณิตศาสตร์',  score: 78, grade: 'B',  risk: 'low' },
    { name: 'ภาษาไทย',     score: 82, grade: 'B+', risk: 'low' },
    { name: 'ภาษาอังกฤษ', score: 76, grade: 'B',  risk: 'low' },
    { name: 'วิทยาศาสตร์', score: 80, grade: 'B',  risk: 'low' },
    { name: 'สังคมศึกษา',  score: 84, grade: 'B+', risk: 'low' },
    { name: 'พลศึกษา',     score: 90, grade: 'A',  risk: 'low' },
  ],
  notes: 'นักเรียนมีผลการเรียนดี เข้าเรียนสม่ำเสมอ',
});

['S005', 'S006', 'S008', 'S010', 'S012', 'S013', 'S015'].forEach(id => {
  if (!academics[id]) academics[id] = defaultGoodAcademic(id);
});

// ─── Wellbeing data ───────────────────────────────────────────────────────────

export const wellbeings = {
  S001: {
    overallScore: 3,
    entries: [
      { date: '2568-05-28', mood: 3, emoji: '😐', label: 'เฉยๆ', note: 'นักเรียนดูเหนื่อย ตอบสนองน้อย' },
      { date: '2568-05-21', mood: 2, emoji: '😔', label: 'ไม่ดี', note: 'บอกว่ากังวลเรื่องสอบ' },
      { date: '2568-05-14', mood: 3, emoji: '😐', label: 'เฉยๆ', note: '-' },
      { date: '2568-05-07', mood: 2, emoji: '😔', label: 'ไม่ดี', note: 'มีปัญหาที่บ้าน' },
      { date: '2568-04-30', mood: 3, emoji: '😐', label: 'เฉยๆ', note: '-' },
    ],
    counselorNotes: 'นักเรียนมีความเครียดสะสม ปัญหาการเรียนส่งผลต่อความมั่นใจ ควรพบนักจิตวิทยาโรงเรียน',
    riskFlags: ['ความเครียดสูง', 'ขาดแรงจูงใจ'],
  },
  S004: {
    overallScore: 2,
    entries: [
      { date: '2568-05-28', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'ร้องไห้ บอกว่าไม่มีความสุข' },
      { date: '2568-05-21', mood: 1, emoji: '😢', label: 'แย่มาก',  note: 'ไม่อยากมาโรงเรียน' },
      { date: '2568-05-14', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'เงียบ ไม่ค่อยพูด' },
      { date: '2568-05-07', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'เพื่อนรุมแกล้งในชั้น' },
      { date: '2568-04-30', mood: 3, emoji: '😐', label: 'เฉยๆ',     note: '-' },
      { date: '2568-04-23', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'อาการเดิม' },
    ],
    counselorNotes: 'นักเรียนอาจเผชิญกับการกลั่นแกล้ง (Bullying) อยู่ระหว่างสืบสวนข้อเท็จจริง ควรแจ้งผู้ปกครองโดยเร็ว',
    riskFlags: ['สงสัยถูก Bully', 'ซึมเศร้า', 'แยกตัวจากสังคม'],
  },
  S011: {
    overallScore: 2,
    entries: [
      { date: '2568-05-28', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'นอนหลับไม่หลับ กังวลใจ' },
      { date: '2568-05-21', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'บ่นเรื่องปวดหัวบ่อย' },
      { date: '2568-05-14', mood: 3, emoji: '😐', label: 'เฉยๆ',     note: '-' },
      { date: '2568-05-07', mood: 2, emoji: '😔', label: 'ไม่ดี',    note: 'ครอบครัวมีปัญหา' },
      { date: '2568-04-30', mood: 1, emoji: '😢', label: 'แย่มาก',  note: 'ร้องไห้ ไม่บอกสาเหตุ' },
    ],
    counselorNotes: 'นักเรียนมีอาการวิตกกังวล อยู่ระหว่างติดตามอย่างใกล้ชิด พบนักจิตวิทยาแล้ว 1 ครั้ง',
    riskFlags: ['วิตกกังวล', 'นอนหลับไม่หลับ', 'ปัญหาครอบครัว'],
  },
  S007: {
    overallScore: 3,
    entries: [
      { date: '2568-05-28', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: '-' },
      { date: '2568-05-21', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: 'ไม่แสดงอาการผิดปกติ' },
      { date: '2568-05-14', mood: 2, emoji: '😔', label: 'ไม่ดี', note: 'กังวลเรื่องผลการเรียน' },
      { date: '2568-05-07', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: '-' },
    ],
    counselorNotes: 'สุขภาวะพอใช้ แต่ต้องติดตามเรื่องแรงจูงใจในการเรียน',
    riskFlags: ['ขาดแรงจูงใจ'],
  },
  S014: {
    overallScore: 3,
    entries: [
      { date: '2568-05-28', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: '-' },
      { date: '2568-05-21', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: 'พอใช้' },
      { date: '2568-05-14', mood: 2, emoji: '😔', label: 'ไม่ดี', note: 'กังวลเรื่องการบ้านสะสม' },
      { date: '2568-05-07', mood: 3, emoji: '😐', label: 'เฉยๆ',  note: '-' },
    ],
    counselorNotes: 'ต้องติดตามอย่างต่อเนื่อง สุขภาวะสัมพันธ์กับพฤติกรรมและผลการเรียน',
    riskFlags: ['ความเครียดปานกลาง'],
  },
};

const defaultGoodWellbeing = () => ({
  overallScore: 4,
  entries: [
    { date: '2568-05-28', mood: 4, emoji: '😊', label: 'ดี',      note: 'ร่าเริง พร้อมเรียน' },
    { date: '2568-05-21', mood: 5, emoji: '😄', label: 'ดีมาก',  note: 'กระตือรือร้น' },
    { date: '2568-05-14', mood: 4, emoji: '😊', label: 'ดี',      note: '-' },
    { date: '2568-05-07', mood: 4, emoji: '😊', label: 'ดี',      note: '-' },
  ],
  counselorNotes: 'นักเรียนมีสุขภาวะดี ไม่มีข้อกังวล',
  riskFlags: [],
});

students.forEach(s => {
  if (!wellbeings[s.id]) wellbeings[s.id] = defaultGoodWellbeing();
});

// ─── Behavior data ────────────────────────────────────────────────────────────

export const behaviors = {
  S003: {
    incidents: [
      { id: 'B001', date: '2568-05-20', type: 'ทะเลาะวิวาท',  severity: 'high',   description: 'ชกต่อยกับเพื่อนในห้องน้ำ', action: 'พบผู้ปกครอง + ทำทัณฑ์บน', resolved: true },
      { id: 'B002', date: '2568-05-05', type: 'ฝ่าฝืนกฎระเบียบ', severity: 'medium', description: 'นำโทรศัพท์มาใช้ในชั้นเรียน', action: 'เตือนด้วยวาจา', resolved: true },
      { id: 'B003', date: '2568-04-22', type: 'ก่อกวนชั้นเรียน', severity: 'medium', description: 'ส่งเสียงดังรบกวนการเรียนบ่อยครั้ง', action: 'ตักเตือนเป็นลายลักษณ์อักษร', resolved: true },
    ],
    recognitions: [
      { date: '2568-03-15', type: 'ความร่วมมือ', description: 'ช่วยเหลือเพื่อนในกิจกรรมกีฬาสี' },
    ],
  },
  S009: {
    incidents: [
      { id: 'B004', date: '2568-05-22', type: 'ข่มขู่',         severity: 'high',   description: 'ข่มขู่น้องปีล่าง', action: 'รอผู้ปกครองรับทราบ', resolved: false },
      { id: 'B005', date: '2568-05-10', type: 'ทะเลาะวิวาท',  severity: 'high',   description: 'ทะเลาะกับเพื่อนต่างห้อง', action: 'ทำทัณฑ์บน + พบจิตแพทย์', resolved: true },
      { id: 'B006', date: '2568-04-15', type: 'ฝ่าฝืนกฎ',      severity: 'low',    description: 'สายเกิน 3 ครั้ง', action: 'เตือนด้วยวาจา', resolved: true },
    ],
    recognitions: [],
  },
  S014: {
    incidents: [
      { id: 'B007', date: '2568-05-18', type: 'ไม่ส่งงาน',     severity: 'medium', description: 'ไม่ส่งการบ้าน 5 ชิ้นติดต่อกัน', action: 'แจ้งครูประจำวิชา', resolved: false },
      { id: 'B008', date: '2568-05-03', type: 'ก่อกวนชั้นเรียน', severity: 'medium', description: 'รบกวนการเรียน', action: 'เตือนเป็นลายลักษณ์อักษร', resolved: true },
    ],
    recognitions: [
      { date: '2568-02-20', type: 'ความพยายาม', description: 'เข้าร่วมโครงการติวเพิ่มเติมครบทุกครั้ง' },
    ],
  },
};

const emptyBehavior = () => ({ incidents: [], recognitions: [] });
students.forEach(s => { if (!behaviors[s.id]) behaviors[s.id] = emptyBehavior(); });

// ─── Communication & follow-up data ──────────────────────────────────────────

export const communications = {
  S001: {
    contacts: [
      { id: 'C001', date: '2568-05-25', method: 'โทรศัพท์', topic: 'ผลการเรียน', outcome: 'ผู้ปกครองรับทราบ จะดูแลเรื่องการทำการบ้าน', staff: 'อ.กนกวรรณ' },
      { id: 'C002', date: '2568-05-10', method: 'Line',      topic: 'การขาดเรียน', outcome: 'แจ้งวันขาดเรียน ผู้ปกครองขอโทษและจะแก้ไข', staff: 'อ.กนกวรรณ' },
    ],
    followups: [
      { id: 'F001', task: 'นัดพบผู้ปกครองหารือแผนพัฒนาการเรียน',  dueDate: '2568-06-05', priority: 'high',   status: 'pending',   assignee: 'อ.กนกวรรณ' },
      { id: 'F002', task: 'ส่งตัวนักเรียนพบนักจิตวิทยาโรงเรียน',  dueDate: '2568-06-01', priority: 'medium', status: 'pending',   assignee: 'อ.กนกวรรณ' },
      { id: 'F003', task: 'ติดต่อครูสอนพิเศษภาษาอังกฤษ',           dueDate: '2568-05-20', priority: 'medium', status: 'overdue',   assignee: 'อ.กนกวรรณ' },
    ],
  },
  S003: {
    contacts: [
      { id: 'C003', date: '2568-05-21', method: 'นัดพบที่โรงเรียน', topic: 'เหตุทะเลาะวิวาท', outcome: 'ผู้ปกครองรับทราบ พร้อมร่วมมือแก้ไข', staff: 'อ.กนกวรรณ' },
      { id: 'C004', date: '2568-04-25', method: 'Line',              topic: 'พฤติกรรมในชั้นเรียน', outcome: 'แจ้งพฤติกรรมที่ต้องปรับปรุง', staff: 'อ.กนกวรรณ' },
    ],
    followups: [
      { id: 'F004', task: 'ติดตามพฤติกรรมหลังทำทัณฑ์บน 1 เดือน', dueDate: '2568-06-20', priority: 'medium', status: 'pending', assignee: 'อ.กนกวรรณ' },
      { id: 'F005', task: 'นัดพบนักเรียนคุยเรื่องการควบคุมอารมณ์',dueDate: '2568-05-30', priority: 'medium', status: 'pending', assignee: 'อ.กนกวรรณ' },
    ],
  },
  S004: {
    contacts: [
      { id: 'C005', date: '2568-05-22', method: 'โทรศัพท์', topic: 'สุขภาวะและพฤติกรรม', outcome: 'ผู้ปกครองแปลกใจ จะสังเกตที่บ้าน', staff: 'อ.กนกวรรณ' },
    ],
    followups: [
      { id: 'F006', task: 'ประสานงานกับครูแนะแนวกรณีสงสัย Bullying', dueDate: '2568-05-30', priority: 'high',   status: 'in_progress', assignee: 'อ.กนกวรรณ' },
      { id: 'F007', task: 'นัดพบผู้ปกครองด่วนเรื่องสุขภาพจิต',       dueDate: '2568-05-31', priority: 'high',   status: 'pending',     assignee: 'อ.กนกวรรณ' },
    ],
  },
  S007: {
    contacts: [],
    followups: [
      { id: 'F008', task: 'ติดต่อผู้ปกครองเรื่องผลการเรียนตกต่ำ', dueDate: '2568-05-15', priority: 'high', status: 'overdue', assignee: 'อ.กนกวรรณ' },
    ],
  },
  S009: {
    contacts: [
      { id: 'C006', date: '2568-05-23', method: 'นัดพบที่โรงเรียน', topic: 'เหตุข่มขู่', outcome: 'ผู้ปกครองรับทราบ อยู่ระหว่างดำเนินการ', staff: 'อ.สมศักดิ์' },
      { id: 'C007', date: '2568-05-11', method: 'โทรศัพท์',          topic: 'เหตุทะเลาะวิวาท', outcome: 'แจ้งเหตุและแผนแก้ไข', staff: 'อ.สมศักดิ์' },
    ],
    followups: [
      { id: 'F009', task: 'ส่งรายงานคดีข่มขู่ไปฝ่ายปกครอง', dueDate: '2568-06-01', priority: 'high',   status: 'pending',     assignee: 'อ.สมศักดิ์' },
      { id: 'F010', task: 'นัดพบนักเรียนพร้อมผู้ปกครอง',       dueDate: '2568-05-31', priority: 'high',   status: 'in_progress', assignee: 'อ.สมศักดิ์' },
    ],
  },
  S011: {
    contacts: [
      { id: 'C008', date: '2568-05-24', method: 'Line',      topic: 'สุขภาวะนักเรียน', outcome: 'ผู้ปกครองรับทราบ จะพาพบแพทย์', staff: 'อ.สมศักดิ์' },
    ],
    followups: [
      { id: 'F011', task: 'ติดตามผลการพบนักจิตวิทยา',                dueDate: '2568-06-07', priority: 'medium', status: 'pending', assignee: 'อ.สมศักดิ์' },
      { id: 'F012', task: 'ประเมินสุขภาวะรอบถัดไปภายใน 2 สัปดาห์', dueDate: '2568-06-11', priority: 'medium', status: 'pending', assignee: 'อ.สมศักดิ์' },
    ],
  },
  S014: {
    contacts: [
      { id: 'C009', date: '2568-05-19', method: 'Line', topic: 'งานค้างและผลการเรียน', outcome: 'ผู้ปกครองรับทราบ', staff: 'อ.สมศักดิ์' },
    ],
    followups: [
      { id: 'F013', task: 'ติดตามงานที่ค้างส่ง 5 ชิ้น',              dueDate: '2568-06-01', priority: 'high',   status: 'pending', assignee: 'อ.สมศักดิ์' },
      { id: 'F014', task: 'ประสาน ครูประจำวิชาวางแผนช่วยเหลือเพิ่ม', dueDate: '2568-06-10', priority: 'medium', status: 'pending', assignee: 'อ.สมศักดิ์' },
    ],
  },
};

const defaultComm = () => ({ contacts: [], followups: [] });
students.forEach(s => { if (!communications[s.id]) communications[s.id] = defaultComm(); });

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getStudentById(id) {
  return students.find(s => s.id === id) || null;
}

export function getUserById(id) {
  return users.find(u => u.id === id) || null;
}

export function getStudentsByAdvisor(advisorId) {
  return students.filter(s => s.advisorId === advisorId);
}

export function getRiskLabel(level) {
  return { high: 'สูง', medium: 'ปานกลาง', low: 'ต่ำ' }[level] || level;
}

export function getStatusLabel(status) {
  return { attention: 'ต้องใส่ใจ', fair: 'พอใช้', good: 'ดี' }[status] || status;
}

export function getMoodLabel(score) {
  return { 1: 'แย่มาก', 2: 'ไม่ดี', 3: 'เฉยๆ', 4: 'ดี', 5: 'ดีมาก' }[score] || '-';
}

export function getFollowupStatusLabel(status) {
  return { pending: 'รอดำเนินการ', in_progress: 'กำลังดำเนินการ', overdue: 'เกินกำหนด', done: 'เสร็จสิ้น' }[status] || status;
}

export function getPendingFollowupsCount(advisorId) {
  const myStudents = getStudentsByAdvisor(advisorId);
  let count = 0;
  myStudents.forEach(s => {
    const comm = communications[s.id];
    if (comm) {
      comm.followups.forEach(f => {
        if (f.status === 'pending' || f.status === 'overdue' || f.status === 'in_progress') count++;
      });
    }
  });
  return count;
}

export function getAtRiskStudents(advisorId) {
  const myStudents = advisorId ? getStudentsByAdvisor(advisorId) : students;
  return myStudents.filter(s => s.overallStatus === 'attention');
}
