import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoutes from './components/protectedRoutes';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardLayout from './layouts/dashboardLayout';
import Dashboard from './pages/Dashboard';
import Incident from './pages/Incident';


function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoutes />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/incidents" element={<Incident />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default App;