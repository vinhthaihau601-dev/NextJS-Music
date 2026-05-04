import { S3Client } from "@aws-sdk/client-s3";
import "dotenv/config";

const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;
const AWS_REGION = process.env.AWS_REGION;

// 1. Cấu hình kết nối tới AWS giả (LocalStack)
export const s3Client = new S3Client({
    region: AWS_REGION,
    endpoint: "http://localhost:4566", // 👈 Trỏ về LocalStack
    credentials: {
        accessKeyId: AWS_ACCESS_KEY_ID, // Điền gì cũng được vì là hàng giả
        secretAccessKey: AWS_SECRET_ACCESS_KEY,
    },
    forcePathStyle: true, // Bắt buộc khi dùng LocalStack
});