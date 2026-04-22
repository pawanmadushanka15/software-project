import { CalendarDays, DollarSign, Users, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import StatsCard from '../../components/cards/StatsCard';
import DataTable from '../../components/dashboard/DataTable';
import { appointments, staff, revenueSummary } from '../../data';
import { formatCurrency, getStatusColor, formatDate } from '../../utils';

const BranchManagerDashboard = () => {
  const todayAppointments = appointments.filter((a) => a.branchId === 2);
  const branchStaff = staff.filter((s) => s.branchId === 2);

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Customer', accessor: 'customerName' },
    { header: 'Service', accessor: 'service' },
    { header: 'Staff', accessor: 'staff' },
    { header: 'Time', accessor: 'time' },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(row.status)}`}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
    },
    { header: 'Amount', render: (row) => formatCurrency(row.amount) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Branch Info */}
      <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white font-[family-name:var(--font-family-heading)]">
            GlamourX Kandy
          </h2>
          <p className="text-dark-400 text-sm mt-1">15 Peradeniya Road, Kandy • Branch Manager View</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
          <CheckCircle className="w-4 h-4" />
          Branch Open
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatsCard title="Today's Bookings" value={revenueSummary.todayBookings.toString()} change="+3" changeType="positive" icon={CalendarDays} color="gold" />
        <StatsCard title="Branch Revenue" value={formatCurrency(revenueSummary.weeklyRevenue)} change="+12%" changeType="positive" icon={DollarSign} color="green" />
        <StatsCard title="Active Staff" value={branchStaff.filter((s) => s.available).length.toString()} icon={Users} color="blue" />
        <StatsCard title="Pending Appointments" value={revenueSummary.pendingAppointments.toString()} change="3 urgent" changeType="negative" icon={Clock} color="purple" />
      </div>

      {/* Grid: Appointments + Staff */}
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Appointments */}
        <div className="lg:col-span-2">
          <DataTable
            title="Today's Appointments"
            columns={columns}
            data={todayAppointments}
            searchPlaceholder="Search appointments..."
          />
        </div>

        {/* Staff Availability */}
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5">
            Staff Availability
          </h3>
          <div className="space-y-3">
            {branchStaff.map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-3 bg-dark-900/50 rounded-xl border border-dark-700/30">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-9 h-9 rounded-full object-cover border-2 border-dark-700"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{member.name}</p>
                  <p className="text-dark-400 text-xs mt-0.5">{member.role}</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    member.available
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'bg-red-500/20 text-red-400'
                  }`}
                >
                  {member.available ? 'Available' : 'Busy'}
                </span>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-5 border-t border-dark-700/50 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-dark-400">Available</span>
              <span className="text-emerald-400 font-medium">{branchStaff.filter((s) => s.available).length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-dark-400">Busy</span>
              <span className="text-red-400 font-medium">{branchStaff.filter((s) => !s.available).length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-dark-400">Total</span>
              <span className="text-white font-medium">{branchStaff.length}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BranchManagerDashboard;
