export type GameSave = {
	inputsEnabled: string[];
	stats: Record<string, {
		timesPlayed: number;
	}>;
};
