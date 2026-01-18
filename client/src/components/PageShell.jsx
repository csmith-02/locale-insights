import { NavLink } from 'react-router-dom'

const tabs = [
  { label: 'Create Prompt', to: '/' },
  { label: 'Report List', to: '/reports' },
]

function PageShell({ title, children }) {
  return (
    <div className="page">
      <header className="page-header">
        <div className="brand">
          <span className="brand-mark">LI</span>
          <div>
            <div className="brand-title">LocaleInsights</div>
            <div className="brand-subtitle">{title}</div>
          </div>
        </div>
        <nav className="tabs" aria-label="Primary">
          {tabs.map((tab) => (
            <NavLink
              key={tab.to}
              to={tab.to}
              end
              className={({ isActive }) =>
                isActive ? 'tab tab-active' : 'tab'
              }
            >
              {tab.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="page-body">{children}</main>
    </div>
  )
}

export default PageShell
