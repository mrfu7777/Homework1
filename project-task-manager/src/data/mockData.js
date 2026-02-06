// 模拟数据 - 项目任务管理原型
export const mockProjects = [
  { id: 'p1', name: '产品V2.0升级', department: '产品研发部', status: '进行中', owner: '张明', progress: 65, planEnd: '2025-02-15', memberCount: 5 },
  { id: 'p2', name: '数据中台建设', department: '技术架构部', status: '进行中', owner: '李华', progress: 42, planEnd: '2025-03-20', memberCount: 8 },
  { id: 'p3', name: '营销系统迁移', department: '运营支撑部', status: '未开始', owner: '王芳', progress: 0, planEnd: '2025-04-10', memberCount: 3 },
  { id: 'p4', name: '安全合规审计', department: '安全合规部', status: '已完成', owner: '赵强', progress: 100, planEnd: '2025-01-20', memberCount: 4 },
];

export const mockTasks = [
  { id: 't1', projectId: 'p1', name: '需求分析与评审', status: '已完成', owner: '张明', progress: 100, planEnd: '2025-01-15', isMilestone: true },
  { id: 't2', projectId: 'p1', name: '前端架构设计', status: '进行中', owner: '李华', progress: 75, planEnd: '2025-01-28', isMilestone: false },
  { id: 't3', projectId: 'p1', name: '后端API开发', status: '进行中', owner: '王芳', progress: 60, planEnd: '2025-01-30', isMilestone: false, isRisk: true },
  { id: 't4', projectId: 'p1', name: '联调与测试', status: '未开始', owner: '赵强', progress: 0, planEnd: '2025-02-10', isMilestone: true },
  { id: 't5', projectId: 'p2', name: '数据模型设计', status: '已完成', owner: '李华', progress: 100, planEnd: '2025-01-10', isMilestone: true },
  { id: 't6', projectId: 'p2', name: 'ETL管道开发', status: '进行中', owner: '张明', progress: 35, planEnd: '2025-02-28', isMilestone: false },
];

export const mockAlerts = [
  { id: 'a1', type: '即将逾期', taskName: '后端API开发', projectName: '产品V2.0升级', owner: '王芳', dueDate: '2025-01-30', progress: 60, severity: 'high' },
  { id: 'a2', type: '已逾期', taskName: '数据清洗脚本', projectName: '数据中台建设', owner: '李华', dueDate: '2025-01-25', progress: 45, severity: 'critical' },
  { id: 'a3', type: '即将逾期', taskName: 'ETL管道开发', projectName: '数据中台建设', owner: '张明', dueDate: '2025-02-02', progress: 35, severity: 'medium' },
];

export const statusLabels = {
  未开始: { color: '#64748b', bg: 'rgba(100,116,139,0.2)' },
  进行中: { color: '#00d4ff', bg: 'rgba(0,212,255,0.2)' },
  已完成: { color: '#10b981', bg: 'rgba(16,185,129,0.2)' },
  有风险: { color: '#f59e0b', bg: 'rgba(245,158,11,0.2)' },
  已延期: { color: '#ef4444', bg: 'rgba(239,68,68,0.2)' },
};
