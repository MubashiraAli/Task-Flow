import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useToast } from '../context/ToastContext';
import { FiPlus } from 'react-icons/fi';

const TaskForm = () => {
  const { createTask } = useTasks();
  const { addToast } = useToast();
  const [expanded, setExpanded] = useState(false);

  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    category: 'General',
    dueDate: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    try {
      await createTask({
        ...form,
        dueDate: form.dueDate || null,
      });
      setForm({ title: '', description: '', priority: 'medium', category: 'General', dueDate: '' });
      setExpanded(false);
      addToast('Task created!', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div className="task-form-container">
      {!expanded ? (
        <button className="task-form-trigger" onClick={() => setExpanded(true)}>
          <FiPlus />
          <span>Add new task</span>
        </button>
      ) : (
        <form className="task-form" onSubmit={handleSubmit}>
          <input
            className="form-input task-form-title-input"
            name="title"
            placeholder="Task title..."
            value={form.title}
            onChange={handleChange}
            autoFocus
          />
          <textarea
            className="form-input"
            name="description"
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
            rows={2}
          />
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select className="form-input" name="priority" value={form.priority} onChange={handleChange}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                className="form-input"
                name="category"
                placeholder="General"
                value={form.category}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                className="form-input"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setExpanded(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default TaskForm;
