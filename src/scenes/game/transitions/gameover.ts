import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import k from "../../../kaplay.ts";
import { iconsTransition } from "../../title/iconsTransition.ts";
import { createTransition } from "./createTransition.ts";

export const gameoverTrans = (microDirector: MicroDirector, retry: () => void, exit: () => void) => {
	return createTransition((ctx) => {
		ctx.add([
			ctx.rect(ctx.width(), ctx.height()),
			ctx.color(ctx.mulfok.VOID_VIOLET),
			ctx.anchor("center"),
			ctx.pos(ctx.center()),
		]);

		let idx = -1;
		const pause = ctx.add([
			ctx.z(10), // TODO: again work the layers
		]);
		const draw = pause.onDraw(() => {
			ctx.drawRect({
				color: ctx.mulfok.VOID_VIOLET,
				opacity: 0.75,
				width: ctx.width(),
				height: ctx.height(),
			});

			// buttons
			// background thing
			ctx.drawRect({
				width: 200,
				height: 100,
				anchor: "center",
				pos: ctx.center().add(150 * idx, 100),
				fill: false,
				outline: { width: 6, color: ctx.mulfok.WHITE },
			});

			// resume
			ctx.drawRect({
				width: 200,
				height: 100,
				anchor: "center",
				pos: ctx.center().add(-150, 100),
				color: ctx.mulfok.BLUE,
				outline: { width: 4, color: ctx.mulfok.VOID_VIOLET },
				radius: 4,
			});

			ctx.drawText({
				text: "RETRY",
				anchor: "center",
				pos: ctx.center().add(-150, 100),
			});

			// exit
			ctx.drawRect({
				width: 200,
				height: 100,
				anchor: "center",
				pos: ctx.center().add(150, 100),
				color: ctx.mulfok.RED,
				outline: { width: 4, color: ctx.mulfok.VOID_VIOLET },
				radius: 4,
			});

			ctx.drawText({
				text: "EXIT",
				anchor: "center",
				pos: ctx.center().add(150, 100),
			});

			// paused text
			ctx.drawText({
				text: "GAMEOVER",
				pos: ctx.center(),
				anchor: "center",
				scale: ctx.vec2(2),
			});
		});

		pause.onButtonPress("left", () => {
			idx = -1;
		});

		pause.onButtonPress("right", () => {
			idx = 1;
		});

		pause.onButtonPress("accept", () => {
			if (idx == -1) {
				retry();
			}
			else {
				iconsTransition(() => {
					k.go("menu");
				});
			}
		});
	})(microDirector);
};
