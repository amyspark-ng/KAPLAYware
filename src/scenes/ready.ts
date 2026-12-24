import GLOBAL_STATE from "../globalsState.ts";
import k from "../kaplay.ts";
import { iconsTransition } from "../functions/iconsTransition.ts";

k.scene("ready", () => {
	let transition = false;
	k.getGameCursor().followMouse = false;
	k.getGameCursor().pos = k.center().add(0, 400);

	const bg = k.add([
		k.rect(k.width(), k.height()),
		k.color(k.BLACK),
	]);

	const text = k.add([
		k.text("Click to focus", { font: "lambda" }),
		k.pos(k.center()),
		k.anchor("center"),
	]);

	if (GLOBAL_STATE.gameSave.firstTime) {
		k.setCursor("default");

		k.onButtonPress("click", () => {
			if (transition) return;
			transition = true;
			k.tween(bg.color, k.mulfok.VOID_VIOLET, 0.35, (p) => bg.color = p, k.easings.easeOutQuint);
			text.font = "happy";
			k.setCursor("none");
			k.wait(0.5, () => {
				k.getGameCursor().followMouse = true;
				k.wait(0.75, () => {
					iconsTransition(() => k.go("title"));
				});
			});
		});
	}
	else {
		k.setCursor("none");
		k.getGameCursor().followMouse = true;
		k.tween(bg.color, k.mulfok.VOID_VIOLET, 0.35, (p) => bg.color = p, k.easings.easeOutQuint);
		text.font = "happy";
		text.text = "PRESS to PLAY";

		k.onButtonPress("click", () => {
			if (transition) return;
			transition = true;
			iconsTransition(() => k.go("title"));
		});
	}
});
