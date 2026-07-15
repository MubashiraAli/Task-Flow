const FilterBar = ({ status, onStatusChange, sort, onSortChange }) => {
  const statusOptions = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  const sortOptions = [
    { value: '', label: 'Order' },
    { value: 'newest', label: 'Newest' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
  ];

  return (
    <div className="filter-bar">
      <div className="filter-tabs">
        {statusOptions.map((opt) => (
          <button
            key={opt.value}
            className={`filter-tab ${status === opt.value ? 'filter-tab-active' : ''}`}
            onClick={() => onStatusChange(opt.value)}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <div className="filter-sort">
        <label>Sort:</label>
        <select className="form-input sort-select" value={sort} onChange={(e) => onSortChange(e.target.value)}>
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
