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
import { gameoverTrans } from "./transitions/gameover.ts";
import { createPauseScreen } from "./pause.ts";
import { Transition } from "./transitions/createTransition.ts";

k.scene("game", () => {
	k.setGravity(0);
	let state: GameState = "idle"; // starts at "idle", gets checked and goes to "prep"
	let currentGame: Microgame;

	const microScene = createMicroScene(k);
	const microAct = createMicroAct(k, microScene);
	const microDirector = createMicroDirector(k, GLOBAL_STATE.microgames, 1);
	const pauseScreen = createPauseScreen(microAct);
	let currentTransition: Transition;

	// TODO: add the input prompt, add keyboard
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
				currentTransition = prepTrans(microDirector, currentGame);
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
					dispatch({ type: "microgame_done", result });
				});

				break;

			case "win":
				microDirector.win();
				// create the transition
				currentTransition = winTrans(microDirector);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "lose":
				microDirector.lose();
				// create the transition
				currentTransition = loseTrans(microDirector);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "speedup":
				microDirector.speedUp();

				currentTransition = speedTrans(microDirector);
				currentTransition.onEnd((ctx) => {
					microAct.paused = false;
					ctx.destroy();
					dispatch({ type: "transition_done" });
				});

				break;

			case "gameover":
				currentTransition = gameoverTrans(microDirector, () => k.go("game"), () => k.go("menu"));
				break;
		}
	}

	dispatch({ type: "start" });

	k.onButtonPress("return", () => {
		if (microDirector.lives == 0) return;
		pauseScreen.active = !pauseScreen.active;
		if (state == "playing") microAct.paused = pauseScreen.active;
		else currentTransition.paused = pauseScreen.active;

		pauseScreen.resume = () => {
			if (state == "playing") microAct.paused = pauseScreen.active;
			else currentTransition.paused = pauseScreen.active;
		};

		pauseScreen.exit = () => {
			k.go("menu");
		};
	});
});
