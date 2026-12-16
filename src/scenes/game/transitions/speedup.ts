import { createTransition } from "./createTransition.ts";

export const speedTrans = createTransition((ctx) => {
	ctx.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.YELLOW),
		ctx.anchor("center"),
		ctx.pos(ctx.center()),
	]);

	ctx.playMusic("jingle-speed", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
