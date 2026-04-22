import { Plus, Eye, Edit, Trash2, MapPin, Star } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { branches } from '../../data';

const BranchManagement = () => {
  const columns = [
    {
      header: 'Branch',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-lg object-cover" />
          <div>
            <p className="text-white font-medium">{row.name}</p>
            <p className="text-dark-400 text-xs">{row.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Location',
      render: (row) => (
        <div className="flex items-center gap-2 text-dark-300">
          <MapPin className="w-3.5 h-3.5 text-gold-500" />
          <span>{row.address}</span>
        </div>
      ),
    },
    { header: 'Phone', accessor: 'phone' },
    {
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
          <span className="text-gold-400 font-semibold">{row.rating}</span>
          <span className="text-dark-400 text-xs">({row.reviewCount})</span>
        </div>
      ),
    },
    {
      header: 'Hours',
      render: (row) => <span className="text-dark-300 text-xs">{row.openingHours.weekdays}</span>,
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <DataTable
        title="Branch Management"
        columns={columns}
        data={branches}
        searchPlaceholder="Search branches..."
        headerActions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add Branch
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

export default BranchManagement;
