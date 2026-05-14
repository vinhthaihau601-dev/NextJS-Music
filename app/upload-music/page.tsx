'use client';

import {
    InboxOutlined,
    AudioOutlined,
    PictureOutlined,
} from "@ant-design/icons";

import {
    theme as antdTheme,
    Button,
    ConfigProvider,
    Form,
    Input,
    Tag,
    Upload,
    Card,
    Divider,
} from "antd";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { handleUploadAction } from "./actions";
import Image from "next/image";
import useApp from "antd/es/app/useApp";

import { playList } from "@/zuntand/app/types";

import type {
    UploadFile,
    UploadChangeParam,
} from "antd/es/upload/interface";

const { Dragger } = Upload;

export default function UploadMusic() {
    const { message } = useApp();
    const { theme } = useTheme();

    const [form] = Form.useForm();

    const coverUrl = Form.useWatch("coverImageUrl", form);
    const audioFile = Form.useWatch("audioUrl", form);

    const [loading, setLoading] = useState(false);
    const [audioPreview, setAudioPreview] = useState<string | null>(null);

    const normFile = (e: UploadChangeParam<UploadFile>) => {
        const file = e?.fileList?.[0]?.originFileObj;

        if (file instanceof File) {
            if (audioPreview) {
                URL.revokeObjectURL(audioPreview);
            }

            const url = URL.createObjectURL(file);
            setAudioPreview(url);

            return file;
        }

        setAudioPreview(null);

        return null;
    };

    useEffect(() => {
        return () => {
            if (audioPreview) {
                URL.revokeObjectURL(audioPreview);
            }
        };
    }, [audioPreview]);

    const customizeRequiredMark = (
        label: React.ReactNode,
        { required }: { required: boolean },
    ) => (
        <div className="flex items-center gap-2">
            {required ? (
                <Tag color="error" className="rounded-full px-3">
                    Required
                </Tag>
            ) : (
                <Tag color="warning" className="rounded-full px-3">
                    Optional
                </Tag>
            )}

            <span className="font-medium text-gray-800 dark:text-gray-200">
                {label}
            </span>
        </div>
    );

    const handleUpload = async (values: playList) => {
        setLoading(true);

        const formData = new FormData();

        formData.append("title", values.title);
        formData.append("artist", values.artist);

        if (values.coverImageUrl) {
            formData.append("coverImageUrl", values.coverImageUrl);
        }

        if (values.audioUrl) {
            formData.append("audioUrl", values.audioUrl);
        }

        try {
            const result = await handleUploadAction(formData);

            if (result?.error) {
                message.error(result.error);
            } else {
                message.success("Upload thành công!");
                form.resetFields();
                setAudioPreview(null);
            }
        } catch (error) {
            console.error(error);
            message.error("Có lỗi xảy ra!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ConfigProvider
            theme={{
                algorithm:
                    theme === "dark"
                        ? antdTheme.darkAlgorithm
                        : antdTheme.defaultAlgorithm,

                token: {
                    colorPrimary: "#ef4444",
                    borderRadius: 14,
                    fontFamily: "Inter, sans-serif",
                },
            }}
        >
            <div
                className="
                    min-h-screen
                    w-full
                    flex
                    items-center
                    justify-center
                    px-4
                    py-10

                    bg-linear-to-br
                    from-red-50
                    via-pink-100
                    to-white

                    dark:from-[#0f172a]
                    dark:via-[#111827]
                    dark:to-[#1e293b]
                "
            >
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="w-full max-w-2xl"
                >
                    <Card
                        className="
                            overflow-hidden
                            rounded-3xl
                            border

                            bg-white
                            border-gray-200
                            shadow-2xl

                            dark:bg-white/5
                            dark:border-white/10
                            dark:backdrop-blur-xl
                            dark:shadow-[0_20px_80px_rgba(0,0,0,0.45)]
                        "
                        styles={{
                            body: {
                                padding: 0,
                            },
                        }}
                    >
                        {/* Header */}
                        <div
                            className="
                                relative
                                p-8
                                border-b

                                bg-linear-to-r
                                from-red-50
                                via-pink-100
                                to-pink-100

                                border-gray-200

                                dark:from-red-500/20
                                dark:via-pink-500/10
                                dark:to-transparent
                                dark:border-white/10
                            "
                        >
                            <div className="relative z-10">
                                <p
                                    className="
                                        uppercase
                                        tracking-[0.3em]
                                        text-xs
                                        mb-3
                                        font-semibold

                                        text-red-500
                                        dark:text-red-400
                                    "
                                >
                                    Music Dashboard
                                </p>

                                <h1
                                    className="
                                        text-4xl
                                        font-black
                                        mb-2

                                        text-gray-900
                                        dark:text-white
                                    "
                                >
                                    Upload New Track
                                </h1>

                                <p
                                    className="
                                        text-sm

                                        text-gray-500
                                        dark:text-gray-400
                                    "
                                >
                                    Add your latest music to the library with
                                    cover art and audio preview.
                                </p>
                            </div>
                        </div>

                        {/* Form */}
                        <div className="p-8">
                            <Form
                                form={form}
                                layout="vertical"
                                requiredMark={customizeRequiredMark}
                                onFinish={handleUpload}
                            >
                                <div className="grid md:grid-cols-2 gap-5">
                                    {/* Title */}
                                    <Form.Item
                                        label="Track Title"
                                        name="title"
                                        rules={[
                                            {
                                                required: true,
                                                message:
                                                    "Vui lòng nhập tên bài hát",
                                            },
                                        ]}
                                    >
                                        <Input
                                            size="large"
                                            placeholder="E.g. Peanut Butter & Tears"
                                            className="
                                                rounded-xl

                                                bg-white
                                                border-gray-300

                                                dark:bg-transparent
                                                dark:border-white/10
                                            "
                                        />
                                    </Form.Item>

                                    {/* Artist */}
                                    <Form.Item
                                        label="Artist"
                                        name="artist"
                                        rules={[
                                            {
                                                required: true,
                                                message:
                                                    "Vui lòng nhập tên nghệ sĩ",
                                            },
                                        ]}
                                    >
                                        <Input
                                            size="large"
                                            placeholder="E.g. DPR IAN"
                                            className="
                                                rounded-xl

                                                bg-white
                                                border-gray-300

                                                dark:bg-transparent
                                                dark:border-white/10
                                            "
                                        />
                                    </Form.Item>
                                </div>

                                {/* Cover URL */}
                                <Form.Item
                                    label="Album Cover URL"
                                    name="coverImageUrl"
                                >
                                    <Input
                                        size="large"
                                        prefix={<PictureOutlined />}
                                        placeholder="Paste image URL..."
                                        className="
                                            rounded-xl

                                            bg-white
                                            border-gray-300

                                            dark:bg-transparent
                                            dark:border-white/10
                                        "
                                    />
                                </Form.Item>

                                {/* Cover Preview */}
                                {coverUrl && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="mb-6 flex justify-center"
                                    >
                                        <div className="relative group">
                                            <Image
                                                width={260}
                                                height={260}
                                                src={coverUrl}
                                                alt="Cover Preview"
                                                className="
                                                    w-52
                                                    h-52
                                                    rounded-2xl
                                                    object-cover
                                                    shadow-2xl
                                                    border
                                                    border-gray-200

                                                    dark:border-white/10
                                                "
                                            />

                                            <div
                                                className="
                                                    absolute
                                                    inset-0
                                                    rounded-2xl
                                                    ring-1
                                                    ring-black/5

                                                    dark:ring-white/10
                                                "
                                            />
                                        </div>
                                    </motion.div>
                                )}

                                <Divider
                                    className="
                                        border-gray-200
                                        text-gray-500

                                        dark:border-white/10
                                        dark:text-gray-400
                                    "
                                >
                                    AUDIO
                                </Divider>

                                {/* Audio Upload */}
                                <Form.Item
                                    label="Audio Track"
                                    name="audioUrl"
                                    getValueFromEvent={normFile}
                                    valuePropName="file"
                                    rules={[
                                        {
                                            required: true,
                                            message:
                                                "Vui lòng chọn file nhạc!",
                                        },
                                    ]}
                                >
                                    <Dragger
                                        beforeUpload={() => false}
                                        maxCount={1}
                                        accept="audio/*"
                                        showUploadList={false}
                                        className="
                                            rounded-2xl

                                            bg-gray-50
                                            border-gray-200

                                            hover:border-red-400

                                            dark:bg-white/5
                                            dark:border-white/10
                                            dark:hover:border-red-500/50
                                        "
                                    >
                                        <div className="py-8">
                                            <div className="mb-4 flex justify-center">
                                                <div
                                                    className="
                                                        w-16
                                                        h-16
                                                        rounded-2xl

                                                        bg-red-500/10

                                                        flex
                                                        items-center
                                                        justify-center

                                                        text-red-400
                                                        text-3xl
                                                    "
                                                >
                                                    <InboxOutlined />
                                                </div>
                                            </div>

                                            <p
                                                className="
                                                    text-lg
                                                    font-semibold

                                                    text-gray-900
                                                    dark:text-white
                                                "
                                            >
                                                Click or drag audio file here
                                            </p>

                                            <p
                                                className="
                                                    text-sm
                                                    mt-2

                                                    text-gray-500
                                                    dark:text-gray-400
                                                "
                                            >
                                                MP3, WAV, FLAC supported
                                            </p>

                                            {audioFile && (
                                                <div
                                                    className="
                                                        mt-5
                                                        inline-flex
                                                        items-center
                                                        gap-2
                                                        px-4
                                                        py-2
                                                        rounded-full

                                                        bg-red-500/10
                                                        border
                                                        border-red-500/20
                                                    "
                                                >
                                                    <AudioOutlined className="text-red-400" />

                                                    <span className="text-red-500 dark:text-red-300 text-sm">
                                                        {audioFile.name}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    </Dragger>
                                </Form.Item>

                                {/* Audio Preview */}
                                {audioPreview && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="
                                            mb-6
                                            rounded-2xl
                                            border
                                            p-4

                                            border-gray-200
                                            bg-gray-50

                                            dark:border-white/10
                                            dark:bg-white/5
                                        "
                                    >
                                        <div className="flex items-center gap-3 mb-3">
                                            <div
                                                className="
                                                    w-10
                                                    h-10
                                                    rounded-xl

                                                    bg-red-500/10

                                                    flex
                                                    items-center
                                                    justify-center

                                                    text-red-400
                                                "
                                            >
                                                <AudioOutlined />
                                            </div>

                                            <div>
                                                <p className="font-medium text-gray-900 dark:text-white">
                                                    Audio Preview
                                                </p>

                                                <p className="text-gray-500 dark:text-gray-400 text-xs">
                                                    Listen before uploading
                                                </p>
                                            </div>
                                        </div>

                                        <audio
                                            src={audioPreview}
                                            controls
                                            className="w-full"
                                        >
                                            <track kind="captions" />
                                        </audio>
                                    </motion.div>
                                )}

                                {/* Submit */}
                                <Form.Item className="mb-0 mt-8">
                                    <Button
                                        type="primary"
                                        htmlType="submit"
                                        block
                                        size="large"
                                        loading={loading}
                                        className="
                                            h-14
                                            rounded-2xl
                                            border-none
                                            text-base
                                            font-bold

                                            bg-linear-to-r
                                            from-red-500
                                            to-pink-500

                                            hover:from-red-600
                                            hover:to-pink-600

                                            shadow-lg
                                            shadow-red-500/20
                                        "
                                    >
                                        {loading
                                            ? "UPLOADING..."
                                            : "UPLOAD TO LIBRARY"}
                                    </Button>
                                </Form.Item>
                            </Form>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </ConfigProvider>
    );
}