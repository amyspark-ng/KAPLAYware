import { createTransition } from "./createTransition.ts";

export const gameoverTrans = createTransition((ctx) => {
	ctx.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.VOID_VIOLET),
		ctx.anchor("center"),
		ctx.pos(ctx.center()),
	]);

	// ctx.playMusic("") // TOOD: add game over music
	ctx.add([
		ctx.text("press enter to restart", { width: ctx.width() }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(0, 75)),
		ctx.scale(1),
	]);
});
