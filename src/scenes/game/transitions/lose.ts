import { createTransition } from "./createTransition.ts";

export const loseTrans = createTransition((ctx) => {
	ctx.getTreeRoot().use(ctx.opacity(0)); // background of transition microact
	const SIZE_SCREEN = ctx.vec2(246, 148);
	ctx.setCamScale(0.5);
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

	ctx.add([
		ctx.sprite("console"),
		ctx.pos(ctx.center().add(0, 468)),
		ctx.scale(ctx.width() / SIZE_SCREEN.x, ctx.height() / SIZE_SCREEN.y),
		ctx.anchor("center"),
	]);

	const hearts = ctx.add([
		ctx.pos(ctx.center().add(0, 200)),
		ctx.anchor("center"),
	]);

	// hearts
	for (let i = 0; i < Math.min(ctx.lives + 1, 4); i++) {
		const heart = hearts.add([
			ctx.sprite("@heart"),
			ctx.anchor("center"),
			ctx.pos(-150 + i * 100, 0),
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
});
