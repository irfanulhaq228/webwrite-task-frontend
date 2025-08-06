import React from 'react';
import { Form, Input, Button, Card, Typography, Divider } from 'antd';
import { UserOutlined, LockOutlined, MailOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import 'antd/dist/reset.css';
import toast from 'react-hot-toast';

const { Title, Text } = Typography;

const Login = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();
    const { login } = useAuth();

    const onFinish = async (values) => {
        const result = await login(values.email, values.password);
        if (result.success) {
            navigate('/dashboard');
        } else {
            toast.error("Invalid Credentials")
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            minWidth: '100vw',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: 'rgba(190,190,190,1)'
        }}>
            <Card style={{ width: 400, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={2} style={{ marginBottom: 8 }}>
                        Webwrite Task
                    </Title>
                    <Text type="secondary">Sign in to your account</Text>
                </div>

                <Form
                    form={form}
                    name="login"
                    onFinish={onFinish}
                    layout="vertical"
                    size="large"
                >
                    <Form.Item
                        name="email"
                        rules={[
                            { required: true, message: 'Please input your email!' },
                            { type: 'email', message: 'Please enter a valid email!' }
                        ]}
                    >
                        <Input
                            prefix={<MailOutlined />}
                            placeholder="Email"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[
                            { required: true, message: 'Please input your password!' },
                            { min: 6, message: 'Password must be at least 6 characters!' }
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Password"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block>
                            Sign In
                        </Button>
                    </Form.Item>
                </Form>

                <Divider>
                    <Text type="secondary">Don't have an account?</Text>
                </Divider>

                <div style={{ textAlign: 'center' }}>
                    <Link to="/register">
                        <Button type="link" icon={<UserOutlined />}>
                            Create Account
                        </Button>
                    </Link>
                </div>
            </Card>
        </div>
    );
};

export default Login; 