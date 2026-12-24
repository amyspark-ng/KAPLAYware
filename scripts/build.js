import { spawn } from "child_process";

const [ONLY_BASE = "false", ID = "null", SPEED = 1] = process.argv.slice(2);

spawn("vite build", [], {
	shell: true,
	stdio: "inherit",
	env: {
		...process.env,
		ONLY_BUILD: ONLY_BASE,
	},
});
