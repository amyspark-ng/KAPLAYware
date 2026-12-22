import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
	// Pass '' as the third argument to load all env variables regardless of prefix
	const env = loadEnv(mode, process.cwd(), "");

	return {
		// index.html out file will start with a relative path for scriptbase: "./",
		server: {
			port: 4000,
		},
		build: {
			// disable this for low bundle sizes
			sourcemap: true,
			outDir: "dist",
		},
		define: {
			"import.meta.env.VERSION": JSON.stringify(env.VERSION),
			"import.meta.env.NEWGROUNDS_APP_ID": JSON.stringify(env.NEWGROUNDS_APP_ID),
			"import.meta.env.NEWGROUNDS_ENC_KEY": JSON.stringify(env.NEWGROUNDS_ENC_KEY),
			"import.meta.env.NEWGROUNDS_SCORE_BOARD_ID": JSON.stringify(env.NEWGROUNDS_SCORE_BOARD_ID),
			"import.meta.env.INITIAL_SCENE": JSON.stringify(env.INITIAL_SCENE),
		},
	};
});
