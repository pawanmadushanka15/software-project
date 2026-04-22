import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Scissors, ArrowRight } from 'lucide-react';

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo - navigate to admin dashboard
    if (formData.email && formData.password) {
      window.location.href = '/admin/dashboard';
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left - Background */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&q=80"
          alt="Salon"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 to-dark-950/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-12">
            <div className="w-14 h-14 rounded-2xl gradient-gold flex items-center justify-center mx-auto mb-6">
              <Scissors className="w-7 h-7 text-dark-900" />
            </div>
            <h2 className="text-3xl font-bold font-[family-name:var(--font-family-heading)] text-white mb-4">
              Welcome Back
            </h2>
            <p className="text-dark-300 text-lg max-w-sm mx-auto leading-relaxed">
              Access your dashboard to manage branches, services, and appointments with ease.
            </p>
          </div>
        </div>
      </div>

      {/* Right - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-dark-950 p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl gradient-gold flex items-center justify-center">
              <Scissors className="w-5 h-5 text-dark-900" />
            </div>
            <span className="text-2xl font-bold font-[family-name:var(--font-family-heading)] text-gradient-gold">
              GlamourX
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-3xl font-bold font-[family-name:var(--font-family-heading)] text-white mb-2">
              Sign In
            </h1>
            <p className="text-dark-400">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="admin@glamourx.lk"
                  className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl pl-11 pr-4 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-dark-300 mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  placeholder="Enter your password"
                  className="w-full bg-dark-800/50 border border-dark-700/50 rounded-xl pl-11 pr-12 py-3 text-dark-200 text-sm outline-none focus:border-gold-500/50 transition-colors placeholder:text-dark-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-dark-600 bg-dark-800 text-gold-500 focus:ring-gold-500/20"
                />
                <span className="text-dark-400 text-sm">Remember me</span>
              </label>
              <a href="#" className="text-gold-400 text-sm hover:text-gold-300 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transform hover:scale-[1.02] transition-all duration-300"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick access buttons for demo */}
          <div className="mt-8 pt-8 border-t border-dark-700/50">
            <p className="text-dark-500 text-xs text-center mb-4">Quick Demo Access</p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/admin/dashboard"
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-center text-gold-400 border border-gold-500/30 hover:bg-gold-500/10 transition-all"
              >
                Super Admin
              </Link>
              <Link
                to="/manager/dashboard"
                className="px-4 py-2.5 rounded-xl text-sm font-medium text-center text-dark-300 border border-dark-700/50 hover:bg-dark-800 transition-all"
              >
                Branch Manager
              </Link>
            </div>
          </div>

          <p className="text-center text-dark-500 text-sm mt-8">
            <Link to="/" className="text-gold-400 hover:text-gold-300 transition-colors">
              ← Back to Website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
