import k from "../../kaplay.ts";
import createMicrogameContext from "../../../microgames/src/core/functions/createContext.ts";
import { createMicroAct } from "../../../microgames/src/core/functions/MicroAct.ts";
import createMicroDirector from "../../../microgames/src/core/functions/MicroDirector.ts";
import createMicroScene from "../../../microgames/src/core/functions/MicroScene.ts";
import { setupExplosive } from "../../../microgames/src/core/objects/bomb.ts";
import Microgame from "../../../microgames/src/core/types/microgame.ts";
import GLOBAL_STATE from "../../globalstate.ts";
import { GameEvent, GameState, nextState } from "./state.ts";
import { prepTrans } from "./transitions/prep.ts";
import { winTrans } from "./transitions/win.ts";
import { loseTrans } from "./transitions/lose.ts";
import { speedTrans } from "./transitions/speedup.ts";
import { createPauseMenu } from "./pause.ts";
import { Transition } from "./transitions/createTransition.ts";
import { iconsTransition } from "../title/iconsTransition.ts";
import { AudioChannel } from "kaplay";
import { gameoverTrans } from "./transitions/gameover.ts";

k.scene("game", () => {
	k.setGravity(0);
	let state: GameState = "idle"; // starts at "idle", gets checked and goes to "prep"
	let currentGame: Microgame;
	let paused = false;

	const SIZE_SCREEN = k.vec2(246, 185).scale(1.5);

	const microScene = createMicroScene(k);
	microScene.scale = k.vec2(SIZE_SCREEN.x / k.width(), SIZE_SCREEN.y / k.height());
	microScene.gameBox.opacity = 0;

	// TODO: do PR on channels that makes it so you can destroy channels on scene change, add that on MicroAct?
	const microAct = createMicroAct(k, microScene);
	microAct.root.z = 0;

	(microAct.channel.getChannel("sfx") as AudioChannel).volume = GLOBAL_STATE.gameSave.sfxVolume;
	(microAct.channel.getChannel("music") as AudioChannel).volume = GLOBAL_STATE.gameSave.musicVolume;

	const microDirector = createMicroDirector(k, GLOBAL_STATE.existingMicrogames, 1);

	const realityBg = k.add([k.sprite("reality"), k.z(-1), k.pos(k.center()), k.anchor("center")]);
	let currentTransition: Transition;

	function dispatch(event: GameEvent) {
		state = nextState(state, event, microDirector);

		switch (state) {
			case "prep":
				currentGame = microDirector.getGameFromHat();

				// prep the game, when the transition is done, sends into state where it will finish setup
				microAct.reset();
				microDirector.resetFromLast();
				k.getGameCursor().hide = currentGame.hideCursor as boolean;
				if (typeof currentGame.bgColor == "string") microAct.root.color = k.Color.fromHex(currentGame.bgColor as string);
				else if (typeof Array.isArray(currentGame.bgColor)) microAct.root.color = k.Color.fromArray(currentGame.bgColor as [number, number, number]);
				else if (typeof currentGame.bgColor == "function") microAct.root.color = currentGame.bgColor(microAct.ctx);
				microDirector.timeLeft = currentGame.duration / microDirector.speed;
				microAct.ctx = createMicrogameContext(k, microScene, microAct, microDirector, currentGame);
				currentGame.start(microAct.ctx);
				microAct.paused = true;

				// create the transition
				currentTransition = prepTrans(microDirector, currentGame, microAct);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					dispatch({ type: "transition_done" });
					ctx.destroy();
				});

				break;

			case "playing":
				if (!currentGame.disableBomb) setupExplosive(microAct, microDirector, currentGame.duration);

				let timeOver = false;
				microAct.root.onUpdate(() => {
					if (microDirector.timeLeft > 0) {
						microDirector.timeLeft = Math.max(0, microDirector.timeLeft - microAct.ctx.dt());
					}

					if (microDirector.timeLeft <= 0 && !timeOver) {
						microDirector.timeoutKEvent.trigger();
						timeOver = true;
					}
				});

				// have to recreate always because microDirector.reset() clears finishKEvent
				microDirector.onFinish((result) => {
					microAct.paused = true;
					microAct.channel.clearAll(); // get rid of all sounds
					realityBg.frame = k.randi(0, 5); // change background
					dispatch({ type: "microgame_done", result });
				});

				break;

			case "win":
				microDirector.win();
				// create the transition
				currentTransition = winTrans(microDirector, microAct);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "lose":
				microDirector.lose();
				// create the transition
				currentTransition = loseTrans(microDirector, microAct);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "speedup":
				microDirector.speedUp();

				currentTransition = speedTrans(microDirector, microAct);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "gameover":
				let transition = false;
				currentTransition = gameoverTrans(microDirector, microAct, () => k.go("game"), () => {
					if (transition) return;
					transition = true;
					iconsTransition(() => {
						k.go("menu");
					});
				});
				break;
		}
	}

	dispatch({ type: "start" });

	let pauseMenu: ReturnType<typeof createPauseMenu>;
	k.onButtonPress("return", () => {
		if (microDirector.lives == 0) return;
		paused = !paused;

		if (state == "playing") microAct.paused = paused;
		else currentTransition.paused = paused;

		const resume = () => {
			k.getGameCursor().hide = currentGame.hideCursor as boolean;

			// resume destroys it from the inside
			paused = false;
			pauseMenu.menuParent.destroy();
			if (state == "playing") microAct.paused = paused;
			else currentTransition.paused = paused;
		};

		let transition = false;
		if (paused == true) {
			k.getGameCursor().hide = k.getLastInputDeviceType() == "mouse";
			pauseMenu = createPauseMenu(() => {
				resume();
			}, () => {
				if (transition) return;
				transition = true;
				iconsTransition(() => {
					k.go("menu", 0);
				});
			});
			pauseMenu.idx = undefined;
		}
		else resume();
	});
});
