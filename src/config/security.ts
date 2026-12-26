import { FileLock, MousePointerClick, RefreshCw, ScanSearch, Trash, WifiOff } from "@lucide/astro";

export const guarantees = [
  { id: "confirmation", icon: MousePointerClick },
  { id: "trash", icon: Trash },
  { id: "verification", icon: ScanSearch },
  { id: "sharedFiles", icon: FileLock },
  { id: "updates", icon: RefreshCw },
  { id: "privacy", icon: WifiOff },
] as const;

export type GuaranteeId = (typeof guarantees)[number]["id"];
