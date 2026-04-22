import { Plus, Eye, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { appointments } from '../../data';
import { formatCurrency, getStatusColor, formatDate } from '../../utils';

const AppointmentManagement = () => {
  const columns = [
    { header: 'ID', accessor: 'id' },
    {
      header: 'Customer',
      render: (row) => (
        <div>
          <p className="text-white font-medium">{row.customerName}</p>
          <p className="text-dark-400 text-xs">{row.phone}</p>
        </div>
      ),
    },
    { header: 'Service', accessor: 'service' },
    { header: 'Staff', accessor: 'staff' },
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
    { header: 'Amount', render: (row) => <span className="text-gold-400 font-semibold">{formatCurrency(row.amount)}</span> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Quick Filters */}
      <div className="flex flex-wrap gap-3">
        {['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'].map((filter) => (
          <button
            key={filter}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              filter === 'All'
                ? 'gradient-gold text-dark-900'
                : 'bg-dark-800/50 text-dark-300 border border-dark-700/50 hover:text-gold-400 hover:border-gold-500/30'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <DataTable
        title="All Appointments"
        columns={columns}
        data={appointments}
        searchPlaceholder="Search appointments..."
        headerActions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all whitespace-nowrap">
            <Plus className="w-4 h-4" />
            New Appointment
          </button>
        }
        actions={(row) => (
          <>
            <button className="p-2 rounded-lg text-dark-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg text-dark-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all" title="Approve">
              <CheckCircle className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Cancel">
              <XCircle className="w-4 h-4" />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default AppointmentManagement;
