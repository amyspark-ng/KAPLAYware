import GLOBAL_STATE from "../globalstate.ts";
import k from "../kaplay.ts";

export type GameSave = {
	version: string;
	masterVolume: number;
	sfxVolume: number;
	musicVolume: number;
	inputsEnabled: string[];
	stats: Record<string, {
		timesPlayed: number;
	}>;
};

/**
 * Returns the existing game save, if doesn't exist create it
 * @returns The data
 */
export function getGameSave(): GameSave {
	return k.getData("amyspark-ng-KAPLAYWARE-save", {
		firstTime: true,
		version: "1.0.0",
		masterVolume: 1,
		sfxVolume: 1,
		musicVolume: 1,
		inputsEnabled: ["arrowkeys", "space", "arrowkeys + space", "mouse", "keyboard", "all"],
		stats: {},
	}) as GameSave;
}

/**
 * Sends the current object of gameSave in GLOBAL_STATE to localStorage and corresponding cloud saves
 */
export function updateGameSave() {
	k.setData("amyspark-ng-KAPLAYWARE-save", GLOBAL_STATE.gameSave);
	// if newgrounds send to newgrounds
	// if wavedash send to wavedash
}
