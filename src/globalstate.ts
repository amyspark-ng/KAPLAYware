import { Author } from "../microgames/src/core/types/author.ts";
import Microgame from "../microgames/src/core/types/microgame.ts";
import { getGameSave } from "./types/gamesave.ts";

export const GLOBAL_STATE = {
	/**
	 * The current version of the game
	 */
	version: "1.0.0" as string,
	/**
	 * Game keys of all the microgames that are loaded
	 */
	loadedMicrogames: [] as string[],
	/**
	 * All of the games that exist, they're not necessarily loaded
	 */
	microgames: [] as Microgame[],
	/**
	 * Information about the authors
	 */
	authors: {} as Record<string, Author>,
	/**
	 * The game save
	 */
	gameSave: getGameSave(),
};

export default GLOBAL_STATE;
