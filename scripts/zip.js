import { spawnSync } from "child_process";

const [ONLY_BASE = "false", ID = "null", SPEED = 1] = process.argv.slice(2);

spawnSync("scripts\\zip.bat", [], {
	stdio: "inherit",
	shell: true,
	env: {
		...process.env,
		ONLY_BASE: ONLY_BASE,
	},
});
