import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Building2, Scissors, Users, CalendarDays, 
  Star, CreditCard, Settings, LogOut, ChevronLeft, X
} from 'lucide-react';

const DashboardSidebar = ({ isOpen, onClose, role = 'admin' }) => {
  const location = useLocation();
  
  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'Branches', path: '/admin/branches', icon: Building2 },
    { name: 'Services', path: '/admin/services', icon: Scissors },
    { name: 'Staff', path: '/admin/staff', icon: Users },
    { name: 'Appointments', path: '/admin/appointments', icon: CalendarDays },
    { name: 'Reviews', path: '/admin/reviews', icon: Star },
    { name: 'Transactions', path: '/admin/transactions', icon: CreditCard },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ];

  const managerLinks = [
    { name: 'Dashboard', path: '/manager/dashboard', icon: LayoutDashboard },
    { name: 'Services', path: '/manager/services', icon: Scissors },
    { name: 'Staff', path: '/manager/staff', icon: Users },
    { name: 'Appointments', path: '/manager/appointments', icon: CalendarDays },
    { name: 'Reviews', path: '/manager/reviews', icon: Star },
    { name: 'Settings', path: '/manager/settings', icon: Settings },
  ];

  const links = role === 'admin' ? adminLinks : managerLinks;

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full bg-dark-900 border-r border-dark-700/50 z-50 transition-all duration-300 flex flex-col
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          w-72 lg:w-64`}
      >
        {/* Header */}
        <div className="p-6 border-b border-dark-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl gradient-gold flex items-center justify-center">
                <Scissors className="w-4 h-4 text-dark-900" />
              </div>
              <div>
                <span className="text-lg font-bold font-[family-name:var(--font-family-heading)] text-gradient-gold">
                  GlamourX
                </span>
                <span className="block text-[9px] tracking-[0.2em] text-dark-400 uppercase -mt-0.5">
                  {role === 'admin' ? 'Super Admin' : 'Branch Manager'}
                </span>
              </div>
            </div>
            <button onClick={onClose} className="lg:hidden text-dark-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-3 overflow-y-auto">
          <p className="px-3 mb-3 text-[10px] font-semibold tracking-widest text-dark-500 uppercase">
            Main Menu
          </p>
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-gold-500/15 text-gold-400 border border-gold-500/20'
                        : 'text-dark-300 hover:text-white hover:bg-dark-800'
                    }`
                  }
                >
                  <link.icon className="w-5 h-5" />
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700/50">
          <NavLink
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-dark-400 hover:text-white hover:bg-dark-800 transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Website
          </NavLink>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200 mt-1">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default DashboardSidebar;
