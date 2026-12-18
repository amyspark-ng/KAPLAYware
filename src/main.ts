import k from "./kaplay.ts";
import "./load.ts";
import "./scenes/game/game.ts";
import "./scenes/menu/menu.ts";
import "./scenes/options/options.ts";

k.setLayers([
	"microgame",
	"game",
	"cursor",
], "game");

k.setCursor("none");
k.setVolume(1);

k.onLoad(() => {
	k.createCursor();
	k.go("menu");
});
