import { MicroAct } from "../../../../microgames/src/core/functions/MicroAct.ts";
import { MicroDirector } from "../../../../microgames/src/core/functions/MicroDirector.ts";
import { createMenu } from "../../../functions/createMenu.ts";
import { createScreen, GameScreen } from "./createScreen.ts";

export const pauseScreen = createScreen((ctx, resume: () => void, exit: () => void, isClosing: () => boolean) => {
	const menu = createMenu(undefined, "x");
	menu.doHideBehaviour = false;
	const consoleBg = ctx.createConsole();
	consoleBg.opacity = 0;
	let opacity = 1;

	const pauseParent = consoleBg.add([
		ctx.z(2),
	]);

	const bg = pauseParent.add([
		ctx.rect(ctx.width(), ctx.height()),
		ctx.color(ctx.mulfok.VOID_VIOLET),
		ctx.opacity(0.75),
		ctx.z(0),
	]);

	const paused = pauseParent.add([
		ctx.text("PAUSED"),
		ctx.pos(ctx.center()),
		ctx.anchor("center"),
		ctx.scale(2),
		ctx.opacity(),
	]);

	const resumeButton = pauseParent.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(-150, 100)),
		ctx.color(ctx.mulfok.BLUE),
		ctx.outline(4, ctx.mulfok.BLACK),
		ctx.area(),
		ctx.opacity(),
		{
			idx: 0,
			accept: () => {
				if (pauseParent.exists()) {
					ctx.tween(opacity, 0, 0.35 / ctx.speed, (p) => opacity = p, ctx.easings.easeOutQuint);
					resume();
				}
			},
			deselect() {
				if (pauseParent.exists()) resumeButton.removeAll("outline");
			},
			select() {
				if (!pauseParent.exists()) return;
				const dumbOutline = resumeButton.add([
					ctx.rect(200, 100, { radius: 4, fill: false }),
					ctx.anchor("center"),
					ctx.outline(8, ctx.mulfok.WHITE),
					ctx.opacity(),
					"outline",
					{
						update(this: typeof dumbOutline) {
							dumbOutline.opacity = resumeButton.opacity;
						},
					},
				]);
			},
		},
	]);
	const resumeText = resumeButton.add([
		ctx.text("RESUME"),
		ctx.anchor("center"),
		ctx.opacity(),
	]);

	menu.pushButton(resumeButton);

	const exitButton = pauseParent.add([
		ctx.rect(200, 100, { radius: 4 }),
		ctx.anchor("center"),
		ctx.pos(ctx.center().add(150, 100)),
		ctx.color(ctx.mulfok.RED),
		ctx.outline(4, ctx.mulfok.VOID_VIOLET),
		ctx.area(),
		ctx.opacity(),
		{
			idx: 1,
			accept: () => {
				if (pauseParent.exists()) exit();
			},
			deselect() {
				if (pauseParent.exists()) exitButton.removeAll("outline");
			},
			select() {
				if (!pauseParent.exists()) return;
				const dumbOutline = exitButton.add([
					ctx.rect(200, 100, { radius: 4, fill: false }),
					ctx.anchor("center"),
					ctx.outline(8, ctx.mulfok.WHITE),
					ctx.opacity(),
					"outline",
					{
						update(this: typeof dumbOutline) {
							dumbOutline.opacity = exitButton.opacity;
						},
					},
				]);
			},
		},
	]);
	const exitText = exitButton.add([
		ctx.text("EXIT"),
		ctx.anchor("center"),
		ctx.opacity(),
		{
			update(this: typeof exitText) {
				this.opacity = exitButton.opacity;
			},
		},
	]);

	menu.pushButton(exitButton);

	pauseParent.onUpdate(() => {
		if (isClosing()) opacity = Math.max(0, opacity - ctx.dt() * ctx.speed / 0.35);
		bg.opacity = 0.75 * opacity;
		paused.opacity = resumeText.opacity = opacity;
		resumeButton.opacity = exitButton.opacity = opacity;
	});
});

export function createPause(microAct: MicroAct, microDirector: MicroDirector, resume: () => void, exit: () => void) {
	let screen: GameScreen | null = null;
	let moving = false;
	let closing = false;

	const close = () => {
		if (!screen || moving) return;
		moving = true;
		closing = true;
		screen.ctx.zoomIn(0.35).onEnd(() => {
			screen?.destroy();
			screen = null;
			moving = false;
			closing = false;
			resume();
		});
	};

	return {
		get isOpen() {
			return screen != null;
		},
		open() {
			if (screen != null) return;
			moving = true;
			screen = pauseScreen(microAct, microDirector, close, exit, () => closing);
			screen.ctx.zoomIn(0);
			screen.ctx.nextFrame(() => (screen as GameScreen).ctx.zoomOut(0.35).onEnd(() => moving = false));
		},
		close,
	};
}
