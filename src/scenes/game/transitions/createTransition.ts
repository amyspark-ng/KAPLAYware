import k from "../../../kaplay.ts";
import { createMicroAct, MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import createMicroScene, { MicroScene } from "../../../../microgames/src/core/functions/MicroScene.ts";
import MicrogameContext from "../../../../microgames/src/core/types/MicrogameContext.ts";
import { AudioChannel, KEventController } from "kaplay";
import createMicrogameContext from "../../../../microgames/src/core/functions/createContext.ts";
import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import GLOBAL_STATE from "../../../globalstate.ts";

type TransitionContext = MicrogameContext & {
	/** Removes the transition */
	destroy(): void;
};

export type Transition = {
	readonly ctx: MicrogameContext;
	readonly microScene: MicroScene;
	readonly microAct: MicroAct;
	paused: boolean;
	onEnd(action: (ctx: TransitionContext) => void): KEventController;
};

export function createTransition<T extends unknown[]>(
	action: (trans: Transition, ...args: T) => void,
): (microDirector: MicroDirector, ...args: T) => Transition {
	return (microDirector: MicroDirector, ...args: T) => {
		const microScene = createMicroScene(k);
		const microAct = createMicroAct(k, microScene);
		microScene.gameBox.opacity = 0;
		microAct.root.opacity = 0;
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

		const trans = {
			get microScene() {
				return microScene;
			},
			get microAct() {
				return microAct;
			},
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
		} as Transition;

		action(trans, ...args);

		return trans;
	};
}
