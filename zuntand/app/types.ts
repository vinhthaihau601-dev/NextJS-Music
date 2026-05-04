export type playList = {
	id: string;
	title: string;
	artist: string;
	coverImageUrl: string;
	audioUrl: string;
};

export type AppState = {
	theme: "light" | "dark";
	selectedSong: playList | null;
	songs: playList[];
	playing: boolean;
};
