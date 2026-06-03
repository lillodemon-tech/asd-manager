import { Outlet, NavLink } from 'react-router-dom'

const s = {
  app: { display: 'flex', height: '100vh', background: '#f5f5f3' },
  sidebar: { width: 220, background: '#fff', borderRight: '1px solid #e8e8e4', display: 'flex', flexDirection: 'column', flexShrink: 0 },
  logo: { padding: '20px', borderBottom: '1px solid #e8e8e4' },
  logoIcon: { width: 34, height: 34, borderRadius: 8, background: '#185FA5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 10 },
  clubName: { fontSize: 14, fontWeight: 500 },
  clubSub: { fontSize: 12, color: '#888', marginTop: 2 },
  nav: { padding: '12px 8px', flex: 1 },
  navLabel: { fontSize: 11, color: '#aaa', padding: '0 8px', marginBottom: 4, letterSpacing: '0.05em', textTransform: 'uppercase' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' },
  topbar: { background: '#fff', borderBottom: '1px solid #e8e8e4', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  content: { flex: 1, overflowY: 'auto', padding: 24 },
  user: { padding: '12px 16px', borderTop: '1px solid #e8e8e4', display: 'flex', alignItems: 'center', gap: 8 },
  avatar: { width: 28, height: 28, borderRadius: '50%', background: '#E6F1FB', color: '#0C447C', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500 },
}

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { to: '/rosa', label: 'Rosa atleti', icon: '👥' },
  { to: '/presenze', label: 'Presenze', icon: '📅' },
  { to: '/quote', label: 'Quote', icon: '💶' },
]

const navStyle = (isActive) => ({
  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
  borderRadius: 8, fontSize: 14, textDecoration: 'none', marginBottom: 2,
  background: isActive ? '#E6F1FB' : 'transparent',
  color: isActive ? '#185FA5' : '#666',
  fontWeight: isActive ? 500 : 400,
})

export default function Layout() {
  return (
    <div style={s.app}>
      <div style={s.sidebar}>
        <div style={s.logo}>
          <div style={s.logoIcon}>🏐</div>
          <div style={s.clubName}>Il tuo club</div>
          <div style={s.clubSub}>ASD sportiva</div>
        </div>
        <div style={s.nav}>
          <div style={s.navLabel}>Menu</div>
          {navItems.map(item => (
            <NavLink key={item.to} to={item.to} style={({ isActive }) => navStyle(isActive)}>
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </div>
        <div style={s.user}>
          <div style={s.avatar}>FT</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>Francesco Tersigni</div>
            <div style={{ fontSize: 11, color: '#888' }}>Admin</div>
          </div>
        </div>
      </div>
      <div style={s.main}>
        <div style={s.content}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
