import { Outlet, NavLink } from 'react-router-dom'

export default function MainLayout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <aside
        style={{
          width: 220,
          background: '#111827',
          color: '#fff',
          padding: '1rem'
        }}
      >
        <h2>Aprovação IA</h2>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <NavLink to="/" style={{ color: '#fff' }}>Home</NavLink>
          <NavLink to="/dashboard" style={{ color: '#fff' }}>Dashboard</NavLink>
          <NavLink to="/cronograma" style={{ color: '#fff' }}>Cronograma</NavLink>
          <NavLink to="/materias" style={{ color: '#fff' }}>Matérias</NavLink>
          <NavLink to="/configuracoes" style={{ color: '#fff' }}>Configurações</NavLink>
        </nav>
      </aside>

      <main style={{ flex: 1, padding: '1rem' }}>
        <Outlet />
      </main>
    </div>
  )
}
