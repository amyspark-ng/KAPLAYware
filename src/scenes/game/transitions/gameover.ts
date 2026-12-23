import { MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import { createMenu } from "../../../createMenu.ts";
import { createTransition } from "./createTransition.ts";

export const gameoverTrans = createTransition((trans, microAct: MicroAct, retry: () => void, exit: () => void) => {
	const ctx = trans.ctx;
	const SIZE_SCREEN = ctx.vec2(246, 185);
	ctx.setCamScale(1.5);
	microAct.microScene.scale = ctx.vec2(SIZE_SCREEN.x / ctx.width(), SIZE_SCREEN.y / ctx.height()).scale(1.5);

	const bg = ctx.add([
		// make it whole screen but scale it down and add everything to it so they're scaled to the size of the screen
		ctx.rect(800, 600),
		ctx.color(ctx.mulfok.VOID_PURPLE),
		ctx.pos(),
		ctx.anchor("topleft"),
		ctx.opacity(1),
		ctx.scale(SIZE_SCREEN.x / 800, SIZE_SCREEN.y / 600),
		ctx.z(2),
	]);
	bg.pos.x = ctx.center().x - (bg.width * bg.scale.x) / 2;
	bg.pos.y = ctx.center().y - (bg.height * bg.scale.y) / 2;

	ctx.add([
		ctx.sprite("console"),
		ctx.pos(ctx.center().add(0, 112)),
		ctx.anchor("center"),
		ctx.opacity(1),
		ctx.z(2),
	]);

	const menu = createMenu(0, "x");

	const paused = bg.add([
		ctx.text("GAME OVER!"),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.scale(1.5),
		ctx.z(3),
	]);

	const retryButton = bg.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(-150, 100)),
		ctx.color(ctx.mulfok.BLUE),
		ctx.outline(4, ctx.mulfok.VOID_VIOLET),
		ctx.area(),
		ctx.z(3),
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
					ctx.z(5),
					"outline",
				]);
			},
		},
	]);
	retryButton.add([
		ctx.text("Retry?"),
		ctx.anchor("center"),
		ctx.z(4),
	]);

	menu.pushButton(retryButton);

	const exitButton = bg.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(150, 100)),
		ctx.color(ctx.mulfok.RED),
		ctx.outline(4, ctx.mulfok.VOID_VIOLET),
		ctx.area(),
		ctx.z(3),
		{
			idx: 1,
			accept: exit,
			deselect() {
				exitButton.removeAll("outline");
			},
			select() {
				exitButton.add([
					ctx.rect(200, 100, { radius: 4, fill: false }),
					ctx.anchor("center"),
					ctx.outline(8, ctx.mulfok.WHITE),
					ctx.z(5),
					"outline",
				]);
			},
		},
	]);
	exitButton.add([
		ctx.text("Exit"),
		ctx.anchor("center"),
		ctx.z(4),
	]);

	menu.pushButton(exitButton);
});
