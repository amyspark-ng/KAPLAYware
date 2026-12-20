import k from "../../kaplay.ts";

k.scene("gacha", () => {
	k.setBackground(k.mulfok.RED);

	k.add([
		k.text("NO GACHA YET"),
		k.pos(k.center()),
		k.anchor("center"),
	]);

	k.add([
		k.text("press RETURN to go back"),
		k.pos(k.center().add(0, 50)),
		k.anchor("center"),
	]);

	k.onButtonPress("return", () => {
		k.go("menu", 1);
	});
});
