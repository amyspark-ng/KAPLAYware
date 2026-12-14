import { spawn } from "child_process";

spawn("vite", [], {
	shell: true,
	stdio: "inherit",
	env: {
		...process.env,
		MODULE: "GAME",
	},
});
