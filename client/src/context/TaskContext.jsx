import { createContext, useContext, useState, useCallback } from 'react';
import { taskService } from '../services';

const TaskContext = createContext(null);

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) throw new Error('useTasks must be used within TaskProvider');
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, active: 0, highPriority: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchTasks = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await taskService.getTasks(params);
      setTasks(data.tasks);
      setStats(data.stats);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (taskData) => {
    const { data } = await taskService.createTask(taskData);
    setTasks((prev) => [...prev, data]);
    return data;
  };

  const updateTask = async (id, taskData) => {
    const { data } = await taskService.updateTask(id, taskData);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    return data;
  };

  const deleteTask = async (id) => {
    const { data } = await taskService.deleteTask(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
    return data;
  };

  const toggleComplete = async (id) => {
    const { data } = await taskService.toggleComplete(id);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    return data;
  };

  const reorderTasks = async (reorderedTasks) => {
    const payload = reorderedTasks.map((t, i) => ({ _id: t._id, order: i }));
    const { data } = await taskService.reorderTasks(payload);
    setTasks(data);
    return data;
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        stats,
        loading,
        error,
        fetchTasks,
        createTask,
        updateTask,
        deleteTask,
        toggleComplete,
        reorderTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
