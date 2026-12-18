import { MicroAct } from "../../../microgames/src/core/functions/MicroAct.ts";
import { createSFXChannel } from "../../channel.ts";
import k from "../../kaplay.ts";

export function createPauseScreen(microAct: MicroAct) {
	let active = false;
	let idx = -1;
	let resume = () => {};
	let exit = () => {};

	const pause = k.add([
		k.z(10), // TODO: again work the layers
	]);
	const draw = pause.onDraw(() => {
		k.drawRect({
			color: k.mulfok.VOID_VIOLET,
			opacity: 0.75,
			width: k.width(),
			height: k.height(),
		});

		// buttons
		// background thing
		k.drawRect({
			width: 200,
			height: 100,
			anchor: "center",
			pos: k.center().add(150 * idx, 100),
			fill: false,
			outline: { width: 6, color: k.mulfok.WHITE },
		});

		// resume
		k.drawRect({
			width: 200,
			height: 100,
			anchor: "center",
			pos: k.center().add(-150, 100),
			color: k.mulfok.BLUE,
			outline: { width: 4, color: k.mulfok.VOID_VIOLET },
			radius: 4,
		});

		k.drawText({
			text: "RESUME",
			anchor: "center",
			pos: k.center().add(-150, 100),
		});

		// exit
		k.drawRect({
			width: 200,
			height: 100,
			anchor: "center",
			pos: k.center().add(150, 100),
			color: k.mulfok.RED,
			outline: { width: 4, color: k.mulfok.VOID_VIOLET },
			radius: 4,
		});

		k.drawText({
			text: "EXIT",
			anchor: "center",
			pos: k.center().add(150, 100),
		});

		// paused text
		k.drawText({
			text: "PAUSED",
			pos: k.center(),
			anchor: "center",
			scale: k.vec2(2),
		});
	});

	pause.onButtonPress("left", () => {
		idx = -1;
	});

	pause.onButtonPress("right", () => {
		idx = 1;
	});

	pause.onButtonPress("accept", () => {
		if (idx == -1) {
			active = false;
			resume();
		}
		else exit();
	});

	pause.onUpdate(() => {
		draw.paused = !active;
	});

	return {
		set active(v) {
			active = v;
		},
		get active() {
			return active;
		},
		set resume(v) {
			resume = v;
		},
		get resume() {
			return resume;
		},
		set exit(v) {
			exit = v;
		},
		get exit() {
			return exit;
		},
	};
}
