import { crew } from "@kaplayjs/crew";
import kaplay from "kaplay";
import dragCompPlugin from "../microgames/src/core/plugins/drag.ts";
import mulfokPlug from "../microgames/src/core/plugins/mulfok.ts";
import confettiPlug from "../microgames/src/core/plugins/confetti.ts";
import modifySpritePlug from "../microgames/src/core/plugins/modifySprite.ts";
import { cursorPlug } from "../microgames/src/core/plugins/cursor.ts";
import { createButtons } from "../microgames/src/buttons.ts";

const k = kaplay({
	plugins: [crew, dragCompPlugin, mulfokPlug, confettiPlug, modifySpritePlug, cursorPlug],
	width: 800,
	height: 600,
	focus: true,
	font: "happy-o",
	buttons: createButtons(),
});

export default k;
