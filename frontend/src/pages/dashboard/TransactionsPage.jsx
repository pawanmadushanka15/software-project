import { Eye, Download, DollarSign } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { transactions } from '../../data';
import { formatCurrency, formatDate, getStatusColor } from '../../utils';

const TransactionsPage = () => {
  const totalCompleted = transactions.filter((t) => t.status === 'completed').reduce((acc, t) => acc + t.amount, 0);
  const totalPending = transactions.filter((t) => t.status === 'pending').reduce((acc, t) => acc + t.amount, 0);

  const columns = [
    { header: 'Transaction ID', accessor: 'id' },
    { header: 'Appointment', accessor: 'appointmentId' },
    {
      header: 'Customer',
      render: (row) => <span className="text-white font-medium">{row.customerName}</span>,
    },
    { header: 'Service', accessor: 'service' },
    { header: 'Branch', render: (row) => row.branch.split(' ')[1] },
    { header: 'Date', render: (row) => formatDate(row.date) },
    {
      header: 'Method',
      render: (row) => (
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-dark-700/50 text-dark-300 border border-dark-600/50">
          {row.method}
        </span>
      ),
    },
    {
      header: 'Amount',
      render: (row) => <span className="text-gold-400 font-semibold">{formatCurrency(row.amount)}</span>,
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(row.status)}`}>
          {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-gold-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-gold-400" />
            </div>
            <span className="text-dark-400 text-sm">Total Revenue</span>
          </div>
          <p className="text-2xl font-bold text-white font-[family-name:var(--font-family-heading)]">
            {formatCurrency(totalCompleted + totalPending)}
          </p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <span className="text-dark-400 text-sm">Completed</span>
          </div>
          <p className="text-2xl font-bold text-emerald-400 font-[family-name:var(--font-family-heading)]">
            {formatCurrency(totalCompleted)}
          </p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/20 flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-dark-400 text-sm">Pending</span>
          </div>
          <p className="text-2xl font-bold text-amber-400 font-[family-name:var(--font-family-heading)]">
            {formatCurrency(totalPending)}
          </p>
        </div>
      </div>

      <DataTable
        title="Transaction History"
        columns={columns}
        data={transactions}
        searchPlaceholder="Search transactions..."
        headerActions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-dark-300 border border-dark-700/50 hover:text-white hover:bg-dark-800 transition-all whitespace-nowrap">
            <Download className="w-4 h-4" />
            Export
          </button>
        }
        actions={(row) => (
          <button className="p-2 rounded-lg text-dark-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View">
            <Eye className="w-4 h-4" />
          </button>
        )}
      />
    </div>
  );
};

export default TransactionsPage;
