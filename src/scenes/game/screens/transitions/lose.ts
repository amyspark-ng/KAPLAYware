import { createScreen } from "../createScreen.ts";

export const loseTrans = createScreen((ctx) => {
	const consoleBg = ctx.createConsole();
	consoleBg.color = ctx.mulfok.RED;
	consoleBg.opacity = 0;
	// it has to start zoomed in so zoom in 0 seconds, wait a frame and then
	ctx.zoomIn(0);
	ctx.nextFrame(() => ctx.zoomOut(0.35));
	// ctx.zoomOut(0.35);

	const hearts = consoleBg.add([
		ctx.pos(0),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.z(2),
		ctx.opacity(),
	]);

	// hearts
	for (let i = 0; i < ctx.lives; i++) {
		const heart = hearts.add([
			ctx.sprite("@heart"),
			ctx.anchor("center"),
			ctx.pos(-150 + i * 100, 0),
			ctx.color(),
			ctx.scale(2),
			ctx.opacity(),
			ctx.z(2),
			{
				update(this: typeof hearts) {
					this.opacity = hearts.opacity;
				},
			},
		]);

		// if last heart, break
		if (i == ctx.lives) {
			heart.color = ctx.mulfok.VOID_VIOLET;
			heart.onUpdate(() => {
				ctx.wait(0.75 / ctx.speed, () => {
					heart.destroy();
				});
			});
		}
	}

	const score = consoleBg.add([
		ctx.text((ctx.score + 1).toString()),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(0, -200)),
		ctx.scale(2),
		ctx.z(2),
		ctx.opacity(),
	]);

	ctx.tween(0, 1, 0.75 / ctx.speed, (p) => consoleBg.opacity = p, ctx.easings.easeOutQuint);

	ctx.playMusic("jingle-lose", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
