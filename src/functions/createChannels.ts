import { AudioChannel } from "kaplay";
import GLOBAL_STATE from "../globalsState.ts";
import k from "../kaplay.ts";

export function createGlobalChannels() {
	k.createChannel("music", { volume: GLOBAL_STATE.gameSave.musicVolume });
	k.createChannel("sfx", { volume: GLOBAL_STATE.gameSave.sfxVolume });
}

export function getMusicChannel(): AudioChannel {
	return k.getAudioChannel("music") as AudioChannel;
}

export function getSfxChannel(): AudioChannel {
	return k.getAudioChannel("sfx") as AudioChannel;
}
