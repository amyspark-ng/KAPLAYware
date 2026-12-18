import { scrollIndex } from "../../../microgames/src/utils.ts";
import k from "../../kaplay.ts";

k.scene("menu", (initialIdx = 0) => {
	let idx = initialIdx;
	k.setBackground(k.mulfok.PINK);
	function addButton(btnIdx: number, text: string, action: () => void) {
		const bg = k.add([
			k.rect(400, 100, { radius: 5 }),
			k.outline(4, k.mulfok.VOID_VIOLET),
			k.anchor("right"),
			k.pos(k.width() - 10, 100 + 100 * btnIdx),
			k.opacity(),
		]);

		const textName = bg.add([
			k.text(text, { align: "right" }),
			k.scale(2),
			k.anchor("right"),
			k.opacity(),
		]);

		bg.onUpdate(() => {
			if (idx == btnIdx) {
				bg.opacity = 1;
			}
			else bg.opacity = 0.5;
			textName.opacity = bg.opacity;
		});
	}

	const buttonNames = ["PLAY", "OPTIONS"];
	const buttonActions = [() => k.go("game"), () => k.go("options")];
	for (let i = 0; i < 2; i++) {
		addButton(i, buttonNames[i], buttonActions[i]);
	}

	k.onButtonPress("down", () => {
		idx = scrollIndex(idx, 1, buttonNames.length);
	});

	k.onButtonPress("up", () => {
		idx = scrollIndex(idx, 1, buttonNames.length);
	});

	k.onButtonPress("accept", () => {
		buttonActions[idx]();
	});
});
