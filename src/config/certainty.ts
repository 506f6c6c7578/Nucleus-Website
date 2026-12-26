export const certaintyLevels = [
  { id: "certain", score: 100, files: 4, isSelected: true },
  { id: "probable", score: 70, files: 2, isSelected: true },
  { id: "uncertain", score: 40, files: 1, isSelected: false },
] as const;

export type CertaintyId = (typeof certaintyLevels)[number]["id"];
