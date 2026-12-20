import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import { createMenu } from "../../../createMenu.ts";
import k from "../../../kaplay.ts";
import { createTransition } from "./createTransition.ts";

export const gameoverTrans = (microDirector: MicroDirector, retry: () => void, exit: () => void) => {
	return createTransition((ctx) => {
		const menu = createMenu(0, "x");
		const bg = ctx.add([
			k.rect(k.width(), k.height()),
			k.color(k.mulfok.VOID_VIOLET),
			k.opacity(0),
		]);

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
