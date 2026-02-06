import { mockAlerts } from '../../data/mockData'
import styles from './Alerts.module.css'

const severityConfig = {
  critical: { label: '严重', color: 'var(--danger)', icon: '◆' },
  high: { label: '高', color: 'var(--warning)', icon: '◇' },
  medium: { label: '中', color: 'var(--accent)', icon: '◇' },
}

export default function Alerts() {
  return (
    <div className={styles.alerts}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>预警中心</h2>
          <p className={styles.pageDesc}>任务逾期与风险预警，及时干预避免延期</p>
        </div>
        <div className={styles.headerActions}>
          <span className={styles.alertCount}>{mockAlerts.length} 条待处理</span>
          <button className={styles.markAllBtn}>标记全部已读</button>
        </div>
      </div>

      <div className={styles.alertList}>
        {mockAlerts.map(alert => {
          const config = severityConfig[alert.severity] || severityConfig.medium
          return (
            <article 
              key={alert.id} 
              className={styles.alertCard}
              style={{ borderLeftColor: config.color }}
            >
              <div className={styles.alertIcon} style={{ color: config.color }}>
                {config.icon}
              </div>
              <div className={styles.alertContent}>
                <div className={styles.alertHeader}>
                  <span 
                    className={styles.alertType}
                    style={{ color: config.color }}
                  >
                    {alert.type}
                  </span>
                  <span className={styles.severityBadge} style={{ color: config.color }}>
                    {config.label}
                  </span>
                </div>
                <h3 className={styles.alertTask}>{alert.taskName}</h3>
                <p className={styles.alertMeta}>
                  {alert.projectName} · 负责人: {alert.owner} · 截止: {alert.dueDate}
                </p>
                <div className={styles.alertProgress}>
                  <span>当前完成率 {alert.progress}%</span>
                  <div className={styles.progressBar}>
                    <div 
                      className={styles.progressFill} 
                      style={{ width: `${alert.progress}%` }}
                    />
                  </div>
                </div>
                <div className={styles.alertActions}>
                  <button className={styles.actionBtn}>查看任务</button>
                  <button className={styles.actionBtnSecondary}>标记已处理</button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
