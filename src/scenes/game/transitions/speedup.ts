import { createTransition } from "./createTransition.ts";

export const speedTrans = createTransition((ctx) => {
	ctx.getTreeRoot().use(ctx.opacity(0)); // background of transition microact
	const SIZE_SCREEN = ctx.vec2(246, 148);
	ctx.setCamScale(0.5);

	ctx.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.YELLOW),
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
	for (let i = 0; i < ctx.lives; i++) {
		const heart = hearts.add([
			ctx.sprite("@heart"),
			ctx.anchor("center"),
			ctx.pos(-150 + i * 100, 0),
			ctx.color(),
			ctx.scale(2),
		]);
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

	ctx.playMusic("jingle-speed", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
