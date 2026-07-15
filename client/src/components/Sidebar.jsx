import { FiList, FiCheckSquare, FiAlertTriangle, FiTrendingUp } from 'react-icons/fi';
import ProgressBar from './ProgressBar';

const Sidebar = ({ stats, categories, selectedCategory, onCategoryChange }) => {
  const statCards = [
    { icon: <FiList />, label: 'Total Tasks', value: stats.total, color: '#6366F1' },
    { icon: <FiCheckSquare />, label: 'Completed', value: stats.completed, color: '#22c55e' },
    { icon: <FiTrendingUp />, label: 'Active', value: stats.active, color: '#f59e0b' },
    { icon: <FiAlertTriangle />, label: 'High Priority', value: stats.highPriority, color: '#ef4444' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h3 className="sidebar-title">Dashboard</h3>
        <ProgressBar completed={stats.completed} total={stats.total} />
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Statistics</h3>
        <div className="stats-grid">
          {statCards.map((card) => (
            <div key={card.label} className="stat-card">
              <div className="stat-icon" style={{ color: card.color, background: `${card.color}15` }}>
                {card.icon}
              </div>
              <div className="stat-info">
                <span className="stat-value">{card.value}</span>
                <span className="stat-label">{card.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-section">
        <h3 className="sidebar-title">Categories</h3>
        <div className="category-list">
          <button
            className={`category-item ${!selectedCategory ? 'category-active' : ''}`}
            onClick={() => onCategoryChange('')}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-item ${selectedCategory === cat ? 'category-active' : ''}`}
              onClick={() => onCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
