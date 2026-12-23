import { MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import { MicroScene } from "../../../../microgames/src/core/functions/MicroScene.ts";
import { createConductor } from "../../../../microgames/src/core/objects/conductor.ts";
import Microgame from "../../../../microgames/src/core/types/microgame.ts";
import { createTransition } from "./createTransition.ts";

function turnInputToSprite(input: Microgame["input"]) {
	if (input == "arrowkeys + space") return "keysspace";
	else return input;
}

export const prepTrans = createTransition((trans, game: Microgame, microAct: MicroAct) => {
	const ctx = trans.ctx;
	const conductor = createConductor(ctx, { bpm: 140 * ctx.speed });
	const SIZE_SCREEN = ctx.vec2(246, 185);
	const gameMicroScene = microAct.microScene;
	ctx.setCamScale(1.5);

	const bg = ctx.add([
		// make it whole screen but scale it down and add everything to it so they're scaled to the size of the screen
		ctx.rect(800, 600),
		ctx.color(ctx.mulfok.DARK_BURPMAN_BLUE),
		ctx.pos(),
		ctx.anchor("topleft"),
		ctx.opacity(),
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

	const score = bg.add([
		ctx.text((ctx.score + 1).toString()),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(0, -200)),
		ctx.scale(2),
		ctx.z(2),
		ctx.opacity(),
	]);

	const prompt = bg.add([
		ctx.text(game.displayName),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.scale(0),
		ctx.timer(),
		ctx.z(2),
		ctx.opacity(),
	]);

	const inputpromptBg = bg.add([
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

	// and if that beat live
	conductor.onBeat((beat, beatDuration) => {
		if (beat == 1) {
			ctx.tween(0, 2, 0.35 / ctx.speed, (p) => prompt.scale = ctx.vec2(p), ctx.easings.easeOutBack);
		}
		else if (beat == 2) {
			ctx.tween(0, 1, 0.35 / ctx.speed, (p) => inputpromptBg.scale = ctx.vec2(p), ctx.easings.easeOutBack);
		}
		else if (beat == 3) {
			prompt.z += 1;
			ctx.tween(ctx.getCamScale(), ctx.vec2(800 / SIZE_SCREEN.x, 600 / SIZE_SCREEN.y), 0.35 / ctx.speed, (p) => ctx.setCamScale(p), ctx.easings.easeOutBack);
			ctx.tween(gameMicroScene.scale, ctx.vec2(1), 0.35 / ctx.speed, (p) => gameMicroScene.scale = p, ctx.easings.easeOutQuint).onEnd(() => {
				gameMicroScene.scale = ctx.vec2(1);
			});
			ctx.wait(beatDuration / 4, () => {
				ctx.tween(bg.opacity, 0, 0.35 / ctx.speed, (p) => bg.opacity = p, ctx.easings.easeOutQuint);
				ctx.tween(hearts.opacity, 0, 0.35 / ctx.speed, (p) => hearts.opacity = p, ctx.easings.easeOutQuint);
				ctx.tween(score.opacity, 0, 0.35 / ctx.speed, (p) => score.opacity = p, ctx.easings.easeOutQuint);
				ctx.tween(inputpromptBg.opacity, 0, 0.35 / ctx.speed, (p) => inputpromptBg.opacity = p, ctx.easings.easeOutQuint);
				ctx.wait(0.5 / ctx.speed, () => prompt.destroy());
			});
		}
	});

	ctx.playMusic("jingle-prep", { speed: ctx.speed }).onEnd(() => {
		ctx.finishGame();
	});
});
