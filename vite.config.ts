import { defineConfig } from "vite";

export default defineConfig({
	// index.html out file will start with a relative path for script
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
		"import.meta.env.MODULE": JSON.stringify(process.env.MODULE),
	},
});
