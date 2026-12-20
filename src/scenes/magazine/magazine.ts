import k from "../../kaplay.ts";

k.scene("magazine", () => {
	k.setBackground(k.mulfok.VOID_VIOLET);

	k.add([
		k.text("NO MAGAZINE YET"),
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
