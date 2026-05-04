// store/useAppStore.ts
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AppState, playList } from './types';

// Định nghĩa Interface cho cả State và Actions trong cùng một chỗ
interface AppStore extends AppState {
	setTheme: (theme: "light" | "dark") => void;
	setSelectedSong: (songs: playList) => void;
	setSongs: (songs: playList[]) => void;
	setPlaying: (playing: boolean) => void;
}

const useAppStore = create<AppStore>()(
	persist(
		(set, get) => ({
			// --- State mặc định ---
			theme: "light",
			selectedSong: null,
			songs: [],
			playing: false,

			// --- Logic xử lý (Thay thế Thunk) ---
			setTheme: async (theme) => {
				const originalTheme = get().theme;
				try {
					set({ theme });
					// Giả sử gọi API lưu tùy chọn người dùng
					// await updateThemeOnServer(theme);
				} catch (error) {
					console.error("Failed to set theme:", error);
					set({ theme: originalTheme }); // Rollback nếu lỗi
				}
			},

			setSelectedSong: async (selectedSong) => {
				const originalSelectedSong = get().selectedSong;
				try {
					set({ selectedSong });
					// Logic phức tạp khác...
				} catch (error) {
					console.error("Failed to set selected song:", error);
					set({ selectedSong: originalSelectedSong });
				}
			},

			setSongs: async (songs) => {
				const originalSongs = get().songs;
				try {
					set({ songs });
				} catch (error) {
					console.error("Failed to set songs:", error);
					set({ songs: originalSongs });
				}
			},

			setPlaying: async (playing) => {
				const originalPlaying = get().playing;
				try {
					set({ playing });
				} catch (error) {
					console.error("Failed to set playing:", error);
					set({ playing: originalPlaying });
				}
			}
		}),
		{
			name: 'music-app-storage', // Tên key dưới LocalStorage
			storage: createJSONStorage(() => localStorage), // Mặc định là localStorage
			// Bạn có thể chọn lọc chỉ lưu 'theme', không lưu 'songs' để tránh đầy bộ nhớ:
			partialize: (state) => ({
				theme: state.theme,
				selectedSong: state.selectedSong,
				playing: state.playing
			}),
		}
	)
);
export default useAppStore;