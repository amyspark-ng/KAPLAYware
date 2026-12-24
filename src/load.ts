import GLOBAL_STATE from "./globalsState.ts";
import k from "./kaplay.ts";
import Microgame from "../microgames/src/core/types/microgame.ts";
import { createAuthorsLoader, fetchAuthors } from "../microgames/src/core/functions/fetchAuthors.ts";
import { createMicrogameLoader, fetchMicrogame } from "../microgames/src/core/functions/fetchMicrogame.ts";
import { Author } from "../microgames/src/core/types/author.ts";
import { loadMicrogame, loadMicrogameIcon } from "../microgames/src/core/functions/loadMicrogame.ts";
import { getGameKey } from "../microgames/src/utils.ts";
import { set_IS_TESTER } from "../microgames/src/paths.ts";
import { DEFAULT_CREW } from "./functions/iconsTransition.ts";

// set the IS_TESTER so it loads as PROD
set_IS_TESTER(false);

// # LOADING THE ASSETS#
k.loadRoot("./"); // A good idea for Itch.io publishing later

// # LOADING CURSOR #
k.loadCursor("sprites/cursors.png");

k.loadFont("happy", "fonts/Happy.ttf", {
	filter: "nearest",
	size: 37,
});

k.loadFont("happy-o", "fonts/Happy.ttf", {
	outline: { width: 4, color: k.mulfok.VOID_VIOLET },
	filter: "nearest",
	size: 45,
});

k.loadFont("lambdao", "fonts/Lambda-Regular.ttf", {
	outline: 5,
	filter: "linear",
});

k.loadFont("lambda", "fonts/Lambda-Regular.ttf", {
	filter: "linear",
});

DEFAULT_CREW.forEach((crew) => k.loadCrew("sprite", crew as any, `@${crew}`));

k.loadSprite("reality", "sprites/realitysheet.png", {
	sliceX: 6,
	sliceY: 1,
});

// bomb
k.loadSprite("bomb", "sprites/bomb/bomb.png");
k.loadSprite("bomb-cord-start", "sprites/bomb/cord-start.png");
k.loadSprite("bomb-cord", "sprites/bomb/cord.png");
k.loadSprite("bomb-fuse", "sprites/bomb/fuse.png");
k.loadSprite("bomb-cord-tip", "sprites/bomb/cord-tip.png", {
	sliceX: 7,
	sliceY: 1,
	anims: {
		"a": {
			from: 0,
			to: 6,
			speed: 25,
		},
	},
});
k.loadSprite("console", "sprites/console/console.png");
k.loadSprite("clock", "sprites/clock.png");
k.loadSprite("logo", "sprites/logo.png");
k.loadSprite("inputpromptcircle", "sprites/inputprompts/circle.png");
k.loadSpriteAtlas("sprites/inputprompts/inputprompts.png", {
	"arrowkeys": {
		"x": 0,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
	"keysspace": {
		"x": 208,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
	"mouse": {
		"x": 416,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
	"space": {
		"x": 624,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
	"keyboard": {
		"x": 832,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
	"all": {
		"x": 1040,
		"y": 0,
		"sliceX": 1,
		"sliceY": 1,
		"width": 208,
		"height": 224,
	},
});

k.loadSound("bomb-tick", "sounds/bomb/tick.ogg");
k.loadSound("bomb-explosion", "sounds/bomb/explosion.ogg");
k.loadSound("bomb-extinguish", "sounds/bomb/extinguish.ogg");
k.loadSound("bomb-flower", "sounds/bomb/flower.ogg");
k.loadSound("bomb-sizzling", "sounds/bomb/sizzling.ogg");

k.loadMusic("jingle-prep", "sounds/jingles/prep.ogg");
k.loadMusic("jingle-win", "sounds/jingles/win.ogg");
k.loadMusic("jingle-lose", "sounds/jingles/loss.ogg");
k.loadMusic("jingle-speed", "sounds/jingles/speedUp.ogg");

// fetch the info for every microgame (runs main.ts, NOT load()), then load only the selected one
await k.load((async () => {
	try {
		GLOBAL_STATE.authors = await fetchAuthors(createAuthorsLoader() as Record<string, Author>);

		const loaders = createMicrogameLoader();

		const results = await Promise.allSettled(
			Object.keys(loaders).map((path) => fetchMicrogame(path, loaders)),
		);

		const foundMicrogames: Microgame[] = [];
		for (const result of results) {
			if (result.status == "rejected") {
				console.error("KAPLAYWARE: failed to import a game", result.reason);
				continue;
			}
			const microgame = result.value;
			await loadMicrogameIcon(k, microgame);
			foundMicrogames.push(microgame);
		}

		// stable order, independent of which import finished first
		foundMicrogames.sort((a, b) => getGameKey(a).localeCompare(getGameKey(b)));

		// duplicate check, since keys come from the files and not from the folders
		const seen = new Set<string>();
		for (const game of foundMicrogames) {
			const key = getGameKey(game);
			if (seen.has(key)) throw new Error(`KAPLAYWARE: duplicate game key "${key}"`);
			seen.add(key);
		}

		// pushes all
		GLOBAL_STATE.existingMicrogames.push(...foundMicrogames);
		// get a list of merged of all the ones that are enabled and unlocked

		await Promise.all(foundMicrogames.map(async (microgame) => {
			const gameKey = getGameKey(microgame);
			try {
				await loadMicrogame(k, microgame);
				GLOBAL_STATE.loadedMicrogames.push(gameKey);
			}
			catch (error) {
				throw new Error(`KAPLAYWARE: Error loading microgame: ${gameKey} cause: ${error}`);
			}
		}));
	}
	catch (e) {
		console.error("KAPLAYWARE: discovery failed", e);
		throw e;
	}
})());
