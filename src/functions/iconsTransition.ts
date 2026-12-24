import k from "../kaplay.ts";
import GLOBAL_STATE from "../globalsState.ts";
import { GameObj } from "kaplay";
import { getGameKey } from "../../microgames/src/utils.ts";

export const DEFAULT_CREW = [
	"bean",
	"mark",
	"bag",
	"kat",
	"money_bag",
	"sukomi",
	"bobo",
	"ghosty",
	"beantle",
	"karat",
	"skuller",
	"tga",
];

export function iconsTransition(onCover = () => {}, allowedSprites?: string[]) {
	const UNLOCKED_ONES = [...GLOBAL_STATE.gameSave.unlockedCrew.map((crew) => "@" + crew), ...GLOBAL_STATE.gameSave.unlockedMicrogames.map((game) => `${game}-icon`)];
	const ALL_CREW = DEFAULT_CREW.map((crew) => "@" + crew);
	const ALL_MICROGAMES = GLOBAL_STATE.existingMicrogames.map((game) => `${getGameKey(game)}-icon`);
	const ALL_OF_THEM = [...ALL_CREW, ...ALL_MICROGAMES];
	if (allowedSprites == undefined) allowedSprites = [...ALL_OF_THEM];

	k.setGravity(5000);

	k.get("trans").forEach((t) => t.destroy());

	// hah
	const transParent = k.add([k.layer("transition"), k.stay(), k.timer(), "trans"]);

	const leftWall = transParent.add([
		k.rect(200, k.height() * 3),
		k.pos(0, k.center().y),
		k.anchor("right"),
		k.area(),
		k.body({ isStatic: true, gravityScale: 0 }),
	]);

	const rightWall = transParent.add([
		k.rect(200, k.height() * 3),
		k.pos(k.width(), k.center().y),
		k.anchor("left"),
		k.area(),
		k.body({ isStatic: true, gravityScale: 0 }),
	]);

	const floor = transParent.add([
		k.rect(k.width(), 200),
		k.pos(k.center().x, k.height()),
		k.anchor("top"),
		k.area(),
		k.body({ isStatic: true, gravityScale: 0 }),
	]);

	const spawnTime = 1.2;
	const total = 60;

	let spriteList = [...allowedSprites];

	let icons = [] as GameObj[];
	let dropped = false;

	const loopEv = transParent.loop(spawnTime / 60, () => {
		if (icons.length >= total) {
			loopEv.cancel();

			const bg = transParent.add([
				k.rect(k.width(), k.height()),
				k.color(),
				k.opacity(),
				k.z(0),
			]);

			bg.onUpdate(() => {
				bg.color = k.hsl2rgb((k.time() * 0.2 * 0.1) % 1, 0.7, 0.8);
			});

			bg.fadeIn(0.25).onEnd(() => {
				onCover();
			});

			function dropThem() {
				floor.destroy();
				dropped = true;

				for (const icon of icons) {
					icon.asleep = false;
					icon.isStatic = false;
					icon.gravityScale = k.rand(0.5, 1);
					icon.area.scale = k.vec2(0);
					icon.area.collisionIgnore = ["*"];
				}

				bg.fadeOut(0.25).onEnd(() => {
					bg.destroy();
				});

				transParent.wait(2, () => {
					transParent.destroy();
				});
			}

			transParent.wait(1, () => dropThem());

			return;
		}

		if (spriteList.length == 0) spriteList = [...allowedSprites];
		const sprite = k.choose(spriteList);
		spriteList.splice(spriteList.indexOf(sprite), 1);

		const icon = transParent.add([
			k.sprite(sprite),
			k.pos(k.center().x + k.rand(-300, 300), -80),
			k.scale(icons.length < 10 || icons.length > 50 ? 3.75 : 3.65),
			k.anchor("center"),
			k.area({ scale: icons.length < 10 ? 0.4 : 0.45, shape: new k.Circle(k.vec2(0), 32) }),
			k.body(),
			k.z(1),
			k.rotate(k.rand(0, 360)),
			"icon",
			{
				asleep: false,
				spin: 0,
				time: 0,
			},
		]);

		icons.push(icon);
	});

	transParent.onUpdate(() => {
		for (const icon of icons) {
			// if the icon is asleep don't move it
			if (icon.asleep) {
				icon.vel.x = k.lerp(icon.vel.x, 0, 0.25);
				icon.vel.y = k.lerp(icon.vel.y, 0, 0.25);
				continue; // makes it so everything continues
			}

			if (!dropped) {
				icon.time += k.dt();
				if (icon.time > 0.75) {
					icon.asleep = true;
					icon.gravityScale = 0;
					icon.isStatic = true;
					continue;
				}
			}

			icon.spin *= 1 - 0.3 * k.dt(); // slow air drag on the rotation
			icon.angle += icon.spin * k.dt();
		}
	});
}
