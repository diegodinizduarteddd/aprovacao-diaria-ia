import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<div>Home</div>} />
        <Route path="/dashboard" element={<div>Dashboard</div>} />
        <Route path="/cronograma" element={<div>Cronograma</div>} />
        <Route path="/materias" element={<div>Matérias</div>} />
        <Route path="/configuracoes" element={<div>Configurações</div>} />
      </Route>
    </Routes>
  )
}

export default App
