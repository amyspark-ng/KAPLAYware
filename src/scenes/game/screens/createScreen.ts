import k from "../../../kaplay.ts";
import { createMicroAct, MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import createMicroScene from "../../../../microgames/src/core/functions/MicroScene.ts";
import MicrogameContext from "../../../../microgames/src/core/types/MicrogameContext.ts";
import { AudioChannel, ColorComp, GameObj, KEventController, OpacityComp, TimerController } from "kaplay";
import createMicrogameContext from "../../../../microgames/src/core/functions/createContext.ts";
import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import GLOBAL_STATE from "../../../globalsState.ts";
import { ConductorOpt, createConductor } from "../../../../microgames/src/core/objects/conductor.ts";

export type ScreenContext = MicrogameContext & {
	zoomOut(duration?: number): TimerController;
	zoomIn(duration?: number): TimerController;
	/** Returns the background in the console so things are scaled to it */
	createConsole(): GameObj<OpacityComp | ColorComp>;
};

/** Named GameScreen because Screen was already used */
export type GameScreen = {
	readonly ctx: ScreenContext;
	readonly microAct: MicroAct;
	readonly zoomTimers: TimerController[];
	readonly insideTimers: TimerController[];
	readonly moving: boolean;
	paused: boolean;
	onEnd(action: (ctx: ScreenContext) => void): KEventController;
	exists(): boolean;
	/** Removes the transition */
	destroy(): void;
};

export function createScreen<T extends unknown[]>(
	action: (ctx: ScreenContext, ...args: T) => void,
): (sceneMicroAct: MicroAct, sceneMicroDirector: MicroDirector, ...args: T) => GameScreen {
	return (sceneMicroAct: MicroAct, sceneMicroDirector: MicroDirector, ...args: T) => {
		const screenMicroScene = createMicroScene(k);
		const screenMicroAct = createMicroAct(k, screenMicroScene);
		screenMicroScene.gameBox.opacity = 0;
		screenMicroAct.root.opacity = 0;
		(screenMicroAct.channel.getChannel("sfx") as AudioChannel).volume = GLOBAL_STATE.gameSave.sfxVolume;
		(screenMicroAct.channel.getChannel("music") as AudioChannel).volume = GLOBAL_STATE.gameSave.musicVolume;
		screenMicroAct.ctx = createMicrogameContext(k, screenMicroScene, screenMicroAct, sceneMicroDirector, undefined);

		let zoomTimers = [] as TimerController[];
		let insideTimers = [] as TimerController[];
		let moving = false;

		let lastZoom: TimerController;

		const ctx = Object.assign(screenMicroAct.ctx, {
			finishGame() {
				screenMicroAct.root.trigger("finish");
			},
			zoomOut() {
			},
			zoomIn() {
			},
			createConsole() {
			},
			tween: (...args: unknown[]) => {
				// @ts-ignore
				const t = screenMicroAct.root.tween(...args);
				insideTimers.push(t);
				return t;
			},
			wait: (...args: unknown[]) => {
				// @ts-ignore
				const t = screenMicroAct.root.wait(...args);
				insideTimers.push(t);
				return t;
			},
			loop: (...args: unknown[]) => {
				// @ts-ignore
				const t = screenMicroAct.root.loop(...args);
				insideTimers.push(t);
				return t;
			},
			createConductor: (opt: ConductorOpt) => {
				// @ts-ignore
				const conductor = createConductor(screenMicroAct.ctx, opt);
				insideTimers.push(conductor as unknown as TimerController);
				return conductor;
			},
		}) as unknown as ScreenContext;

		const SCREEN_SIZE = ctx.vec2(246, 185);
		ctx.zoomOut = (duration = 0.35) => {
			moving = true;
			const t1 = ctx.tween(ctx.getCamScale(), ctx.vec2(1.5), duration / ctx.speed, (p) => ctx.setCamScale(p), ctx.easings.easeOutQuint);
			const t2 = ctx.tween(
				sceneMicroAct.microScene.scale,
				ctx.vec2(SCREEN_SIZE.x / ctx.width(), SCREEN_SIZE.y / ctx.height()).scale(1.5),
				duration / ctx.speed,
				(p) => sceneMicroAct.microScene.scale = p,
				ctx.easings.easeOutQuint,
			);
			lastZoom = t2;
			t2.onEnd(() => {
				if (lastZoom == t2) moving = false;
			});
			zoomTimers.push(t1, t2);
			return t2;
		};

		ctx.zoomIn = (duration = 0.35) => {
			moving = true;
			const t1 = ctx.tween(ctx.getCamScale(), ctx.vec2(800 / SCREEN_SIZE.x, 600 / SCREEN_SIZE.y), duration / ctx.speed, (p) => ctx.setCamScale(p), ctx.easings.easeOutBack);
			const t2 = ctx.tween(sceneMicroAct.microScene.scale, ctx.vec2(1), duration / ctx.speed, (p) => sceneMicroAct.microScene.scale = p, ctx.easings.easeOutQuint);
			t2.onEnd(() => {
				sceneMicroAct.microScene.scale = ctx.vec2(1);
				if (lastZoom == t2) moving = false;
			});
			zoomTimers.push(t1, t2);
			return t2;
		};

		ctx.createConsole = () => {
			const bg = ctx.add([
				// make it whole screen but scale it down and add everything to it so they're scaled to the size of the screen
				ctx.rect(800, 600),
				ctx.color(ctx.mulfok.DARK_BURPMAN_BLUE),
				ctx.pos(),
				ctx.anchor("topleft"),
				ctx.opacity(),
				ctx.scale(SCREEN_SIZE.x / 800, SCREEN_SIZE.y / 600),
				ctx.z(2),
				"consoleBg",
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

			return bg;
		};

		const screen = {
			get moving() {
				return moving;
			},
			get microAct() {
				return screenMicroAct;
			},
			get ctx() {
				return ctx;
			},
			get zoomTimers() {
				return zoomTimers;
			},
			get insideTimers() {
				return insideTimers;
			},
			set paused(v) {
				screenMicroAct.paused = v;
			},

			get paused() {
				return screenMicroAct.paused;
			},

			exists() {
				return screenMicroAct.root.exists();
			},
			destroy() {
				screenMicroAct.destroy();
			},

			onEnd(endAction) {
				return screenMicroAct.root.on("finish", () => {
					endAction(ctx);
				});
			},
		} as GameScreen;

		action(ctx, ...args);

		return screen;
	};
}
