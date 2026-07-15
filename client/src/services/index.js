import API from './api';

export const authService = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getProfile: () => API.get('/auth/profile'),
  logout: () => API.post('/auth/logout'),
};

export const taskService = {
  getTasks: (params) => API.get('/tasks', { params }),
  getTask: (id) => API.get(`/tasks/${id}`),
  createTask: (data) => API.post('/tasks', data),
  updateTask: (id, data) => API.put(`/tasks/${id}`, data),
  deleteTask: (id) => API.delete(`/tasks/${id}`),
  toggleComplete: (id) => API.patch(`/tasks/${id}/complete`),
  reorderTasks: (tasks) => API.patch('/tasks/reorder', { tasks }),
};
