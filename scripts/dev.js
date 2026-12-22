import { spawn } from "child_process";

const [INITIAL_SCENE = "null", ID = "null", SPEED = 1] = process.argv.slice(2);

spawn("vite", [], {
	shell: true,
	stdio: "inherit",
	env: {
		...process.env,
		INITIAL_SCENE,
	},
});
