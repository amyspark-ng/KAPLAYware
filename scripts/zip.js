import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const batPath = path.resolve(__dirname, "zip.bat");

const bat = spawn("cmd.exe", ["/c", batPath], {
	shell: true,
	stdio: "inherit", // Pipes output directly to your current terminal
	env: {
		...process.env,
		MODULE: "GAME",
	},
});
