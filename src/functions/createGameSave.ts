import GLOBAL_STATE from "../globalsState.ts";
import k from "../kaplay.ts";

export type GameSave = {
	firstTime: boolean;
	version: string;
	masterVolume: number;
	sfxVolume: number;
	musicVolume: number;
	inputsEnabled: string[];
	unlockedCrew: string[];
	unlockedMicrogames: string[];
	stats: Record<string, {
		timesPlayed: number;
	}>;
};

export function getNewSave(): GameSave {
	return {
		firstTime: true,
		version: "1.0.0",
		masterVolume: 1,
		sfxVolume: 1,
		musicVolume: 1,
		inputsEnabled: ["arrowkeys", "space", "arrowkeys + space", "mouse", "keyboard", "all"],
		unlockedCrew: ["bean", "mark", "ghosty"], // TODO: do the picking of the base ones
		unlockedMicrogames: ["amyspark-ng:swat"],
		stats: {},
	};
}

/**
 * Returns the existing game save, if doesn't exist create it
 * @returns The data
 */
export function getCurrentGameSave(): GameSave {
	const newSave = getNewSave();
	let data = k.getData("amyspark-ng-KAPLAYWARE-save", newSave) as GameSave;

	// goes through all the keys of an object and checks if they're an object
	// if they are, go through and check all of them and define them if they're not
	const isPlainObject = (val: any) => typeof val === "object" && val !== null && !Array.isArray(val);

	function applyDefaults(obj: any) {
		for (const [key, defaultValue] of Object.entries(newSave)) {
			const currentValue = obj[key];

			if (currentValue === undefined) {
				obj[key] = isPlainObject(defaultValue)
					? structuredClone(defaultValue)
					: defaultValue;
			}
			else if (isPlainObject(currentValue) && isPlainObject(defaultValue)) {
				applyDefaults(currentValue);
			}
		}

		return obj;
	}

	data = applyDefaults(data);
	return data as GameSave;
}

/**
 * Sends the current object of gameSave in GLOBAL_STATE to localStorage and corresponding cloud saves
 */
export function updateGameSave() {
	k.setData("amyspark-ng-KAPLAYWARE-save", GLOBAL_STATE.gameSave);
	// if newgrounds send to newgrounds
	// if wavedash send to wavedash
}
