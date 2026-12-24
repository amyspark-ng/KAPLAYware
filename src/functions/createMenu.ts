import { AreaComp, Comp, GameObj } from "kaplay";
import k from "../kaplay.ts";
import { scrollIndex } from "../../microgames/src/utils.ts";

interface ButtonComp extends Comp {
	idx: number;
	deselect: () => void;
	select: () => void;
	accept: () => void;
}

type MenuButton = GameObj<
	AreaComp | ButtonComp
>;

/**
 * Gets basic mouse + keyboard behaviour working
 * @param initialidx
 * @param direction
 * @returns get/set idx, pushButton
 */
export function createMenu(defaultIdx = 0 as number | undefined, direction: "x" | "y" = "y") {
	let doHideBehaviour = true;
	let idx = defaultIdx as number | undefined;
	let lastIndexBeforeUnhover = undefined as any as number | undefined;
	let buttons = [] as MenuButton[];
	const menuParent = k.add([k.timer()]);

	const getSelected = () => buttons[idx as number];

	menuParent.onUpdate(() => {
		if (k.getLastInputDeviceType() == "mouse") {
			if (doHideBehaviour) k.getGameCursor().hide = false;
			if (!buttons.some((button) => button.isHovering() && idx != undefined)) {
				const selected = getSelected();
				if (selected != undefined) selected.deselect();
				idx = undefined;
			}
			else {
				getSelected().deselect();
				const hovered = buttons.find((button) => button.isHovering());
				if (hovered == undefined) return;
				idx = buttons.indexOf(hovered);
				lastIndexBeforeUnhover = idx;
				hovered?.select();
			}
		}
		else {
			if (doHideBehaviour) k.getGameCursor().hide = true;

			if (idx == undefined && lastIndexBeforeUnhover != undefined) {
				idx = lastIndexBeforeUnhover;
				getSelected().select();
			}
		}
	});

	menuParent.onButtonPress(direction == "y" ? "up" : "left", () => {
		if (idx == undefined) idx = lastIndexBeforeUnhover ?? defaultIdx as number;
		getSelected()?.deselect();
		idx = scrollIndex(idx, -1, buttons.length);
		getSelected()?.select();
	});

	menuParent.onButtonPress(direction == "y" ? "down" : "right", () => {
		if (idx == undefined) idx = lastIndexBeforeUnhover ?? defaultIdx as number;
		getSelected()?.deselect();
		idx = scrollIndex(idx, 1, buttons.length);
		getSelected()?.select();
	});

	menuParent.onButtonPress("accept", () => {
		if (idx == undefined) return;

		if (k.getLastInputDeviceType() == "mouse") {
			if (getSelected().isHovering()) getSelected().accept();
		}
		else {
			getSelected().accept();
		}
	});

	return {
		set doHideBehaviour(v) {
			doHideBehaviour = v;
		},

		get doHideBehaviour() {
			return doHideBehaviour;
		},

		get menuParent() {
			return menuParent;
		},

		get idx() {
			return idx;
		},
		set idx(val: number | undefined) {
			getSelected().deselect();
			idx = val;
			if (val == undefined) return;
			getSelected().select();
		},
		buttonComp(idx = 0, deselect: () => void, select: () => void, accept: () => void): ButtonComp {
			return {
				idx,
				deselect,
				select,
				accept,
			};
		},
		pushButton(button: MenuButton) {
			buttons.push(button);

			// you bet i did
			button.onHover(() => {
				getSelected()?.deselect();
				idx = button.idx;
				lastIndexBeforeUnhover = idx;
				button.select();
				k.getGameCursor().setSprite("pointer");
			});

			// don't put buttons too together because when hovering a new one, unhovering will run after and undefine idx
			button.onHoverEnd(() => {
				idx = undefined;
				button.deselect();
				k.getGameCursor().setSprite("cursor");
			});

			if (k.getLastInputDeviceType() != "mouse" && idx != undefined) {
				if (getSelected() == button) button.select();
			}
		},
	};
}
