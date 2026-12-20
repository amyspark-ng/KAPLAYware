import k from "./kaplay.ts";
import "./load.ts";
import "./scenes/title/title.ts";
import "./scenes/menu/menu.ts";
import "./scenes/game/game.ts";
import "./scenes/magazine/magazine.ts";
import "./scenes/gacha/gacha.ts";
import "./scenes/options/options.ts";
import GLOBAL_STATE from "./globalstate.ts";
import { createGlobalChannels } from "./channel.ts";

k.setLayers([
	"microgame",
	"game",
	"transition",
	"cursor",
], "game");

k.setCursor("none");
// since GLOBAL_STATE was imported this exists
k.setVolume(GLOBAL_STATE.gameSave.masterVolume);
// these are for global sounds, for microgame sounds check microact
createGlobalChannels();

k.onLoad(() => {
	k.createCursor();
	k.go("title");
});
