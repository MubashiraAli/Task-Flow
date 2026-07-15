import { useState, useEffect, useCallback, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { FiMenu, FiX } from 'react-icons/fi';

const Dashboard = () => {
  const { tasks, stats, loading, fetchTasks } = useTasks();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('');
  const [category, setCategory] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const fetchFiltered = useCallback(() => {
    const params = {};
    if (search) params.search = search;
    if (status !== 'all') params.status = status;
    if (sort) params.sort = sort;
    if (category) params.category = category;
    fetchTasks(params);
  }, [search, status, sort, category, fetchTasks]);

  useEffect(() => {
    fetchFiltered();
  }, [fetchFiltered]);

  const categories = useMemo(() => {
    const cats = [...new Set(tasks.map((t) => t.category))];
    return cats.filter(Boolean).sort();
  }, [tasks]);

  return (
    <div className="dashboard-layout">
      <div className="dashboard-header">
        <div className="dashboard-header-left">
          <button className="btn-icon sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <FiX /> : <FiMenu />}
          </button>
          <div>
            <h2>Welcome, {user?.name}</h2>
            <p className="dashboard-subtitle">
              {stats.active} active tasks &middot; {stats.completed} completed
            </p>
          </div>
        </div>
      </div>

      <div className={`dashboard-body ${sidebarOpen ? 'sidebar-visible' : ''}`}>
        <div className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`} onClick={() => setSidebarOpen(false)} />

        <Sidebar
          stats={stats}
          categories={categories}
          selectedCategory={category}
          onCategoryChange={(cat) => { setCategory(cat); setSidebarOpen(false); }}
        />

        <div className="dashboard-main">
          <TaskForm />

          <div className="dashboard-toolbar">
            <SearchBar value={search} onChange={setSearch} />
            <FilterBar
              status={status}
              onStatusChange={setStatus}
              sort={sort}
              onSortChange={setSort}
            />
          </div>

          {loading ? <Loader /> : <TaskList tasks={tasks} />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
