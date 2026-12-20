import { scrollIndex } from "../../../microgames/src/utils.ts";
import k from "../../kaplay.ts";
import { iconsTransition } from "../title/iconsTransition.ts";

k.scene("menu", (initialIdx = 0) => {
	let idx = initialIdx;
	let lastIndexBeforeUnhover = undefined as any as number;
	k.setBackground(k.mulfok.PINK);
	function addButton(btnIdx: number, text: string) {
		const bg = k.add([
			k.rect(400, 100, { radius: 5 }),
			k.outline(4, k.mulfok.VOID_VIOLET),
			k.anchor("right"),
			k.pos(k.width() - 10, 100 + 100 * btnIdx),
			k.opacity(),
			k.area(),
			"button",
			{
				idx: btnIdx,
			},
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

		return bg;
	}

	const buttonNames = ["PLAY", "MAGAZINE", "GACHA", "OPTIONS"];
	const buttonActions = [() => k.go("game"), () => k.go("magazine"), () => k.go("gacha"), () => k.go("options")];
	for (let i = 0; i < 4; i++) {
		addButton(i, buttonNames[i]);
	}

	const getHoveredButton = () => k.get("button").find((button) => button.isHovering());
	k.onUpdate(() => {
		if (k.getLastInputDeviceType() == "mouse") {
			k.getGameCursor().hide = false;
			idx = undefined;
			const hoveredButton = getHoveredButton();
			if (hoveredButton != undefined) {
				idx = hoveredButton.idx;
				lastIndexBeforeUnhover = idx;
			}
			else idx = undefined;
		}
		else if (k.getLastInputDeviceType() == "keyboard" || k.getLastInputDeviceType() == "gamepad") {
			if (idx == undefined) idx = lastIndexBeforeUnhover;
			k.getGameCursor().hide = true;
		}
	});

	k.onButtonPress("down", () => {
		if (typeof idx != "number") return;
		idx = scrollIndex(idx, 1, buttonNames.length);
	});

	k.onButtonPress("up", () => {
		if (typeof idx != "number") return;
		idx = scrollIndex(idx, -1, buttonNames.length);
	});

	k.onButtonPress("accept", () => {
		if (idx != undefined) {
			buttonActions[idx]();
		}
	});

	let transition = false;
	k.onButtonPress("return", () => {
		iconsTransition(() => {
			if (transition) return;
			transition = true;
			k.go("title");
		});
	});
});
