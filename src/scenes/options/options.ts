import { getMusicChannel, getSfxChannel } from "../../functions/createChannels.ts";
import { createMenu } from "../../functions/createMenu.ts";
import GLOBAL_STATE from "../../globalsState.ts";
import k from "../../kaplay.ts";
import { updateGameSave } from "../../functions/createGameSave.ts";
import { iconsTransition } from "../../functions/iconsTransition.ts";

k.scene("options", () => {
	k.setBackground(k.mulfok.GRAY);

	const menu = createMenu(0, "y");
	const music = getMusicChannel().playMusic("amyspark-ng:collect-music", { loop: true });

	function addSlider(name: string, pos = k.vec2(), initialValue = 1, onChange = (val: number) => {}) {
		let value = initialValue;

		const valueText = k.add([
			k.text(value.toFixed(1)),
			k.pos(pos.sub(15, 0)),
			k.scale(1),
			k.anchor("right"),
			k.outline(4),
			k.color(255, 255, 255),
		]);

		// add a parent background object
		const bg = k.add([
			k.rect(500, 40, { radius: 8 }),
			k.pos(pos),
			k.scale(1),
			k.anchor("left"),
			k.outline(4),
			k.color(255, 255, 255),
		]);

		// add the colored bar that signals the amount of value
		const content = k.add([
			k.rect(500, 40, { radius: 8 }),
			k.pos(pos),
			k.scale(1),
			k.anchor("left"),
			k.outline(4),
			k.color(k.mulfok.BLUE),
			k.area(),
		]);

		// add the button that gets dragged to control the value
		const btn = k.add([
			k.rect(25, 50, { radius: 8 }),
			// it starts at the initial position, then adds a range of 0 to bg.width using the initial value
			k.pos(pos.add(bg.width * initialValue, 0)),
			k.area(),
			k.scale(1),
			k.anchor("center"),
			k.outline(4),
			k.color(255, 255, 255),
			k.area(),
		]);

		// add the text, return this later so the user can modify it however they want
		const textName = k.add([
			k.text(name),
			k.pos(bg.pos.add(bg.width + 20, 0)),
			k.scale(1),
			k.anchor("left"),
			k.outline(4),
			k.color(255, 255, 255),
		]);

		// every frame will check the state of the dragging
		let dragging = false;
		btn.onUpdate(() => {
			// if the btn is clicked, the dragging will start and if you release while dragging, it'll stop
			if (btn.isClicked()) dragging = true;
			else if (dragging && k.isMouseReleased()) dragging = false;

			// here we clamp and calculate the position of the button and the width of the content bar
			// these always exist in case the value gets changed through the setter
			btn.pos.x = k.clamp(btn.pos.x, bg.pos.x, bg.pos.x + bg.width);
			content.width = k.clamp(content.width, 0, bg.width);
			content.width = k.map(value, 0, 1, 0, bg.width);

			// when dragging
			if (dragging) {
				// clamp the button using the mouse's position, so it doesn't go out of the bar
				btn.pos.x = k.clamp(k.mousePos().x, bg.pos.x, bg.pos.x + bg.width);

				// calculate the new value using map
				// and check if it's different, if it is run the passed function
				let oldValue = value;
				value = k.map(btn.pos.x, bg.pos.x, bg.pos.x + bg.width, 0, 1);
				if (value != oldValue) onChange(value);
				valueText.text = value.toFixed(1);
			}
		});

		// return a few getters and setters
		return {
			// return the text object so users can use it however they like
			text: textName,
			// getter and setter for color of bar
			set color(v) {
				content.color = v;
			},
			get color() {
				return content.color;
			},
			// getter and setter for the width of the bar
			get width() {
				return bg.width;
			},
			set width(v) {
				bg.width = v;
			},
			// getter and setter for value
			set value(v) {
				value = v;
				// use lerp() to calculate the position of the button with the new value
				btn.pos.x = k.lerp(bg.pos.x, bg.pos.x + bg.width, value);
				// run the onChange() function
				onChange(v);
			},
			get value() {
				return value;
			},
		};
	}

	const sliders = [
		addSlider("MASTER", k.vec2(100, 100), GLOBAL_STATE.gameSave.masterVolume, (val) => {
			if (Math.abs(GLOBAL_STATE.gameSave.masterVolume - val) > 0.001) getSfxChannel().playSound("bomb-tick");
			GLOBAL_STATE.gameSave.masterVolume = val;
			k.setVolume(GLOBAL_STATE.gameSave.masterVolume);
		}),
		addSlider("SFX", k.vec2(100, 200), GLOBAL_STATE.gameSave.sfxVolume, (val) => {
			if (Math.abs(GLOBAL_STATE.gameSave.sfxVolume - val) > 0.001) getSfxChannel().playSound("bomb-tick");
			GLOBAL_STATE.gameSave.sfxVolume = val;
			getSfxChannel().volume = val;
		}),
		addSlider("MUSIC", k.vec2(100, 300), GLOBAL_STATE.gameSave.musicVolume, (val) => {
			if (Math.abs(GLOBAL_STATE.gameSave.musicVolume - val) > 0.001) getSfxChannel().playSound("bomb-tick");
			GLOBAL_STATE.gameSave.musicVolume = val;
			getMusicChannel().volume = val;
		}),
	];

	// @ts-ignore
	const createDummyButton = (idx = 0) => k.add([k.rect(1, 1), k.area(), menu.buttonComp(idx, () => {}, () => {}, () => {})]);
	menu.pushButton(createDummyButton(0));
	menu.pushButton(createDummyButton(1));
	menu.pushButton(createDummyButton(2));

	k.add([
		k.text("press RETURN to go back"),
		k.pos(k.center().add(0, 200)),
		k.anchor("center"),
	]);

	let transition = false;
	k.onButtonPress("return", () => {
		if (transition) return;
		transition = true;
		updateGameSave();
		iconsTransition(() => {
			k.go("menu", 3);
			music.stop();
			// bandage fix, using the media player on KAPLAYWARE makes stopped sounds play again
			// for now just clear them all, make it useless
			getMusicChannel().clearAll();
		});
	});
});
