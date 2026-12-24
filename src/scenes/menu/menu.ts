import { createMenu } from "../../functions/createMenu.ts";
import k from "../../kaplay.ts";
import { iconsTransition } from "../../functions/iconsTransition.ts";

k.scene("menu", (initialIdx = 0) => {
	k.setBackground(k.mulfok.PINK);

	const console = k.add([
		k.sprite("console"),
		k.pos(0, 100),
	]);

	function addButton(btnIdx: number, text: string, action: () => {}) {
		const bg = k.add([
			k.rect(400, 100, { radius: 5 }),
			k.outline(4, k.mulfok.VOID_VIOLET),
			k.anchor("right"),
			k.pos(k.width() - 10, 100 + 125 * btnIdx),
			k.opacity(0.5),
			k.area(),
			"button",
			{
				idx: btnIdx,
				accept: action,
				deselect: () => {
					bg.opacity = 0.5;
					textName.opacity = 0.5;
				},
				select: () => {
					bg.opacity = 1;
					textName.opacity = 1;
				},
			},
		]);

		const textName = bg.add([
			k.text(text, { align: "right" }),
			k.scale(2),
			k.anchor("right"),
			k.opacity(0.5),
		]);

		return bg;
	}

	const menu = createMenu(initialIdx, "y");
	const buttonNames = ["PLAY", "MAGAZINE", "GACHA", "OPTIONS"];
	const buttonActions = [() => k.go("game"), () => k.go("magazine"), () => k.go("gacha"), () => k.go("options")];
	for (let i = 0; i < 4; i++) {
		const button = addButton(i, buttonNames[i], buttonActions[i] as () => {});
		menu.pushButton(button);
	}

	let transition = false;
	k.onButtonPress("return", () => {
		if (transition) return;
		transition = true;

		iconsTransition(() => {
			k.go("title");
		});
	});

	k.add([
		k.text(import.meta.env.VERSION, { letterSpacing: -5, size: 20 }),
		k.anchor("right"),
		k.pos(k.width(), k.height() - 10),
		k.opacity(0.5),
	]);
});
