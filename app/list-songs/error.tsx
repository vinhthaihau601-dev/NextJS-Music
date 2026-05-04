'use client'; // File error bắt buộc là Client Component

export default function Error({ error, reset }: { error: Error, reset: () => void }) {
    return (
        <div className="p-4 border border-red-500 bg-red-50 rounded text-center">
            <h2 className="text-red-700 font-bold">Lỗi: {error.message}</h2>
            <button
                onClick={() => reset()} // Thử tải lại trang
                className="mt-2 px-4 py-2 bg-red-600 text-white rounded"
            >
                Thử lại
            </button>
        </div>
    );
}