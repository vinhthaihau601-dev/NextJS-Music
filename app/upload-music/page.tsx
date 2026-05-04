'use client';

import { InboxOutlined } from "@ant-design/icons";
import { theme as antdTheme, Button, ConfigProvider, Form, Input, Tag, Upload } from "antd";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { handleUploadAction } from "./actions";
import Image from "next/image";
import useApp from "antd/es/app/useApp";
import { playList } from "@/zuntand/app/types";
import type { UploadFile, UploadChangeParam } from "antd/es/upload/interface";

export default function UploadMusic() {
    const { message } = useApp();
    const { theme } = useTheme(); // Lấy theme hiện tại từ Next Themes
    const [form] = Form.useForm();
    const coverUrl = Form.useWatch("coverImageUrl", form);
    const audioFile = Form.useWatch("audioUrl", form);
    const [loading, setLoading] = useState(false);
    const [audioPreview, setAudioPreview] = useState<string | null>(null);

    // 1. Hàm normFile vừa lấy file vừa xử lý preview
    // Thay thế any bằng type chuẩn của Ant Design
    const normFile = (e: UploadChangeParam<UploadFile> | UploadFile) => {
        if (Array.isArray(e)) return e;

        // e có thể là event change chứa fileList, hoặc trực tiếp là object file
        const fileList = (e as UploadChangeParam)?.fileList;
        const file = fileList?.[0]?.originFileObj || (e as UploadFile);

        if (file instanceof File) {
            // Giải phóng URL cũ trước đó nếu có để tránh rò rỉ bộ nhớ
            if (audioPreview) {
                URL.revokeObjectURL(audioPreview);
            }
            // Tạo URL mới và lưu thẳng vào state
            const url = URL.createObjectURL(file);
            setAudioPreview(url);
            return file;
        }

        if (!file) {
            // Nếu người dùng xóa file
            if (audioPreview) URL.revokeObjectURL(audioPreview);
            setAudioPreview(null);
        }

        return file;
    };

    // 2. Cleanup URL khi Component bị unmount (rời khỏi trang)
    useEffect(() => {
        return () => {
            if (audioPreview) URL.revokeObjectURL(audioPreview);
        };
    }, [audioPreview]);

    const customizeRequiredMark = (
        label: React.ReactNode,
        { required }: { required: boolean },
    ) => (
        <>
            {required ? (
                <Tag color="error">Required</Tag>
            ) : (
                <Tag color="warning">Optional</Tag>
            )}
            {label}
        </>
    );

    const handleUpload = async (values: playList) => {
        setLoading(true);
        const formData = new FormData();
        formData.append("title", values.title);
        formData.append("artist", values.artist);
        formData.append("coverImageUrl", values.coverImageUrl);
        if (values.audioUrl) formData.append("audioUrl", values.audioUrl);

        try {
            const result = await handleUploadAction(formData);
            if (result?.error) {
                message.error(result.error);
            } else {
                message.success("Upload thành công!");
            }
        } catch (err) {
            console.error("Upload error:", err);
            message.error("Có lỗi xảy ra!");
        } finally {
            setLoading(false); // Kết thúc load
        }
    };

    return (
        <ConfigProvider
            theme={{
                // 1. Tự động chuyển màu Antd dựa trên theme
                algorithm: theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
                token: {
                    colorPrimary: '#ef4444', // red-500
                },
            }}
        >
            <div className="p-10 w-full flex flex-1 justify-center items-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-lg bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl"
                >
                    <h2 className="text-3xl font-bold mb-6 font-serif dark:text-white border-b border-gray-200 dark:border-gray-700 pb-4 text-center">
                        UPLOAD NEW TRACK
                    </h2>

                    <Form
                        form={form}
                        layout="vertical"
                        requiredMark={customizeRequiredMark}
                        onFinish={handleUpload}
                    >
                        {/* Title */}
                        <Form.Item
                            label="Title"
                            name="title"
                            rules={[{ required: true, message: "Vui lòng nhập tên bài hát" }]}
                        >
                            <Input placeholder="E.g. Peanut Butter & Tears" />
                        </Form.Item>

                        {/* Artist */}
                        <Form.Item
                            label="Artist"
                            name="artist"
                            rules={[{ required: true, message: "Vui lòng nhập tên nghệ sĩ" }]}
                        >
                            <Input placeholder="E.g. DPR IAN" />
                        </Form.Item>

                        {/* Album Cover */}
                        <Form.Item label="Album Cover URL" name="coverImageUrl">
                            <Input placeholder="Dán link ảnh tại đây..." />
                        </Form.Item>

                        {/* Hiển thị Preview Ảnh bìa nếu có URL */}
                        {coverUrl && (
                            <div className="mb-4 flex justify-center">
                                <Image
                                    width={200}
                                    height={200}
                                    src={coverUrl}
                                    alt="Cover Preview"
                                    className="w-32 h-32 object-cover rounded-lg shadow-md border"
                                />
                            </div>
                        )}

                        {/* Music Upload */}
                        <Form.Item
                            label="Audio Track"
                            name="audioUrl"
                            getValueFromEvent={normFile}
                            valuePropName="file" // Quan trọng: Đổi sang "file" thay vì "fileList"
                            rules={[{ required: true, message: "Vui lòng chọn file nhạc!" }]}
                        >
                            <Upload.Dragger
                                name="audioUrl"
                                beforeUpload={() => false} // Chặn upload tự động để dùng Axios
                                maxCount={1}
                                accept="audio/*"
                                showUploadList={false} // Ẩn danh sách mặc định vì mình sẽ làm preview riêng
                            >
                                <p className="ant-upload-drag-icon">
                                    <InboxOutlined />
                                </p>
                                <p className="ant-upload-text">
                                    Click hoặc kéo file nhạc vào đây
                                </p>
                                {audioFile && (
                                    <p className="text-blue-500 font-medium">
                                        Đã chọn: {audioFile.name}
                                    </p>
                                )}
                            </Upload.Dragger>
                        </Form.Item>

                        {/* Hiển thị trình phát nhạc nghe thử */}
                        {audioPreview && (
                            <div className="mb-6 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
                                <p className="text-xs mb-2 dark:text-gray-300">Preview Audio:</p>
                                <audio src={audioPreview} controls className="w-full h-8">
                                    <track kind="captions" />
                                </audio>
                            </div>
                        )}

                        <Form.Item className="mb-0">
                            <Button
                                type="primary"
                                htmlType="submit"
                                block
                                size="large"
                                className="bg-red-500 hover:bg-red-600 border-none h-12 text-lg font-bold"
                                loading={loading}
                            >
                                {loading ? "UPLOADING..." : "UPLOAD TO LIBRARY"}
                            </Button>
                        </Form.Item>
                    </Form>
                </motion.div>
            </div>
        </ConfigProvider>
    );
}
