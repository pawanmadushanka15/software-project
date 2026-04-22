import { Menu, Bell, Search, User } from 'lucide-react';

const DashboardHeader = ({ onMenuClick, title }) => {
  return (
    <header className="bg-dark-900/80 backdrop-blur-xl border-b border-dark-700/50 sticky top-0 z-30">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Left */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-lg text-dark-300 hover:text-white hover:bg-dark-800 transition-all"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)]">
            {title}
          </h1>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="hidden sm:flex items-center bg-dark-800 border border-dark-700/50 rounded-xl px-3 py-2 gap-2 w-56">
            <Search className="w-4 h-4 text-dark-400" />
            <input
              type="text"
              placeholder="Search..."
              className="bg-transparent text-sm text-dark-200 placeholder:text-dark-500 outline-none flex-1"
            />
          </div>

          {/* Notifications */}
          <button className="relative p-2 rounded-xl text-dark-300 hover:text-white hover:bg-dark-800 transition-all border border-dark-700/50">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-400 rounded-full" />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-dark-700/50">
            <div className="w-9 h-9 rounded-xl bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
              <User className="w-4 h-4 text-gold-400" />
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-white leading-tight">Admin User</p>
              <p className="text-xs text-dark-400">Super Admin</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
