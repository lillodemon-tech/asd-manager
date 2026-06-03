export function Badge({ type = 'green', children }) {
  const colors = {
    green: { background: '#EAF3DE', color: '#3B6D11' },
    amber: { background: '#FAEEDA', color: '#854F0B' },
    red: { background: '#FCEBEB', color: '#A32D2D' },
    blue: { background: '#E6F1FB', color: '#185FA5' },
  }
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '3px 10px', borderRadius: 20, fontSize: 12, ...colors[type] }}>
      {children}
    </span>
  )
}

export function Avatar({ initials, color = 'blue' }) {
  const colors = {
    blue: { background: '#E6F1FB', color: '#0C447C' },
    purple: { background: '#EEEDFE', color: '#3C3489' },
    teal: { background: '#E1F5EE', color: '#085041' },
    coral: { background: '#FAECE7', color: '#712B13' },
    pink: { background: '#FBEAF0', color: '#72243E' },
  }
  return (
    <div style={{ width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 500, flexShrink: 0, ...colors[color] }}>
      {initials}
    </div>
  )
}

export function MetricCard({ label, value, sub, subType = 'neutral' }) {
  const subColor = subType === 'good' ? '#0F6E56' : subType === 'warn' ? '#854F0B' : '#888'
  return (
    <div style={{ background: '#f0f0ec', borderRadius: 8, padding: 16 }}>
      <div style={{ fontSize: 12, color: '#888', marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 500 }}>{value}</div>
      {sub && <div style={{ fontSize: 12, marginTop: 4, color: subColor }}>{sub}</div>}
    </div>
  )
}

export function Card({ children, style = {} }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e8e8e4', borderRadius: 12, marginBottom: 16, overflow: 'hidden', ...style }}>
      {children}
    </div>
  )
}

export function CardHeader({ title, action, badge }) {
  return (
    <div style={{ padding: '16px 20px', borderBottom: '1px solid #e8e8e4', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 14, fontWeight: 500 }}>{title}</span>
        {badge}
      </div>
      {action}
    </div>
  )
}

export function Btn({ children, onClick, primary = false, small = false }) {
  return (
    <button onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: small ? '5px 10px' : '7px 14px',
      borderRadius: 8, border: primary ? 'none' : '1px solid #ccc',
      fontSize: 13, background: primary ? '#185FA5' : '#fff',
      color: primary ? '#fff' : '#333',
    }}>
      {children}
    </button>
  )
}

export function Table({ headers, children }) {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr>
          {headers.map(h => (
            <th key={h} style={{ textAlign: 'left', padding: '10px 20px', color: '#888', fontWeight: 400, fontSize: 12, borderBottom: '1px solid #e8e8e4' }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  )
}

export function Tr({ children, onClick }) {
  return (
    <tr onClick={onClick} style={{ cursor: onClick ? 'pointer' : 'default' }}
      onMouseEnter={e => e.currentTarget.style.background = '#f9f9f7'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
      {children}
    </tr>
  )
}

export function Td({ children }) {
  return <td style={{ padding: '12px 20px', borderBottom: '1px solid #e8e8e4', color: '#1a1a1a' }}>{children}</td>
}

export function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: '#fff', borderRadius: 12, width: 480, maxWidth: '90vw', padding: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 style={{ fontSize: 16, fontWeight: 500 }}>{title}</h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, color: '#888', cursor: 'pointer' }}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

export function Input({ label, value, onChange, type = 'text', placeholder, required }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>{label}{required && ' *'}</label>
      <input type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
        style={{ width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, outline: 'none' }} />
    </div>
  )
}

export function Select({ label, value, onChange, options, required }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{ display: 'block', fontSize: 12, color: '#666', marginBottom: 4 }}>{label}{required && ' *'}</label>
      <select value={value} onChange={onChange} required={required}
        style={{ width: '100%', padding: '8px 12px', border: '1px solid #ddd', borderRadius: 8, fontSize: 14, background: '#fff', outline: 'none' }}>
        <option value="">Seleziona...</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  )
}

export function PageHeader({ title, sub, action }) {
  return (
    <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <h1 style={{ fontSize: 20, fontWeight: 500 }}>{title}</h1>
        {sub && <p style={{ fontSize: 13, color: '#888', marginTop: 2 }}>{sub}</p>}
      </div>
      {action}
    </div>
  )
}

export function Loading() {
  return <div style={{ padding: 40, textAlign: 'center', color: '#888', fontSize: 14 }}>Caricamento...</div>
}

export const avatarColors = ['blue', 'purple', 'teal', 'coral', 'pink']
export function getAvatarColor(index) { return avatarColors[index % avatarColors.length] }
export function getInitials(nome, cognome) { return `${nome?.[0] || ''}${cognome?.[0] || ''}`.toUpperCase() }
