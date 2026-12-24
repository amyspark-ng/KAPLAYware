import Microgame from "../../../../../microgames/src/core/types/microgame.ts";
import { createScreen } from "../createScreen.ts";

function turnInputToSprite(input: Microgame["input"]) {
	if (input == "arrowkeys + space") return "keysspace";
	else return input;
}

export const prepTrans = createScreen((ctx, game: Microgame) => {
	const conductor = ctx.createConductor({ bpm: 140 * ctx.speed });
	ctx.zoomOut(0);
	const consoleBg = ctx.createConsole();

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

	const prompt = consoleBg.add([
		ctx.text(game.displayName),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.scale(0),
		ctx.timer(),
		ctx.z(2),
		ctx.opacity(),
	]);

	const inputpromptBg = consoleBg.add([
		ctx.sprite("inputpromptcircle"),
		ctx.anchor("center"),
		ctx.pos(ctx.center()),
		ctx.scale(0),
		ctx.timer(),
		ctx.opacity(),
		ctx.z(2),
	]);
	const inputPromptSprite = inputpromptBg.add([
		ctx.sprite(turnInputToSprite(game.input)),
		ctx.z(2),
		ctx.anchor("center"),
		ctx.opacity(),
		{
			update(this: typeof inputPromptSprite) {
				this.opacity = inputpromptBg.opacity;
			},
		},
	]);

	// // and if that beat live
	conductor.onBeat((beat, beatDuration) => {
		if (beat == 1) {
			ctx.tween(0, 2, 0.35 / ctx.speed, (p) => prompt.scale = ctx.vec2(p), ctx.easings.easeOutBack);
		}
		else if (beat == 2) {
			ctx.tween(0, 1, 0.35 / ctx.speed, (p) => inputpromptBg.scale = ctx.vec2(p), ctx.easings.easeOutBack);
		}
		if (beat == 3) {
			ctx.zoomIn(0.35);
			ctx.wait(beatDuration / 4, () => {
				ctx.tween(hearts.opacity, 0, 0.35 / ctx.speed, (p) => hearts.opacity = p, ctx.easings.easeOutQuint);
				ctx.tween(score.opacity, 0, 0.35 / ctx.speed, (p) => score.opacity = p, ctx.easings.easeOutQuint);
				ctx.tween(inputpromptBg.opacity, 0, 0.35 / ctx.speed, (p) => inputpromptBg.opacity = p, ctx.easings.easeOutQuint);
				ctx.wait(0.5 / ctx.speed, () => prompt.destroy());
				ctx.tween(consoleBg.opacity, 0, 0.35 / ctx.speed, (p) => consoleBg.opacity = p, ctx.easings.easeOutQuint);
			});
		}
	});

	ctx.playMusic("jingle-prep", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
