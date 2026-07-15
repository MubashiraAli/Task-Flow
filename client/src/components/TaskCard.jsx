import { useState } from 'react';
import { useTasks } from '../context/TaskContext';
import { useToast } from '../context/ToastContext';
import Modal from './Modal';
import { FiEdit2, FiTrash2, FiCheck, FiClock, FiFlag } from 'react-icons/fi';

const priorityColors = {
  high: { bg: 'rgba(239,68,68,0.1)', color: '#ef4444', label: 'High' },
  medium: { bg: 'rgba(245,158,11,0.1)', color: '#f59e0b', label: 'Medium' },
  low: { bg: 'rgba(34,197,94,0.1)', color: '#22c55e', label: 'Low' },
};

const TaskCard = ({ task, provided }) => {
  const { updateTask, deleteTask, toggleComplete } = useTasks();
  const { addToast } = useToast();
  const [showEditModal, setShowEditModal] = useState(false);

  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description || '',
    priority: task.priority,
    category: task.category,
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
  });

  const priority = priorityColors[task.priority] || priorityColors.medium;

  const handleToggle = async () => {
    try {
      await toggleComplete(task._id);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(task._id);
      addToast('Task deleted', 'success');
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleEdit = async (e) => {
    e.preventDefault();
    try {
      await updateTask(task._id, {
        ...editForm,
        dueDate: editForm.dueDate || null,
      });
      addToast('Task updated', 'success');
      setShowEditModal(false);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const isOverdue =
    task.dueDate && !task.completed && new Date(task.dueDate) < new Date(new Date().toDateString());

  return (
    <>
      <div
        className={`task-card ${task.completed ? 'task-completed' : ''}`}
        ref={provided?.innerRef}
        {...(provided?.draggableProps || {})}
        {...(provided?.dragHandleProps || {})}
      >
        <div className="task-card-left">
          <button
            className={`task-checkbox ${task.completed ? 'task-checked' : ''}`}
            onClick={handleToggle}
          >
            {task.completed && <FiCheck />}
          </button>

          <div className="task-card-body">
            <div className="task-card-title-row">
              <h4 className={`task-title ${task.completed ? 'title-completed' : ''}`}>
                {task.title}
              </h4>
            </div>

            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            <div className="task-meta">
              <span
                className="task-priority-badge"
                style={{ background: priority.bg, color: priority.color }}
              >
                <FiFlag size={12} />
                {priority.label}
              </span>

              {task.category && (
                <span className="task-category-badge">{task.category}</span>
              )}

              {task.dueDate && (
                <span className={`task-due-date ${isOverdue ? 'task-overdue' : ''}`}>
                  <FiClock size={12} />
                  {new Date(task.dueDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="task-card-actions">
          <button className="btn-icon" onClick={() => setShowEditModal(true)} title="Edit">
            <FiEdit2 />
          </button>
          <button className="btn-icon" onClick={handleDelete} title="Delete" style={{ color: 'var(--error)' }}>
            <FiTrash2 />
          </button>
        </div>
      </div>

      <Modal isOpen={showEditModal} onClose={() => setShowEditModal(false)} title="Edit Task">
        <form onSubmit={handleEdit}>
          <div className="form-group">
            <label>Title</label>
            <input
              className="form-input"
              value={editForm.title}
              onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              className="form-input"
              value={editForm.description}
              onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
              rows={3}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Priority</label>
              <select
                className="form-input"
                value={editForm.priority}
                onChange={(e) => setEditForm({ ...editForm, priority: e.target.value })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                className="form-input"
                value={editForm.category}
                onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
              />
            </div>
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              className="form-input"
              value={editForm.dueDate}
              onChange={(e) => setEditForm({ ...editForm, dueDate: e.target.value })}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
          </div>
        </form>
      </Modal>
    </>
  );
};

export default TaskCard;
