import k from "./kaplay.ts";
import "./functions/loadingScreen.ts";
import "./scenes/ready.ts";
import "./scenes/title/title.ts";
import "./scenes/menu/menu.ts";
import "./scenes/game/game.ts";
import "./scenes/magazine/magazine.ts";
import "./scenes/gacha/gacha.ts";
import "./scenes/options/options.ts";
import "./load.ts";
import GLOBAL_STATE from "./globalsState.ts";
import { createGlobalChannels } from "./functions/createChannels.ts";
import { updateGameSave } from "./functions/createGameSave.ts";

k.setCursor("none");
k.setLayers([
	"microgame",
	"game",
	"transition",
	"cursor",
], "game");

// since GLOBAL_STATE was imported this exists
k.setVolume(GLOBAL_STATE.gameSave.masterVolume);
// these are for global sounds, for microgame sounds check microact
createGlobalChannels();

k.onLoad(() => {
	if (GLOBAL_STATE.gameSave.firstTime) {
		GLOBAL_STATE.gameSave.firstTime = false;
		updateGameSave();
	}

	if (import.meta.env.DEV) k.go(import.meta.env.INITIAL_SCENE == "null" ? "ready" : import.meta.env.INITIAL_SCENE);
	else k.go("ready");
	k.createCursor();
});
