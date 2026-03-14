import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import DawarCashierPage from './pages/DawarCashierPage'
import CafeCashierPage from './pages/CafeCashierPage'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminDawarBranches from './pages/admin/AdminDawarBranches'
import AdminCafeBrands from './pages/admin/AdminCafeBrands'
import AdminCafeBranches from './pages/admin/AdminCafeBranches'
import AdminDistribution from './pages/admin/AdminDistribution'
import AdminLogs from './pages/admin/AdminLogs'
import './index.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dawar" element={<DawarCashierPage />} />
        <Route path="/cafe" element={<CafeCashierPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="dawar-branches" element={<AdminDawarBranches />} />
          <Route path="cafe-brands" element={<AdminCafeBrands />} />
          <Route path="cafe-branches" element={<AdminCafeBranches />} />
          <Route path="distribution" element={<AdminDistribution />} />
          <Route path="logs" element={<AdminLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
