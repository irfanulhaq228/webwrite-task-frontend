import api from './api';

export const taskService = {
    async getTasks(params = {}) {
        const response = await api.get('/tasks', { params });
        return response.data;
    },

    async getTask(id) {
        const response = await api.get(`/tasks/${id}`);
        return response.data.task;
    },

    async createTask(taskData) {
        const response = await api.post('/tasks', taskData);
        return response.data.task;
    },

    async updateTask(id, taskData) {
        const response = await api.put(`/tasks/${id}`, taskData);
        return response.data.task;
    },

    async deleteTask(id) {
        const response = await api.delete(`/tasks/${id}`);
        return response.data;
    },

    async updateTaskStatus(id, status) {
        const response = await api.patch(`/tasks/${id}/status`, { status });
        return response.data.task;
    },
}; 