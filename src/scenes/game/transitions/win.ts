import { createTransition } from "./createTransition.ts";

export const winTrans = createTransition((ctx) => {
	ctx.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.GREEN),
		ctx.anchor("center"),
		ctx.pos(ctx.center()),
	]);

	ctx.playMusic("jingle-win", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
