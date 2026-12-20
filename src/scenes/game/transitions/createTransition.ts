import { createMicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import createMicroScene from "../../../../microgames/src/core/functions/MicroScene.ts";
import MicrogameContext from "../../../../microgames/src/core/types/MicrogameContext.ts";
import { AudioChannel, KEventController } from "kaplay";
import k from "../../../kaplay.ts";
import createMicrogameContext from "../../../../microgames/src/core/functions/createContext.ts";
import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import GLOBAL_STATE from "../../../globalstate.ts";

type TransitionContext = MicrogameContext & {
	/** Removes the transition */
	destroy(): void;
};

export type Transition = {
	readonly ctx: MicrogameContext;
	paused: boolean;
	onEnd(action: (ctx: TransitionContext) => void): KEventController;
};

export function createTransition(action: (ctx: TransitionContext) => void): (microDirector: MicroDirector) => Transition {
	return (microDirector: MicroDirector) => {
		const microScene = createMicroScene(k);
		const microAct = createMicroAct(k, microScene);
		(microAct.channel.getChannel("sfx") as AudioChannel).volume = GLOBAL_STATE.gameSave.sfxVolume;
		(microAct.channel.getChannel("music") as AudioChannel).volume = GLOBAL_STATE.gameSave.musicVolume;

		microAct.ctx = createMicrogameContext(k, microScene, microAct, microDirector, undefined);
		const ctx = Object.assign(microAct.ctx, {
			destroy() {
				microAct.destroy();
			},
			finishGame() {
				microAct.root.trigger("finish");
			},
		}) as unknown as TransitionContext;

		action(ctx);

		return {
			get ctx() {
				return ctx;
			},
			set paused(v) {
				microAct.paused = v;
			},

			get paused() {
				return microAct.paused;
			},

			onEnd(endAction) {
				return microAct.root.on("finish", () => {
					endAction(ctx);
				});
			},
		};
	};
}
