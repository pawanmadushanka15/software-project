import { Plus, Eye, Edit, Trash2, Star, MapPin } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { staff } from '../../data';

const StaffManagement = () => {
  const columns = [
    {
      header: 'Staff Member',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.image} alt={row.name} className="w-10 h-10 rounded-full object-cover border-2 border-dark-700" />
          <div>
            <p className="text-white font-medium">{row.name}</p>
            <p className="text-dark-400 text-xs">{row.role}</p>
          </div>
        </div>
      ),
    },
    { header: 'Specialization', render: (row) => <span className="text-dark-300 text-sm">{row.specialization}</span> },
    { header: 'Experience', accessor: 'experience' },
    {
      header: 'Branch',
      render: (row) => (
        <div className="flex items-center gap-1.5 text-dark-300 text-sm">
          <MapPin className="w-3.5 h-3.5 text-gold-500" />
          {row.branchName.split(' ')[1]}
        </div>
      ),
    },
    {
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Star className="w-3.5 h-3.5 text-gold-400 fill-gold-400" />
          <span className="text-gold-400 font-semibold text-sm">{row.rating}</span>
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => (
        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
          row.available ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'
        }`}>
          {row.available ? 'Available' : 'Busy'}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <DataTable
        title="Staff Management"
        columns={columns}
        data={staff}
        searchPlaceholder="Search staff..."
        headerActions={
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold gradient-gold text-dark-900 hover:shadow-lg hover:shadow-gold-500/25 transition-all whitespace-nowrap">
            <Plus className="w-4 h-4" />
            Add Staff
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

export default StaffManagement;
