import React from 'react';
import { Table, Button, Space, Tag, Popconfirm, message } from 'antd';
import { EditOutlined, DeleteOutlined, CheckCircleOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const TaskList = ({ tasks, loading, onEdit, onDelete, onStatusChange }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case 'Pending':
                return 'orange';
            case 'In Progress':
                return 'blue';
            case 'Completed':
                return 'green';
            default:
                return 'default';
        }
    };

    const handleStatusChange = (taskId, newStatus) => {
        onStatusChange(taskId, newStatus);
    };

    const handleDelete = (taskId) => {
        onDelete(taskId);
    };

    const columns = [
        {
            title: 'Title',
            dataIndex: 'title',
            key: 'title',
            sorter: (a, b) => a.title.localeCompare(b.title),
            render: (text) => <strong>{text}</strong>,
        },
        {
            title: 'Description',
            dataIndex: 'description',
            key: 'description',
            render: (text) => text || '-',
            ellipsis: true,
        },
        {
            title: 'Due Date',
            dataIndex: 'dueDate',
            key: 'dueDate',
            sorter: (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
            render: (date) => dayjs(date).format('MMM DD, YYYY'),
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            filters: [
                { text: 'Pending', value: 'Pending' },
                { text: 'In Progress', value: 'In Progress' },
                { text: 'Completed', value: 'Completed' },
            ],
            onFilter: (value, record) => record.status === value,
            render: (status) => (
                <Tag color={getStatusColor(status)}>
                    {status}
                </Tag>
            ),
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_, record) => (
                <Space>
                    <Button
                        type="text"
                        icon={<EditOutlined />}
                        onClick={() => onEdit(record)}
                        size="small"
                    >
                        Edit
                    </Button>

                    <Popconfirm
                        title="Are you sure you want to delete this task?"
                        onConfirm={() => handleDelete(record._id)}
                        okText="Yes"
                        cancelText="No"
                    >
                        <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            size="small"
                        >
                            Delete
                        </Button>
                    </Popconfirm>

                    {record.status !== 'Completed' && (
                        <Button
                            type="text"
                            icon={<CheckCircleOutlined />}
                            onClick={() => handleStatusChange(record._id, 'Completed')}
                            size="small"
                            style={{ color: '#52c41a' }}
                        >
                            Complete
                        </Button>
                    )}
                </Space>
            ),
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={tasks}
            loading={loading}
            rowKey="_id"
            pagination={null}
            scroll={{ x: 800 }}
        />
    );
};

export default TaskList; 