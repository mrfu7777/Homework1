import { useState } from 'react'
import { mockProjects, statusLabels } from '../../data/mockData'
import styles from './Projects.module.css'

export default function Projects() {
  const [filter, setFilter] = useState('全部')

  const filteredProjects = filter === '全部' 
    ? mockProjects 
    : mockProjects.filter(p => p.status === filter)

  return (
    <div className={styles.projects}>
      <div className={styles.pageHeader}>
        <div>
          <h2 className={styles.pageTitle}>项目管理</h2>
          <p className={styles.pageDesc}>创建、查看与管理项目</p>
        </div>
        <button className={styles.primaryBtn}>+ 新建项目</button>
      </div>

      <div className={styles.filters}>
        {['全部', '未开始', '进行中', '已完成'].map(status => (
          <button
            key={status}
            className={`${styles.filterBtn} ${filter === status ? styles.filterActive : ''}`}
            onClick={() => setFilter(status)}
          >
            {status}
          </button>
        ))}
      </div>

      <div className={styles.projectGrid}>
        {filteredProjects.map(project => (
          <article key={project.id} className={styles.projectCard}>
            <div className={styles.cardHeader}>
              <h3 className={styles.projectName}>{project.name}</h3>
              <span 
                className={styles.statusBadge}
                style={{ 
                  color: statusLabels[project.status]?.color || '#64748b',
                  background: statusLabels[project.status]?.bg || 'rgba(100,116,139,0.2)'
                }}
              >
                {project.status}
              </span>
            </div>
            <div className={styles.cardMeta}>
              <span>{project.department}</span>
              <span>负责人: {project.owner}</span>
              <span>计划截止: {project.planEnd}</span>
            </div>
            <div className={styles.progressSection}>
              <div className={styles.progressHeader}>
                <span>完成率</span>
                <span>{project.progress}%</span>
              </div>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
            <div className={styles.cardFooter}>
              <span className={styles.memberCount}>{project.memberCount} 人</span>
              <button className={styles.viewBtn}>查看详情</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
