'use client';

import {
    GoogleOutlined,
    LockOutlined,
    MailOutlined,
} from '@ant-design/icons';

import {
    App,
    Button,
    Card,
    Divider,
    Form,
    Input,
} from 'antd';

import {
    login,
    signInWithGoogle,
    signUp,
} from './actions';

export default function LoginPage() {
    const { message } = App.useApp();

    const [form] = Form.useForm();

    const handleSignUp = async () => {
        try {
            const values =
                await form.validateFields();

            const fd = new FormData();

            fd.append(
                'email',
                values.email
            );

            fd.append(
                'password',
                values.password
            );

            const res = await signUp(fd);

            if (res?.error) {
                message.error(res.error);

                return;
            }

            message.success(
                'Please check your email and click the verification link to complete registration!'
            );
        } catch {
            message.warning(
                'Please enter both email and password!'
            );
        }
    };

    const handleLogin = async (
        values: {
            email: string;
            password: string;
        }
    ) => {
        try {
            const fd = new FormData();

            fd.append(
                'email',
                values.email
            );

            fd.append(
                'password',
                values.password
            );

            const res = await login(fd);

            if (res?.error) {
                message.error(res.error);

                return;
            }

            message.success(
                'Login successful!'
            );
        } catch {
            message.error(
                'Something went wrong during login!'
            );
        }
    };

    return (
        <div
            className="
                relative
                flex
                min-h-screen
                items-center
                justify-center
                overflow-hidden

                bg-linear-to-br
                from-red-50
                via-pink-100
                to-white

                px-4

                transition-colors
                duration-300

                dark:from-[#0f172a]
                dark:via-[#111827]
                dark:to-[#1e293b]
            "
        >
            {/* Background Blur */}
            <div
                className="
                    absolute
                    inset-0
                    opacity-30
                "
            >
                <div
                    className="
                        absolute
                        -left-25
                        -top-25

                        h-75
                        w-75

                        rounded-full

                        bg-red-500/20
                        blur-3xl
                    "
                />

                <div
                    className="
                        absolute
                        -bottom-25
                        -right-25

                        h-75
                        w-75

                        rounded-full

                        bg-blue-500/20
                        blur-3xl
                    "
                />
            </div>

            {/* Login Card */}
            <Card
                bordered={false}
                className="
                    relative
                    z-10

                    w-full
                    max-w-md

                    overflow-hidden

                    rounded-3xl

                    border
                    border-white/10

                    bg-white/80
                    dark:bg-[#111827]/80

                    shadow-[0_20px_80px_rgba(0,0,0,0.25)]

                    backdrop-blur-xl
                "
                styles={{
                    body: {
                        padding: 32,
                    },
                }}
            >
                {/* Header */}
                <div className="mb-8 text-center">
                    <h1
                        className="
                            mb-2
                            text-3xl
                            font-black

                            text-gray-900
                            dark:text-white
                        "
                    >
                        Music App
                    </h1>

                    <p
                        className="
                            text-gray-500
                            dark:text-gray-400
                        "
                    >
                        Sign in to continue listening to music
                    </p>
                </div>

                {/* Google Login */}
                <Button
                    block
                    size="large"
                    icon={
                        <GoogleOutlined />
                    }
                    onClick={() =>
                        signInWithGoogle()
                    }
                    className="
                        mb-6
                        h-12
                        rounded-xl

                        border-gray-200

                        font-medium

                        transition-all
                        duration-300

                        hover:scale-[1.02]
                        hover:border-red-400
                        hover:text-red-500

                        dark:border-gray-700
                        dark:bg-[#1f2937]
                        dark:text-white
                    "
                >
                    Continue with Google
                </Button>

                <Divider
                    className="
                        text-gray-400
                        dark:text-gray-500
                    "
                >
                    Or continue with Email
                </Divider>

                {/* Form */}
                <Form
                    form={form}
                    layout="vertical"
                    onFinish={
                        handleLogin
                    }
                    requiredMark={false}
                    className="mt-6"
                >
                    {/* Email */}
                    <Form.Item
                        name="email"
                        label={
                            <span
                                className="
                                    font-medium
                                    text-gray-700
                                    dark:text-gray-300
                                "
                            >
                                Email
                            </span>
                        }
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter your email!',
                            },
                            {
                                type: 'email',
                                message:
                                    'Invalid email format!',
                            },
                        ]}
                    >
                        <Input
                            size="large"
                            prefix={
                                <MailOutlined />
                            }
                            placeholder="Enter your email"
                            className="
                                h-12
                                rounded-xl
                            "
                        />
                    </Form.Item>

                    {/* Password */}
                    <Form.Item
                        name="password"
                        label={
                            <span
                                className="
                                    font-medium
                                    text-gray-700
                                    dark:text-gray-300
                                "
                            >
                                Password
                            </span>
                        }
                        rules={[
                            {
                                required: true,
                                message:
                                    'Please enter your password!',
                            },
                            {
                                min: 6,
                                message:
                                    'Password must be at least 6 characters!',
                            },
                        ]}
                    >
                        <Input.Password
                            size="large"
                            prefix={
                                <LockOutlined />
                            }
                            placeholder="Enter your password"
                            className="
                                h-12
                                rounded-xl
                            "
                        />
                    </Form.Item>

                    {/* Login Button */}
                    <Button
                        block
                        size="large"
                        type="primary"
                        htmlType="submit"
                        className="
                            mt-2
                            h-12
                            rounded-xl

                            border-none

                            bg-red-500

                            font-semibold

                            shadow-lg
                            shadow-red-500/30

                            transition-all
                            duration-300

                            hover:scale-[1.02]
                            hover:bg-red-600!
                        "
                    >
                        Sign In
                    </Button>

                    {/* Signup */}
                    <div
                        className="
                            mt-6
                            text-center
                        "
                    >
                        <span
                            className="
                                text-gray-500
                                dark:text-gray-400
                            "
                        >
                            Don&apos;t have an account?
                        </span>

                        <Button
                            type="link"
                            onClick={
                                handleSignUp
                            }
                            className="
                                ml-1
                                p-0

                                font-semibold
                            "
                        >
                            Sign up with Magic Link
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
}