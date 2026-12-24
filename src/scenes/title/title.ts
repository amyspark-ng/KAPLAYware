import k from "../../kaplay.ts";
import { iconsTransition } from "../../functions/iconsTransition.ts";
import GLOBAL_STATE from "../../globalsState.ts";
import { getCurrentGameSave, updateGameSave } from "../../functions/createGameSave.ts";

k.scene("title", () => {
	const BGs = ["#8465ec", "#873e84", "#c97373", "#5ba675"];
	const tileSize = 90;
	const tilesSpeed = 60; // px per second
	let tilesOffset = 0; // current offset over time

	// Loops BGs[] smoothly using lerp and modulo (%) to wrap from last to first
	// over time, used in onDraw()
	function lerpBackgroundColor(BGs: string[], speed = 0.3) {
		const t = k.time() * speed;
		const i = Math.floor(t) % BGs.length;
		k.setBackground(
			k.lerp(
				k.rgb(BGs[i]),
				k.rgb(BGs[(i + 1) % BGs.length]),
				t % 1, // normalized progress between each color index
			),
		);
	}

	// Draws background pattern, used in onDraw()
	function drawPattern() {
		// Create rows/cols slightly larger than screen for seamless pattern scrolling
		for (let y = -tileSize; y < Math.ceil(k.height() / tileSize) + 2; y++) {
			for (let x = -tileSize; x < Math.ceil(k.width() / tileSize) + 2; x++) {
				// Draw tile only in even cells
				if ((x + y) % 2 == 0) {
					k.drawSprite({
						sprite: "@bean",
						anchor: "center",
						height: tileSize,
						// Set pos of tile in grid cell of tileSize
						// Apply offset, wrapped to [0, tileSize] using modulo (%)
						pos: k.vec2(
							x * tileSize - (tilesOffset % tileSize), // negative scrolls left
							y * tileSize + (tilesOffset % tileSize), // positive scrolls down
						),
						color: k.BLACK,
						opacity: 0.1,
					});
				}
			}
		}
	}

	k.onDraw(() => {
		lerpBackgroundColor(BGs);

		// Update tiles offset each frame before drawing the pattern
		// Modulo (%) wraps tileOffset to be between 0 and tileSize,
		// instead of increasing number yet keeping smooth loop
		tilesOffset = (tilesOffset + tilesSpeed * k.dt()) % tileSize;
		drawPattern();
	});

	const logo = k.add([
		k.sprite("logo", { width: Math.min(600, k.width() - 60) }),
		k.pos(k.center().sub(0, 45)),
		k.anchor("center"),
		k.scale(1),
		k.rotate(0),
		k.animate({ relative: true }),
	]);

	// Animate properties easily thanks to animate() comp
	logo.animate("pos", [k.vec2(0, -50), k.vec2(0), k.vec2(0, -50)], {
		duration: 5,
		easing: k.easings.easeInOutQuad,
	});
	logo.animate("scale", [k.vec2(1), k.vec2(1.1), k.vec2(1)], {
		duration: 2.5,
		easing: k.easings.easeInOutQuad,
	});
	logo.animate("angle", [2, -2], {
		duration: 1.25,
		direction: "ping-pong",
		easing: k.easings.easeInOutQuad,
	});
	logo.animation.seek(2.5); // starts at the bottom and 0 angle

	k.add([
		k.text("Press ACCEPT to start"),
		k.anchor("center"),
		k.pos(k.center().add(0, 80)),
		k.scale(0.75),
	]);

	let transition = false;
	k.onButtonPress("accept", () => {
		if (transition) return;
		transition = true;
		iconsTransition(() => {
			k.go("menu");
		});
	});

	// check for version
	if (getCurrentGameSave().version != import.meta.env.VERSION) {
		// show changelog? cool!
	}
});
