import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import { createConductor } from "../../../../microgames/src/core/objects/conductor.ts";
import Microgame from "../../../../microgames/src/core/types/microgame.ts";
import { createTransition } from "./createTransition.ts";

function turnInputToSprite(input: Microgame["input"]) {
	if (input == "arrowkeys + space") return "keysspace";
	else return input;
}

export const prepTrans = (microDirector: MicroDirector, game: Microgame) => {
	return createTransition((ctx) => {
		ctx.getTreeRoot().use(ctx.opacity(0)); // background of transition microact
		const conductor = createConductor(ctx);
		const SIZE_SCREEN = ctx.vec2(246, 148);
		ctx.setCamScale(0.5);

		ctx.add([
			ctx.rect(ctx.width(), ctx.height()),
			ctx.color(ctx.mulfok.DARK_BURPMAN_BLUE),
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

		const prompt = ctx.add([
			ctx.text(game.displayName),
			ctx.pos(ctx.center()),
			ctx.anchor("center"),
			ctx.scale(0),
			ctx.timer(),
		]);

		const inputpromptBg = ctx.add([
			ctx.sprite("inputpromptcircle"),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
			ctx.scale(0),
			ctx.timer(),
		]);
		inputpromptBg.add([
			ctx.sprite(turnInputToSprite(game.input)),
			ctx.anchor("center"),
		]);

		// and if that beat live
		conductor.onBeat((beat) => {
			if (beat == 1) {
				ctx.tween(0, 2, 0.35 / ctx.speed, (p) => prompt.scale = ctx.vec2(p), ctx.easings.easeOutBack);
			}
			else if (beat == 2) {
				ctx.tween(0, 1, 0.35 / ctx.speed, (p) => inputpromptBg.scale = ctx.vec2(p), ctx.easings.easeOutBack);
			}
			else if (beat == 3) {
				ctx.tween(ctx.getCamScale(), ctx.vec2(1), 0.35 / ctx.speed, (p) => ctx.setCamScale(p), ctx.easings.easeOutBack);
			}
		});

		ctx.playMusic("jingle-prep", { speed: ctx.speed }).onEnd(() => {
			ctx.finishGame();
		});
	})(microDirector);
};
