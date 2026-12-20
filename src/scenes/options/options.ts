import k from "../../kaplay.ts";

k.scene("options", () => {
	k.setBackground(k.mulfok.GRAY);

	k.add([
		k.text("NO OPTIONS YET"),
		k.pos(k.center()),
		k.anchor("center"),
	]);

	k.add([
		k.text("press RETURN to go back"),
		k.pos(k.center().add(0, 50)),
		k.anchor("center"),
	]);

	k.onButtonPress("return", () => {
		k.go("menu", 3);
	});
});
