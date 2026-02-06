import { useState } from 'react'
import { mockTasks, mockProjects, statusLabels } from '../../data/mockData'
import styles from './Tasks.module.css'

const getProjectName = (projectId) => mockProjects.find(p => p.id === projectId)?.name || ''

export default function Tasks() {
  const [statusFilter, setStatusFilter] = useState('全部')

  const filteredTasks = statusFilter === '全部'
    ? mockTasks
    : mockTasks.filter(t => t.status === statusFilter)

  return (
    <div className={styles.tasks}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>任务管理</h2>
          <p className={styles.pageDesc}>查看与更新任务进度</p>
        </div>
        <button className={styles.primaryBtn}>+ 新建任务</button>
      </div>

      <div className={styles.filters}>
        {['全部', '未开始', '进行中', '已完成', '有风险'].map(status => (
          <button
            key={status}
            className={`${styles.filterBtn} ${statusFilter === status ? styles.filterActive : ''}`}
            onClick={() => setStatusFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className={styles.taskTable}>
        <div className={styles.tableHeader}>
          <span className={styles.colTask}>任务名称</span>
          <span className={styles.colProject}>所属项目</span>
          <span className={styles.colOwner}>负责人</span>
          <span className={styles.colStatus}>状态</span>
          <span className={styles.colProgress}>完成率</span>
          <span className={styles.colDate}>计划截止</span>
        </div>
        {filteredTasks.map(task => (
          <div 
            key={task.id} 
            className={`${styles.tableRow} ${task.isRisk ? styles.rowRisk : ''}`}
          >
            <span className={styles.colTask}>
              {task.name}
              {task.isMilestone && <span className={styles.milestoneTag}>里程碑</span>}
            </span>
            <span className={styles.colProject}>{getProjectName(task.projectId)}</span>
            <span className={styles.colOwner}>{task.owner}</span>
            <span 
              className={styles.colStatus}
              style={{ 
                color: statusLabels[task.status]?.color || '#64748b',
                background: statusLabels[task.status]?.bg || 'rgba(100,116,139,0.2)'
              }}
            >
              {task.status}
            </span>
            <span className={styles.colProgress}>
              <div className={styles.miniProgress}>
                <div 
                  className={styles.miniProgressFill} 
                  style={{ width: `${task.progress}%` }}
                />
              </div>
              {task.progress}%
            </span>
            <span className={styles.colDate}>{task.planEnd}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
