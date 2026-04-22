import { Plus, Eye, Edit, Trash2, Clock } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { services } from '../../data';
import { formatCurrency } from '../../utils';

const ServiceManagement = () => {
  const columns = [
    {
      header: 'Service',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />
          <div>
            <p className="text-white font-medium">{row.name}</p>
            <p className="text-dark-400 text-xs">{row.category}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Duration',
      render: (row) => (
        <div className="flex items-center gap-1.5 text-dark-300">
          <Clock className="w-3.5 h-3.5 text-gold-500" />
          {row.duration}
        </div>
      ),
    },
    {
      header: 'Price',
      render: (row) => <span className="text-gold-400 font-semibold">{formatCurrency(row.price)}</span>,
    },
    {
      header: 'Branches',
      render: (row) => (
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30">
          {row.branchIds.length} branches
        </span>
      ),
    },
    {
      header: 'Category',
      render: (row) => (
        <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gold-500/20 text-gold-400 border border-gold-500/30">
          {row.category}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <DataTable
        title="Service Management"
        columns={columns}
        data={services}
        searchPlaceholder="Search services..."
        headerActions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add Service
          </button>
        }
        actions={(row) => (
          <>
            <button className="p-2 rounded-lg text-dark-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg text-dark-400 hover:text-gold-400 hover:bg-gold-500/10 transition-all" title="Edit">
              <Edit className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg text-dark-400 hover:text-red-400 hover:bg-red-500/10 transition-all" title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default ServiceManagement;
