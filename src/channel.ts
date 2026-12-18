import PKAPLAYCtx from "../microgames/src/core/types/pluggedKaplay.ts";

// TODO: figure out how to do this

export function createMasterChannel(k: PKAPLAYCtx) {
	return k.createChannel("master");
}

export function createSFXChannel(k: PKAPLAYCtx) {
	return k.createChannel("sfx");
}

export function createMusicChannel(k: PKAPLAYCtx) {
	return k.createChannel("music");
}
