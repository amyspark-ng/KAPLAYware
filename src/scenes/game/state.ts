import { MicroDirector } from "../../../microgames/src/core/functions/MicroDirector.ts";

/** All the states the game scene goes through, answers what part of the cycle is the scene in */
export type GameState = "idle" | "prep" | "playing" | "win" | "lose" | "speedup" | "gameover";

/** all the events that can be triggered on the, it answers what just happened */
export type GameEvent =
	| { type: "start"; }
	| { type: "microgame_done"; result: "win" | "lose"; }
	| { type: "transition_done"; };

/** gets what the next state of the game is considering both state and event */
export function nextState(
	state: GameState,
	event: GameEvent,
	microDirector: MicroDirector,
): GameState {
	switch (state) {
		case "idle":
			if (event.type === "start") {
				return "prep";
			}
			break;

		case "prep":
			if (event.type === "transition_done") {
				return "playing";
			}
			break;

		case "playing":
			if (event.type === "microgame_done") {
				return event.result === "win"
					? "win"
					: "lose";
			}
			break;

		case "win":
			if (event.type === "transition_done") {
				return microDirector.shouldSpeedUp
					? "speedup"
					: "prep";
			}
			break;

		case "speedup":
			if (event.type === "transition_done") {
				return "prep";
			}
			break;

		case "lose":
			if (event.type === "transition_done") {
				return microDirector.lives <= 0
					? "gameover"
					// TODO: move to a check in microdirector
					: microDirector.shouldSpeedUp
					? "speedup"
					: "prep";
			}
			break;
	}

	return state;
}
