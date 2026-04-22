import { Routes, Route } from 'react-router-dom';

// Layouts
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';

// Public Pages
import Home from '../pages/public/Home';
import Branches from '../pages/public/Branches';
import BranchDetails from '../pages/public/BranchDetails';
import Services from '../pages/public/Services';
import Staff from '../pages/public/Staff';
import Booking from '../pages/public/Booking';
import About from '../pages/public/About';
import Contact from '../pages/public/Contact';

// Auth
import Login from '../pages/auth/Login';

// Dashboard Pages
import SuperAdminDashboard from '../pages/dashboard/SuperAdminDashboard';
import BranchManagerDashboard from '../pages/dashboard/BranchManagerDashboard';
import BranchManagement from '../pages/dashboard/BranchManagement';
import ServiceManagement from '../pages/dashboard/ServiceManagement';
import StaffManagement from '../pages/dashboard/StaffManagement';
import AppointmentManagement from '../pages/dashboard/AppointmentManagement';
import ReviewsPage from '../pages/dashboard/ReviewsPage';
import TransactionsPage from '../pages/dashboard/TransactionsPage';
import SettingsPage from '../pages/dashboard/SettingsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/branches" element={<Branches />} />
        <Route path="/branches/:slug" element={<BranchDetails />} />
        <Route path="/services" element={<Services />} />
        <Route path="/staff" element={<Staff />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>

      {/* Auth */}
      <Route path="/login" element={<Login />} />

      {/* Super Admin Dashboard */}
      <Route element={<DashboardLayout role="admin" />}>
        <Route path="/admin/dashboard" element={<SuperAdminDashboard />} />
        <Route path="/admin/branches" element={<BranchManagement />} />
        <Route path="/admin/services" element={<ServiceManagement />} />
        <Route path="/admin/staff" element={<StaffManagement />} />
        <Route path="/admin/appointments" element={<AppointmentManagement />} />
        <Route path="/admin/reviews" element={<ReviewsPage />} />
        <Route path="/admin/transactions" element={<TransactionsPage />} />
        <Route path="/admin/settings" element={<SettingsPage />} />
      </Route>

      {/* Branch Manager Dashboard */}
      <Route element={<DashboardLayout role="manager" />}>
        <Route path="/manager/dashboard" element={<BranchManagerDashboard />} />
        <Route path="/manager/services" element={<ServiceManagement />} />
        <Route path="/manager/staff" element={<StaffManagement />} />
        <Route path="/manager/appointments" element={<AppointmentManagement />} />
        <Route path="/manager/reviews" element={<ReviewsPage />} />
        <Route path="/manager/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
