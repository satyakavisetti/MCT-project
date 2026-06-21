function Table({ columns, data }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-700/80 bg-slate-950/80 shadow-glass backdrop-blur-xl">
      <table className="min-w-full divide-y divide-slate-700 text-sm text-slate-200">
        <thead className="bg-slate-900/90 text-slate-400">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 text-left font-medium uppercase tracking-wider">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800 bg-slate-950/90">
          {data.map((row, idx) => (
            <tr key={idx} className="hover:bg-slate-900/80">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 align-top text-slate-200">
                  {column.render ? column.render(row) : row[column.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;
