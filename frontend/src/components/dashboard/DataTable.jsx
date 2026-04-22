import { ChevronLeft, ChevronRight, Search } from 'lucide-react';

const DataTable = ({
  columns,
  data,
  title,
  searchPlaceholder = 'Search...',
  onSearch,
  actions,
  headerActions
}) => {
  return (
    <div className="bg-dark-800/50 border border-dark-700/50 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-dark-700/50">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-white font-[family-name:var(--font-family-heading)]">
            {title}
          </h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-dark-900 border border-dark-700/50 rounded-xl px-3 py-2 gap-2 flex-1 sm:w-56">
              <Search className="w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                onChange={(e) => onSearch?.(e.target.value)}
                className="bg-transparent text-sm text-dark-200 placeholder:text-dark-500 outline-none flex-1"
              />
            </div>
            {headerActions}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-dark-700/50">
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="px-4 sm:px-5 py-3 text-left text-xs font-semibold text-dark-400 uppercase tracking-wider whitespace-nowrap"
                >
                  {col.header}
                </th>
              ))}
              {actions && (
                <th className="px-4 sm:px-5 py-3 text-right text-xs font-semibold text-dark-400 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700/30">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-dark-700/20 transition-colors">
                {columns.map((col, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-4 sm:px-5 py-3.5 text-sm text-dark-200 whitespace-nowrap"
                  >
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
                {actions && (
                  <td className="px-4 sm:px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      {actions(row)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="p-4 sm:p-5 border-t border-dark-700/50 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-sm text-dark-400">
          Showing <span className="text-dark-200 font-medium">1-{data.length}</span> of{' '}
          <span className="text-dark-200 font-medium">{data.length}</span> results
        </p>
        <div className="flex items-center gap-1.5">
          <button className="p-2 rounded-lg border border-dark-700/50 text-dark-400 hover:text-white hover:bg-dark-700 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="w-8 h-8 rounded-lg gradient-gold text-dark-900 text-sm font-semibold">
            1
          </button>
          <button className="w-8 h-8 rounded-lg border border-dark-700/50 text-dark-400 text-sm hover:text-white hover:bg-dark-700 transition-all">
            2
          </button>
          <button className="w-8 h-8 rounded-lg border border-dark-700/50 text-dark-400 text-sm hover:text-white hover:bg-dark-700 transition-all">
            3
          </button>
          <button className="p-2 rounded-lg border border-dark-700/50 text-dark-400 hover:text-white hover:bg-dark-700 transition-all">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default DataTable;
