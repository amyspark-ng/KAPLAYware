import { MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import { createTransition } from "./createTransition.ts";

export const winTrans = createTransition((trans, microAct: MicroAct) => {
	const ctx = trans.ctx;
	const SIZE_SCREEN = ctx.vec2(246, 185);
	const gameMicroScene = microAct.microScene;
	const newSize = ctx.vec2(800 / SIZE_SCREEN.x, 600 / SIZE_SCREEN.y);
	ctx.setCamScale(newSize);
	gameMicroScene.scale = ctx.vec2(1);

	const bg = ctx.add([
		// make it whole screen but scale it down and add everything to it so they're scaled to the size of the screen
		ctx.rect(800, 600),
		ctx.color(ctx.mulfok.GREEN),
		ctx.pos(),
		ctx.anchor("topleft"),
		ctx.opacity(0),
		ctx.scale(SIZE_SCREEN.x / 800, SIZE_SCREEN.y / 600),
		ctx.z(2),
	]);
	bg.pos.x = ctx.center().x - (bg.width * bg.scale.x) / 2;
	bg.pos.y = ctx.center().y - (bg.height * bg.scale.y) / 2;

	ctx.add([
		ctx.sprite("console"),
		ctx.pos(ctx.center().add(0, 112)),
		ctx.anchor("center"),
		ctx.opacity(1),
		ctx.z(2),
	]);

	const hearts = bg.add([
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

	ctx.tween(ctx.getCamScale(), ctx.vec2(1.5), 0.35 / ctx.speed, (p) => ctx.setCamScale(p), ctx.easings.easeOutQuint);
	ctx.tween(
		gameMicroScene.scale,
		ctx.vec2(SIZE_SCREEN.x / ctx.width(), SIZE_SCREEN.y / ctx.height()).scale(1.5),
		0.35 / ctx.speed,
		(p) => gameMicroScene.scale = p,
		ctx.easings.easeOutQuint,
	);

	ctx.tween(0, 1, 0.75 / ctx.speed, (p) => bg.opacity = p, ctx.easings.easeOutBack);
	// ctx.tween(gameMicroScene.scale, newSize, 0.35 / ctx.speed, (p) => gameMicroScene.scale = p, ctx.easings.easeOutQuint);

	// and if that beat live
	ctx.playMusic("jingle-win", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
