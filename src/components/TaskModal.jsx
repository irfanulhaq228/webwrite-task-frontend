import React, { useEffect } from 'react';
import { Modal, Form, Input, DatePicker, Select, message } from 'antd';
import dayjs from 'dayjs';

const { TextArea } = Input;

const TaskModal = ({ visible, task, onCancel, onSave }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (visible && task) {
            form.setFieldsValue({
                title: task.title,
                description: task.description,
                dueDate: dayjs(task.dueDate),
                status: task.status,
            });
        } else if (visible) {
            form.resetFields();
        }
    }, [visible, task, form]);

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            const taskData = {
                ...values,
                dueDate: values.dueDate.toISOString(),
            };
            onSave(taskData);
        } catch (error) {
            message.error('Please fill in all required fields');
        }
    };

    const handleCancel = () => {
        form.resetFields();
        onCancel();
    };

    return (
        <Modal
            title={task ? 'Edit Task' : 'Create New Task'}
            open={visible}
            onOk={handleOk}
            onCancel={handleCancel}
            okText={task ? 'Update' : 'Create'}
            cancelText="Cancel"
            width={600}
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    status: 'Pending',
                }}
            >
                <Form.Item
                    name="title"
                    label="Title"
                    rules={[
                        { required: true, message: 'Please enter task title!' },
                        { max: 100, message: 'Title cannot exceed 100 characters!' }
                    ]}
                >
                    <Input placeholder="Enter task title" />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Description"
                    rules={[
                        { max: 500, message: 'Description cannot exceed 500 characters!' }
                    ]}
                >
                    <TextArea
                        rows={4}
                        placeholder="Enter task description (optional)"
                    />
                </Form.Item>

                <Form.Item
                    name="dueDate"
                    label="Due Date"
                    rules={[
                        { required: true, message: 'Please select due date!' }
                    ]}
                >
                    <DatePicker
                        showTime
                        format="YYYY-MM-DD HH:mm"
                        placeholder="Select due date and time"
                        style={{ width: '100%' }}
                        disabledDate={(current) => current && current < dayjs().startOf('day')}
                    />
                </Form.Item>

                <Form.Item
                    name="status"
                    label="Status"
                    rules={[
                        { required: true, message: 'Please select status!' }
                    ]}
                >
                    <Select
                        placeholder="Select status"
                        options={[
                            { value: 'Pending', label: 'Pending' },
                            { value: 'In Progress', label: 'In Progress' },
                            { value: 'Completed', label: 'Completed' },
                        ]}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default TaskModal; 