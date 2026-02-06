import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Layout.module.css'

const navItems = [
  { path: '/', icon: '◉', label: '工作台' },
  { path: '/projects', icon: '◆', label: '项目' },
  { path: '/tasks', icon: '◇', label: '任务' },
  { path: '/alerts', icon: '⚠', label: '预警' },
]

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <button 
          className={styles.menuBtn} 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="切换菜单"
        >
          <span className={styles.menuIcon}>{sidebarOpen ? '✕' : '≡'}</span>
        </button>
        <h1 className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          <span>项目任务管理</span>
        </h1>
        <div className={styles.headerRight}>
          <span className={styles.user}>管理员</span>
        </div>
      </header>

      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.sidebarOpen : ''}`}>
        <nav className={styles.nav}>
          {navItems.map(({ path, icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) => 
                `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
              }
              onClick={() => setSidebarOpen(false)}
            >
              <span className={styles.navIcon}>{icon}</span>
              <span className={styles.navLabel}>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className={styles.sidebarFooter}>
          <div className={styles.systemStatus}>
            <span className={styles.statusDot}></span>
            <span>系统正常</span>
          </div>
        </div>
      </aside>

      <div 
        className={`${styles.overlay} ${sidebarOpen ? styles.overlayVisible : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      <main className={styles.main}>{children}</main>
    </div>
  )
}
