import { createMenu } from "../../createMenu.ts";
import k from "../../kaplay.ts";

export function createPauseMenu(resume = () => {}, exit = () => {}) {
	const menu = createMenu(0, "x");
	menu.doHideBehaviour = false;
	const bg = menu.menuParent.add([
		k.rect(k.width(), k.height()),
		k.color(k.mulfok.VOID_VIOLET),
		k.opacity(0),
	]);

	menu.menuParent.tween(0, 0.5, 0.1, (p) => bg.opacity = p, k.easings.easeOutQuint);
	const paused = menu.menuParent.add([
		k.text("PAUSED"),
		k.pos(k.center()),
		k.anchor("center"),
		k.scale(2),
	]);

	const resumeButton = menu.menuParent.add([
		k.rect(200, 100, { radius: 4 }),
		k.anchor("center"),
		k.pos(k.center().add(-150, 100)),
		k.color(k.mulfok.BLUE),
		k.outline(4, k.mulfok.VOID_VIOLET),
		k.area(),
		{
			idx: 0,
			accept: () => {
				resume();
			},
			deselect() {
				resumeButton.removeAll("outline");
			},
			select() {
				resumeButton.add([
					k.rect(200, 100, { fill: false, radius: 4 }),
					k.anchor("center"),
					k.outline(8, k.mulfok.WHITE),
					"outline",
				]);
			},
		},
	]);
	resumeButton.add([
		k.text("RESUME"),
		k.anchor("center"),
	]);

	menu.pushButton(resumeButton);

	const exitButton = menu.menuParent.add([
		k.rect(200, 100, { radius: 4 }),
		k.anchor("center"),
		k.pos(k.center().add(150, 100)),
		k.color(k.mulfok.RED),
		k.outline(4, k.mulfok.VOID_VIOLET),
		k.area(),
		{
			idx: 1,
			accept: exit,
			deselect() {
				exitButton.removeAll("outline");
			},
			select() {
				exitButton.add([
					k.rect(200, 100, { radius: 4, fill: false }),
					k.anchor("center"),
					k.outline(8, k.mulfok.WHITE),
					"outline",
				]);
			},
		},
	]);
	exitButton.add([
		k.text("EXIT"),
		k.anchor("center"),
	]);

	menu.pushButton(exitButton);

	return menu;
}
