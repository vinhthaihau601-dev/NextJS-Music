// src/workers/fetchSongsWorker.js
self.onmessage = async (event) => {
	const { type, url } = event.data;

	if (type === "FETCH_AND_PROCESS") {
		try {
			// 1. Fetch dữ liệu ngay trong Worker
			const response = await fetch(url);
			const data = await response.json();

			// 2. Giả lập xử lý nặng: Sắp xếp danh sách 10.000 bài hát theo tên
			// (Nếu làm ở Main Thread với mảng cực lớn, UI sẽ bị khựng)
			const processedData = data.sort((a, b) => a.title.localeCompare(b.title));

			// 3. Gửi kết quả về Main Thread
			self.postMessage({
				status: "SUCCESS",
				payload: processedData,
			});
		} catch (error) {
			self.postMessage({
				status: "ERROR",
				message: error.message,
			});
		}
	}
};
