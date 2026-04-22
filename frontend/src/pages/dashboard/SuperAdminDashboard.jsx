import { Building2, Users, CalendarDays, DollarSign, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import StatsCard from '../../components/cards/StatsCard';
import DataTable from '../../components/dashboard/DataTable';
import { appointments, revenueSummary } from '../../data';
import { formatCurrency, getStatusColor, formatDate } from '../../utils';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const SuperAdminDashboard = () => {
  const chartData = {
    labels: revenueSummary.monthlyData.labels,
    datasets: [
      {
        label: 'Colombo',
        data: revenueSummary.monthlyData.colombo,
        backgroundColor: 'rgba(212, 168, 67, 0.8)',
        borderRadius: 6,
      },
      {
        label: 'Kandy',
        data: revenueSummary.monthlyData.kandy,
        backgroundColor: 'rgba(212, 168, 67, 0.5)',
        borderRadius: 6,
      },
      {
        label: 'Galle',
        data: revenueSummary.monthlyData.galle,
        backgroundColor: 'rgba(212, 168, 67, 0.25)',
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#a3a3a3', font: { family: 'Inter', size: 12 }, usePointStyle: true, pointStyle: 'circle' },
      },
    },
    scales: {
      x: { ticks: { color: '#a3a3a3', font: { size: 11 } }, grid: { color: 'rgba(64, 64, 64, 0.3)' } },
      y: { ticks: { color: '#a3a3a3', font: { size: 11 } }, grid: { color: 'rgba(64, 64, 64, 0.3)' } },
    },
  };

  const columns = [
    { header: 'ID', accessor: 'id' },
    { header: 'Customer', accessor: 'customerName' },
    { header: 'Service', accessor: 'service' },
    { header: 'Branch', render: (row) => row.branch.split(' ')[1] },
    { header: 'Date', render: (row) => formatDate(row.date) },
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
      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <StatsCard title="Total Branches" value="3" change="+0%" changeType="positive" icon={Building2} color="gold" />
        <StatsCard title="Total Staff" value={revenueSummary.activeStaff.toString()} change="+12%" changeType="positive" icon={Users} color="blue" />
        <StatsCard title="Total Bookings" value={revenueSummary.totalBookings.toLocaleString()} change="+8.5%" changeType="positive" icon={CalendarDays} color="green" />
        <StatsCard title="Total Revenue" value={formatCurrency(revenueSummary.totalRevenue)} change="+15.3%" changeType="positive" icon={DollarSign} color="purple" />
      </div>

      {/* Chart + Branch Performance */}
      <div className="grid lg:grid-cols-3 gap-4 md:gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)]">
              Revenue Overview
            </h3>
            <div className="flex items-center gap-1 text-emerald-400 text-sm">
              <TrendingUp className="w-4 h-4" />
              <span>+15.3% this month</span>
            </div>
          </div>
          <div className="h-[300px]">
            <Bar data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Branch Performance */}
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)] mb-5">
            Branch Performance
          </h3>
          <div className="space-y-4">
            {revenueSummary.branchPerformance.map((branch, i) => (
              <div key={i} className="bg-dark-900/50 border border-dark-700/30 rounded-xl p-4 hover-lift">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-semibold text-sm">{branch.branch}</h4>
                  <span className="text-gold-400 text-sm flex items-center gap-1">
                    <ArrowUpRight className="w-3 h-3" />
                    {branch.rating}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-dark-400">Revenue</span>
                  <span className="text-dark-200">{formatCurrency(branch.revenue)}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <span className="text-dark-400">Bookings</span>
                  <span className="text-dark-200">{branch.bookings}</span>
                </div>
                {/* Progress bar */}
                <div className="mt-3 h-1.5 bg-dark-700 rounded-full overflow-hidden">
                  <div
                    className="h-full gradient-gold rounded-full"
                    style={{ width: `${(branch.revenue / 1250000) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <DataTable
        title="Recent Bookings"
        columns={columns}
        data={appointments}
        searchPlaceholder="Search bookings..."
      />
    </div>
  );
};

export default SuperAdminDashboard;
