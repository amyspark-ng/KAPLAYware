import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
	const env = loadEnv(mode, process.cwd(), "");

	return {
		base: "./",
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
			"import.meta.env.ONLY_BASE": env.ONLY_BASE ?? false,
		},
	};
});
