import React, { useState, useEffect } from 'react';
import { Layout, Typography, Button, Space, Select, message } from 'antd';
import { PlusOutlined, LogoutOutlined, UserOutlined } from '@ant-design/icons';

import { useAuth } from '../contexts/AuthContext';

import TaskList from './TaskList';
import TaskModal from './TaskModal';
import { taskService } from '../services/taskService';

const { Header, Content } = Layout;
const { Title } = Typography;

const Dashboard = () => {
    const { user, logout } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [statusFilter, setStatusFilter] = useState('all');

    useEffect(() => {
        fetchTasks();
    }, [statusFilter]);

    const fetchTasks = async () => {
        setLoading(true);
        try {
            const params = statusFilter !== 'all' ? { status: statusFilter } : {};
            const response = await taskService.getTasks(params);
            setTasks(response.tasks || []);
        } catch (error) {
            message.error('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = () => {
        setEditingTask(null);
        setModalVisible(true);
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setModalVisible(true);
    };

    const handleModalClose = () => {
        setModalVisible(false);
        setEditingTask(null);
    };

    const handleTaskSave = async (taskData) => {
        try {
            if (editingTask) {
                await taskService.updateTask(editingTask._id, taskData);
                message.success('Task updated successfully');
            } else {
                await taskService.createTask(taskData);
                message.success('Task created successfully');
            }
            fetchTasks();
            handleModalClose();
        } catch (error) {
            message.error('Failed to save task');
        }
    };

    const handleDeleteTask = async (taskId) => {
        try {
            await taskService.deleteTask(taskId);
            message.success('Task deleted successfully');
            fetchTasks();
        } catch (error) {
            message.error('Failed to delete task');
        }
    };

    const handleStatusChange = async (taskId, status) => {
        try {
            await taskService.updateTaskStatus(taskId, status);
            message.success('Task status updated');
            fetchTasks();
        } catch (error) {
            message.error('Failed to update task status');
        }
    };

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <Header style={{
                display: 'flex',
                minWidth: '100vw',
                alignItems: 'center',
                justifyContent: 'space-between',
                background: '#fff',
                padding: '0 24px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
                <Title level={3} style={{ margin: 0, color: '#1890ff' }}>
                    Webwrite Task
                </Title>

                <Space>
                    <span style={{ color: '#666' }}>
                        <UserOutlined /> {user?.username}
                    </span>
                    <Button
                        type="text"
                        icon={<LogoutOutlined />}
                        onClick={logout}
                    >
                        Logout
                    </Button>
                </Space>
            </Header>

            <Content style={{ padding: '24px' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 24
                }}>
                    <Space>
                        <Select
                            value={statusFilter}
                            onChange={setStatusFilter}
                            style={{ width: 150 }}
                            options={[
                                { value: 'all', label: 'All Tasks' },
                                { value: 'Pending', label: 'Pending' },
                                { value: 'In Progress', label: 'In Progress' },
                                { value: 'Completed', label: 'Completed' }
                            ]}
                        />
                    </Space>

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleCreateTask}
                    >
                        Add Task
                    </Button>
                </div>

                <TaskList
                    tasks={tasks}
                    loading={loading}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                    onStatusChange={handleStatusChange}
                />

                <TaskModal
                    visible={modalVisible}
                    task={editingTask}
                    onCancel={handleModalClose}
                    onSave={handleTaskSave}
                />
            </Content>
        </Layout>
    );
};

export default Dashboard; 