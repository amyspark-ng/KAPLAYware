import { createScreen } from "../createScreen.ts";

export const speedTrans = createScreen((ctx) => {
	const consoleBg = ctx.createConsole();
	consoleBg.color = ctx.mulfok.YELLOW;
	consoleBg.opacity = 1;
	// it has to start zoomed out so zoom out in 0 seconds
	ctx.zoomOut(0);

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
	}

	const score = consoleBg.add([
		ctx.text((ctx.score + 1).toString()),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(0, -200)),
		ctx.scale(2),
		ctx.z(2),
		ctx.opacity(),
	]);

	ctx.playMusic("jingle-speed", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
