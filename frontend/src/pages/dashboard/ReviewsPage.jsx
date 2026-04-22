import { Star, Trash2, Eye, MessageSquare } from 'lucide-react';
import DataTable from '../../components/dashboard/DataTable';
import { reviews } from '../../data';
import { formatDate } from '../../utils';

const ReviewsPage = () => {
  const columns = [
    {
      header: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.customerName} className="w-9 h-9 rounded-full object-cover" />
          <span className="text-white font-medium">{row.customerName}</span>
        </div>
      ),
    },
    {
      header: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-3.5 h-3.5 ${i < row.rating ? 'text-gold-400 fill-gold-400' : 'text-dark-600'}`} />
          ))}
        </div>
      ),
    },
    { header: 'Service', accessor: 'service' },
    { header: 'Branch', render: (row) => row.branchName.split(' ')[1] },
    {
      header: 'Comment',
      render: (row) => <span className="text-dark-300 text-sm line-clamp-1 max-w-[200px]">{row.comment}</span>,
    },
    { header: 'Date', render: (row) => formatDate(row.date) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-4 sm:p-5 text-center">
          <p className="text-3xl font-bold text-gold-400 font-[family-name:var(--font-family-heading)]">4.8</p>
          <p className="text-dark-400 text-sm mt-2">Average Rating</p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-white font-[family-name:var(--font-family-heading)]">732</p>
          <p className="text-dark-400 text-sm mt-2">Total Reviews</p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-emerald-400 font-[family-name:var(--font-family-heading)]">96%</p>
          <p className="text-dark-400 text-sm mt-2">Positive</p>
        </div>
        <div className="bg-dark-800/50 border border-dark-700/50 rounded-xl p-5 text-center">
          <p className="text-3xl font-bold text-blue-400 font-[family-name:var(--font-family-heading)]">42</p>
          <p className="text-dark-400 text-sm mt-2">This Month</p>
        </div>
      </div>

      <DataTable
        title="Customer Reviews"
        columns={columns}
        data={reviews}
        searchPlaceholder="Search reviews..."
        actions={(row) => (
          <>
            <button className="p-2 rounded-lg text-dark-400 hover:text-blue-400 hover:bg-blue-500/10 transition-all" title="View">
              <Eye className="w-4 h-4" />
            </button>
            <button className="p-2 rounded-lg text-dark-400 hover:text-gold-400 hover:bg-gold-500/10 transition-all" title="Reply">
              <MessageSquare className="w-4 h-4" />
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

export default ReviewsPage;
