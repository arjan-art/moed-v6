import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import EmployeePortal from './pages/EmployeePortal';
import AdminLogin from './pages/admin/Login';
import AdminDashboard from './pages/admin/Dashboard';
import AdminEmployees from './pages/admin/Employees';
import AdminTimeEntries from './pages/admin/TimeEntries';
import AdminWorkZones from './pages/admin/WorkZones';
import AdminManagement from './pages/admin/AdminManagement';
import AdminSettings from './pages/admin/Settings';
import AdminLayout from './components/AdminLayout';

function AdminGuard({ children }: { children: React.ReactNode }) {
  const adminSession = sessionStorage.getItem('moed_admin_session');
  if (!adminSession) {
    return <Navigate to="/admin/login" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<EmployeePortal />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminGuard><AdminLayout /></AdminGuard>}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="employees" element={<AdminEmployees />} />
          <Route path="time-entries" element={<AdminTimeEntries />} />
          <Route path="work-zones" element={<AdminWorkZones />} />
          <Route path="admins" element={<AdminManagement />} />
          <Route path="settings" element={<AdminSettings />} />
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
