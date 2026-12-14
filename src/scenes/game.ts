import { getGameKey } from "../../microgames/src/utils.ts";
import GLOBAL_STATE from "../globalstate.ts";
import k from "../kaplay.ts";

k.scene("game", () => {
	k.debug.log(GLOBAL_STATE.microgames.map((game) => getGameKey(game)));
});
