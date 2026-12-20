import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import { createMenu } from "../../../createMenu.ts";
import k from "../../../kaplay.ts";
import { createTransition } from "./createTransition.ts";

export const gameoverTrans = (microDirector: MicroDirector, retry: () => void, exit: () => void) => {
	return createTransition((ctx) => {
		ctx.getTreeRoot().use(ctx.opacity(0)); // background of transition microact
		const SIZE_SCREEN = ctx.vec2(246, 148);
		ctx.setCamScale(0.5);

		ctx.add([
			ctx.sprite("console"),
			ctx.pos(ctx.center().add(0, 468)),
			ctx.scale(ctx.width() / SIZE_SCREEN.x, ctx.height() / SIZE_SCREEN.y),
			ctx.anchor("center"),
		]);

		ctx.add([
			ctx.sprite("clock"),
			ctx.pos(ctx.center()),
			ctx.anchor("center"),
		]);

		ctx.add([
			ctx.text((ctx.score + 1).toString()),
			ctx.anchor("center"),
			ctx.pos(ctx.center().add(0, -200)),
			ctx.scale(2),
		]);

		const bg = ctx.add([
			ctx.rect(ctx.width(), ctx.height()),
			ctx.color(ctx.mulfok.VOID_VIOLET),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
			k.opacity(),
		]);

		const menu = createMenu(0, "x");

		ctx.tween(0, 0.5, 0.1, (p) => bg.opacity = p, k.easings.easeOutQuint);
		const paused = ctx.add([
			k.text("GAME OVER!"),
			k.pos(k.center()),
			k.anchor("center"),
			k.scale(2),
		]);

		const retryButton = ctx.add([
			k.rect(200, 100, { radius: 4 }),
			k.anchor("center"),
			k.pos(k.center().add(-150, 100)),
			k.color(k.mulfok.BLUE),
			k.outline(4, k.mulfok.VOID_VIOLET),
			k.area(),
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
						k.rect(200, 100, { fill: false, radius: 4 }),
						k.anchor("center"),
						k.outline(8, k.mulfok.WHITE),
						"outline",
					]);
				},
			},
		]);
		retryButton.add([
			k.text("Retry?"),
			k.anchor("center"),
		]);

		menu.pushButton(retryButton);

		const exitButton = ctx.add([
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
			k.text("Exit"),
			k.anchor("center"),
		]);

		menu.pushButton(exitButton);
	})(microDirector);
};
