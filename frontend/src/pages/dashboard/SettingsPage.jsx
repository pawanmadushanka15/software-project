import { useState } from 'react';
import { User, Mail, Phone, Lock, Bell, Shield, Save, Camera } from 'lucide-react';

const SettingsPage = () => {
  const [profile, setProfile] = useState({
    name: 'Admin User',
    email: 'admin@glamourx.lk',
    phone: '+94 11 234 5678',
    role: 'Super Admin',
  });

  const handleSave = (e) => {
    e.preventDefault();
    alert('Settings saved! (Demo - no backend connected)');
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      {/* Profile Section */}
      <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
        <h3 className="text-xl font-semibold text-white font-[family-name:var(--font-family-heading)] mb-6 flex items-center gap-3">
          <User className="w-5 h-5 text-gold-400" />
          Profile Information
        </h3>

        <div className="flex flex-col sm:flex-row gap-8 mb-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                <User className="w-10 h-10 text-gold-400" />
              </div>
              <button className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg gradient-gold flex items-center justify-center text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <p className="text-dark-400 text-xs">Upload Photo</p>
          </div>

          <form onSubmit={handleSave} className="flex-1 space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2.5">Full Name</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2.5">Role</label>
                <input
                  type="text"
                  value={profile.role}
                  disabled
                  className="w-full bg-dark-900/50 border border-dark-700/50 rounded-xl px-4 py-3.5 text-dark-400 text-sm cursor-not-allowed"
                />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full bg-dark-900 border border-dark-700/50 rounded-xl pl-11 pr-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-300 mb-2.5">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full bg-dark-900 border border-dark-700/50 rounded-xl pl-11 pr-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors"
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </form>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
        <h3 className="text-xl font-semibold text-white font-[family-name:var(--font-family-heading)] mb-6 flex items-center gap-3">
          <Lock className="w-5 h-5 text-gold-400" />
          Change Password
        </h3>
        <div className="space-y-6 max-w-md">
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2.5">Current Password</label>
            <input
              type="password"
              placeholder="Enter current password"
              className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2.5">New Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-dark-300 mb-2.5">Confirm New Password</label>
            <input
              type="password"
              placeholder="Confirm new password"
              className="w-full bg-dark-900 border border-dark-700/50 rounded-xl px-4 py-3.5 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all">
            <Lock className="w-4 h-4" />
            Update Password
          </button>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 lg:p-8">
        <h3 className="text-xl font-semibold text-white font-[family-name:var(--font-family-heading)] mb-6 flex items-center gap-3">
          <Bell className="w-5 h-5 text-gold-400" />
          Notification Preferences
        </h3>
        <div className="space-y-5">
          {[
            { label: 'New booking notifications', desc: 'Get notified when a new appointment is booked', checked: true },
            { label: 'Cancellation alerts', desc: 'Get notified when an appointment is cancelled', checked: true },
            { label: 'Daily summary email', desc: 'Receive a daily summary of bookings and revenue', checked: false },
            { label: 'Review notifications', desc: 'Get notified when a new review is submitted', checked: true },
            { label: 'Staff updates', desc: 'Get notified about staff availability changes', checked: false },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-5 bg-dark-900/50 rounded-xl border border-dark-700/30">
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-dark-400 text-xs mt-1">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={item.checked} className="sr-only peer" />
                <div className="w-11 h-6 bg-dark-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-dark-400 after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gold-500 peer-checked:after:bg-dark-900" />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
