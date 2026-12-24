import k from "../kaplay.ts";

k.onLoading((progress) => {
	k.drawRect({
		width: k.width(),
		height: k.height(),
		color: k.BLACK,
	});

	k.drawText({
		text: `LOADING ${Math.round(progress * 100)}%`,
		pos: k.center(),
		color: k.WHITE,
		anchor: "center",
		font: "lambda",
	});

	let currentlyLoading = "";
	if (progress <= 0.5) currentlyLoading = "microgames";
	else if (progress <= 0.6) currentlyLoading = "art";
	else if (progress <= 0.7) currentlyLoading = "music";
	else if (progress <= 0.8) currentlyLoading = "fun";

	k.drawText({
		text: `Loading: ${currentlyLoading}`,
		pos: k.center().add(0, 50),
		size: 30,
		color: k.WHITE,
		anchor: "center",
		font: "lambda",
	});
});
