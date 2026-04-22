import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import DashboardSidebar from '../components/dashboard/DashboardSidebar';
import DashboardHeader from '../components/dashboard/DashboardHeader';

const DashboardLayout = ({ role = 'admin' }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const getTitle = () => {
    const path = location.pathname;
    if (path.includes('dashboard')) return 'Dashboard';
    if (path.includes('branches')) return 'Branch Management';
    if (path.includes('services')) return 'Service Management';
    if (path.includes('staff')) return 'Staff Management';
    if (path.includes('appointments')) return 'Appointments';
    if (path.includes('reviews')) return 'Reviews';
    if (path.includes('transactions')) return 'Transactions';
    if (path.includes('settings')) return 'Settings';
    return 'Dashboard';
  };

  return (
    <div className="min-h-screen bg-dark-950">
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        role={role}
      />
      <div className="lg:ml-64">
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
          title={getTitle()}
        />
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
