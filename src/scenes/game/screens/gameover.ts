import { createMenu } from "../../../functions/createMenu.ts";
import { createScreen } from "./createScreen.ts";

// previously named gameoverTrans which was kinda funny
export const gameoverScreen = createScreen((ctx, retry: () => void, exit: () => void) => {
	const consoleBg = ctx.createConsole();
	consoleBg.color = ctx.mulfok.DARK_VIOLET;
	consoleBg.opacity = 0.9;
	// it has to start zoomed out so zoom out in 0 seconds
	ctx.zoomOut(0);

	const menu = createMenu(undefined, "x");
	menu.doHideBehaviour = false;

	const paused = consoleBg.add([
		ctx.text("GAME OVER"),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.scale(2),
		ctx.z(2),
	]);

	const retryButton = consoleBg.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(-150, 100)),
		ctx.color(ctx.mulfok.BLUE),
		ctx.outline(4, ctx.mulfok.VOID_VIOLET),
		ctx.area(),
		ctx.z(2),
		{
			idx: 0,
			accept: () => {
				retry();
			},
			deselect() {
				retryButton.removeAll("outline");
			},
			select() {
				retryButton.add([
					ctx.rect(200, 100, { fill: false, radius: 4 }),
					ctx.anchor("center"),
					ctx.outline(8, ctx.mulfok.WHITE),
					"outline",
					ctx.z(2),
				]);
			},
		},
	]);
	retryButton.add([
		ctx.text("RETRY"),
		ctx.anchor("center"),
		ctx.z(2),
	]);

	menu.pushButton(retryButton);

	const exitButton = consoleBg.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(150, 100)),
		ctx.color(ctx.mulfok.RED),
		ctx.outline(4, ctx.mulfok.VOID_VIOLET),
		ctx.area(),
		ctx.z(2),
		{
			idx: 1,
			accept: () => {
				exit();
			},
			deselect() {
				exitButton.removeAll("outline");
			},
			select() {
				exitButton.add([
					ctx.rect(200, 100, { radius: 4, fill: false }),
					ctx.anchor("center"),
					ctx.outline(8, ctx.mulfok.WHITE),
					"outline",
					ctx.z(2),
				]);
			},
		},
	]);
	exitButton.add([
		ctx.text("EXIT"),
		ctx.anchor("center"),
		ctx.z(2),
	]);

	menu.pushButton(exitButton);
});
