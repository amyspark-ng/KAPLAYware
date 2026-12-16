import { createTransition } from "./createTransition.ts";

export const loseTrans = createTransition((ctx) => {
	const sound = ctx.playMusic("jingle-lose", { speed: ctx.speed });
	sound.onEnd(() => {
		ctx.finishGame();
	});

	ctx.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.RED),
		ctx.anchor("center"),
		ctx.pos(ctx.center()),
	]);

	// hearts
	for (let i = 0; i < Math.min(ctx.lives + 1, 4); i++) {
		const heart = ctx.add([
			ctx.sprite("@heart"),
			ctx.anchor("center"),
			ctx.pos(40 + i * 125, ctx.center().y - 125),
			ctx.color(),
			ctx.scale(2),
		]);

		// if last heart, break
		if (i == ctx.lives) {
			heart.color = ctx.mulfok.VOID_VIOLET;
			let moreThanHalf = false;
			heart.onUpdate(() => {
				if (sound.time() >= sound.duration() / 2 && !moreThanHalf) {
					heart.destroy();
					moreThanHalf = true;
				}
			});
		}
	}
});
