const Task = require('../models/Task');

const getTasks = async (req, res) => {
  try {
    const { search, status, sort, priority, category } = req.query;
    const filter = { userId: req.user._id };

    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    if (status === 'active') {
      filter.completed = false;
    } else if (status === 'completed') {
      filter.completed = true;
    }

    if (priority && ['low', 'medium', 'high'].includes(priority)) {
      filter.priority = priority;
    }

    if (category) {
      filter.category = category;
    }

    let sortOption = { order: 1 };
    if (sort === 'dueDate') {
      sortOption = { dueDate: 1, order: 1 };
    } else if (sort === 'priority') {
      sortOption = { priority: -1, order: 1 };
    } else if (sort === 'newest') {
      sortOption = { createdAt: -1 };
    } else if (sort === 'oldest') {
      sortOption = { createdAt: 1 };
    }

    const tasks = await Task.find(filter).sort(sortOption);

    const stats = {
      total: tasks.length,
      completed: tasks.filter((t) => t.completed).length,
      active: tasks.filter((t) => !t.completed).length,
      highPriority: tasks.filter((t) => t.priority === 'high' && !t.completed).length,
    };

    res.json({ tasks, stats });
  } catch (error) {
    console.error('Get tasks error:', error.message);
    res.status(500).json({ message: 'Failed to fetch tasks' });
  }
};

const getTask = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json(task);
  } catch (error) {
    console.error('Get task error:', error.message);
    res.status(500).json({ message: 'Failed to fetch task' });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, priority, category, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const lastTask = await Task.findOne({ userId: req.user._id })
      .sort({ order: -1 })
      .select('order');

    const order = lastTask ? lastTask.order + 1 : 0;

    const task = await Task.create({
      title: title.trim(),
      description: description || '',
      priority: priority || 'medium',
      category: category || 'General',
      dueDate: dueDate || null,
      order,
      userId: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    console.error('Create task error:', error.message);
    res.status(500).json({ message: 'Failed to create task' });
  }
};

const updateTask = async (req, res) => {
  try {
    const { title, description, priority, category, dueDate } = req.body;

    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({ message: 'Title cannot be empty' });
      }
      task.title = title.trim();
    }
    if (description !== undefined) task.description = description;
    if (priority !== undefined) task.priority = priority;
    if (category !== undefined) task.category = category;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();

    res.json(task);
  } catch (error) {
    console.error('Update task error:', error.message);
    res.status(500).json({ message: 'Failed to update task' });
  }
};

const deleteTask = async (req, res) => {
  try {
    const task = await Task.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    await Task.updateMany(
      { userId: req.user._id, order: { $gt: task.order } },
      { $inc: { order: -1 } }
    );

    res.json({ message: 'Task deleted', deletedTask: task });
  } catch (error) {
    console.error('Delete task error:', error.message);
    res.status(500).json({ message: 'Failed to delete task' });
  }
};

const toggleComplete = async (req, res) => {
  try {
    const task = await Task.findOne({ _id: req.params.id, userId: req.user._id });

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    task.completed = !task.completed;
    await task.save();

    res.json(task);
  } catch (error) {
    console.error('Toggle complete error:', error.message);
    res.status(500).json({ message: 'Failed to toggle task completion' });
  }
};

const reorderTasks = async (req, res) => {
  try {
    const { tasks } = req.body;

    if (!Array.isArray(tasks)) {
      return res.status(400).json({ message: 'Tasks array is required' });
    }

    const bulkOps = tasks.map(({ _id, order }, index) => ({
      updateOne: {
        filter: { _id, userId: req.user._id },
        update: { $set: { order: order ?? index } },
      },
    }));

    await Task.bulkWrite(bulkOps);

    const updatedTasks = await Task.find({ userId: req.user._id }).sort({ order: 1 });

    res.json(updatedTasks);
  } catch (error) {
    console.error('Reorder tasks error:', error.message);
    res.status(500).json({ message: 'Failed to reorder tasks' });
  }
};

module.exports = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
  toggleComplete,
  reorderTasks,
};
