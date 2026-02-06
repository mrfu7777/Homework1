import { mockProjects, mockTasks, mockAlerts } from '../../data/mockData'
import styles from './Dashboard.module.css'

export default function Dashboard() {
  const inProgress = mockProjects.filter(p => p.status === '进行中').length
  const completed = mockProjects.filter(p => p.status === '已完成').length
  const totalTasks = mockTasks.length
  const completedTasks = mockTasks.filter(t => t.status === '已完成').length
  const avgProgress = mockProjects.reduce((sum, p) => sum + p.progress, 0) / mockProjects.length

  return (
    <div className={styles.dashboard}>
      <h2 className={styles.pageTitle}>工作台</h2>
      <p className={styles.pageDesc}>项目执行概览与关键指标</p>

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>◆</div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{mockProjects.length}</span>
            <span className={styles.statLabel}>项目总数</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--accent)' }}>◉</div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{inProgress}</span>
            <span className={styles.statLabel}>进行中</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--success)' }}>✓</div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{completed}</span>
            <span className={styles.statLabel}>已完成</span>
          </div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statIcon} style={{ color: 'var(--danger)' }}>⚠</div>
          <div className={styles.statContent}>
            <span className={styles.statValue}>{mockAlerts.length}</span>
            <span className={styles.statLabel}>待处理预警</span>
          </div>
        </div>
      </div>

      <div className={styles.contentGrid}>
        <section className={styles.card}>
          <h3 className={styles.cardTitle}>整体进度</h3>
          <div className={styles.progressRing}>
            <svg viewBox="0 0 100 100">
              <circle className={styles.progressBg} cx="50" cy="50" r="42" />
              <circle 
                className={styles.progressFill} 
                cx="50" cy="50" r="42"
                style={{ strokeDasharray: `${avgProgress * 2.64} 264` }}
              />
            </svg>
            <span className={styles.progressPercent}>{Math.round(avgProgress)}%</span>
          </div>
          <p className={styles.progressHint}>任务完成率 {completedTasks}/{totalTasks}</p>
        </section>

        <section className={styles.card}>
          <h3 className={styles.cardTitle}>进行中项目</h3>
          <ul className={styles.projectList}>
            {mockProjects.filter(p => p.status === '进行中').map(project => (
              <li key={project.id} className={styles.projectItem}>
                <div className={styles.projectInfo}>
                  <span className={styles.projectName}>{project.name}</span>
                  <span className={styles.projectOwner}>{project.owner}</span>
                </div>
                <div className={styles.progressBar}>
                  <div 
                    className={styles.progressFillBar} 
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className={styles.card}>
        <h3 className={styles.cardTitle}>最新预警</h3>
        <div className={styles.alertList}>
          {mockAlerts.slice(0, 3).map(alert => (
            <div key={alert.id} className={`${styles.alertItem} ${styles[alert.severity]}`}>
              <span className={styles.alertType}>{alert.type}</span>
              <span className={styles.alertTask}>{alert.taskName}</span>
              <span className={styles.alertProject}>{alert.projectName}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
