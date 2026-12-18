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
		const conductor = createConductor(ctx);

		ctx.add([
			ctx.rect(ctx.width(), ctx.height()),
			ctx.color(ctx.mulfok.DARK_BURPMAN_BLUE),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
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

		// and if that beat live
		conductor.onBeat((beat) => {
			const prompt = ctx.add([
				ctx.text(game.displayName),
				ctx.anchor("center"),
				ctx.pos(ctx.center()),
				ctx.scale(0),
				ctx.timer(),
			]);
			prompt.tween(0, 2, 0.35 / ctx.speed, (p) => prompt.scale = ctx.vec2(p), ctx.easings.easeOutBack);
			prompt.paused = true;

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
			inputpromptBg.tween(0, 1, 0.35 / ctx.speed, (p) => inputpromptBg.scale = ctx.vec2(p), ctx.easings.easeOutBack);
			inputpromptBg.paused = true;

			if (beat == 1) prompt.paused = false;
			else if (beat == 2) inputpromptBg.paused = false;
		});

		ctx.playMusic("jingle-prep", { speed: ctx.speed }).onEnd(() => {
			ctx.finishGame();
		});
	})(microDirector);
};
