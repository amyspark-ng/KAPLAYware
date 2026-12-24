import GLOBAL_STATE from "../../globalsState.ts";
import k from "../../kaplay.ts";

k.scene("magazine", () => {
	k.setBackground(k.mulfok.VOID_VIOLET);

	let games = ``;

	GLOBAL_STATE.existingMicrogames.forEach((game) => {
		games += `${game.authorId} - ${game.id}\n`;
	});

	k.add([
		k.text(games, { size: 20 }),
	]);

	k.onButtonPress("return", () => {
		k.go("menu", 1);
	});
});
