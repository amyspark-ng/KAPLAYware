import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import Microgame from "../../../../microgames/src/core/types/microgame.ts";
import { createTransition } from "./createTransition.ts";

export const prepTrans = (microDirector: MicroDirector, game: Microgame) => {
	return createTransition((ctx) => {
		ctx.add([
			ctx.rect(ctx.width(), ctx.height()),
			ctx.color(ctx.mulfok.DARK_BURPMAN_BLUE),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
		]);

		// hearts
		for (let i = 0; i < ctx.lives; i++) {
			const heart = ctx.add([
				ctx.sprite("@heart"),
				ctx.anchor("center"),
				ctx.pos(40 + i * 125, ctx.center().y - 125),
				ctx.color(),
				ctx.scale(2),
			]);
		}

		ctx.add([
			ctx.text((ctx.score + 1).toString()),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
			ctx.scale(2),
		]);

		ctx.add([
			ctx.text(game.displayName),
			ctx.anchor("center"),
			ctx.pos(ctx.center().add(0, 75)),
			ctx.scale(2),
		]);

		ctx.playMusic("jingle-prep", { speed: ctx.speed }).onEnd(() => {
			ctx.finishGame();
		});
	})(microDirector);
};
