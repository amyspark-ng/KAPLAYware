import k from "./kaplay.ts";
import "./load.ts";
import "./scenes/game/game.ts";

// TODO: when exporting, will have to do the thing about putting MODULE: "GAME"

k.setLayers([
	"microgame",
	"game",
	"cursor",
], "game");

k.setCursor("none");
k.setVolume(1);

k.onLoad(() => {
	k.createCursor();
	k.go("game");
});
