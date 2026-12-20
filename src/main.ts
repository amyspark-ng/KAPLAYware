import k from "./kaplay.ts";
import "./load.ts";
import "./scenes/title/title.ts";
import "./scenes/menu/menu.ts";
import "./scenes/game/game.ts";
import "./scenes/magazine/magazine.ts";
import "./scenes/gacha/gacha.ts";
import "./scenes/options/options.ts";

k.setLayers([
	"microgame",
	"game",
	"transition",
	"cursor",
], "game");

k.setCursor("none");
k.setVolume(1);

k.onLoad(() => {
	k.createCursor();
	k.go("title");
});
