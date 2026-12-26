import {
  BadgeCheck,
  Boxes,
  Camera,
  FileCog,
  Files,
  FileText,
  FolderCode,
  FolderSearch,
  Hand,
  HardDrive,
  Languages,
  LayoutGrid,
  Network,
  Package,
  PanelTop,
  Power,
  Puzzle,
  RotateCcwClock,
  Search,
  SquareTerminal,
  Workflow,
} from "@lucide/astro";
import type { ScreenshotId } from "@/config/screenshots";

export const applicationFeatures = [
  { id: "uninstaller", icon: LayoutGrid },
  { id: "orphans", icon: FolderSearch },
  { id: "associations", icon: FileCog },
] as const;

export const featureGroups = [
  {
    id: "storage",
    screenshot: "storage",
    features: [
      { id: "caches", icon: HardDrive },
      { id: "projects", icon: FolderCode },
      { id: "largeFiles", icon: Files },
      { id: "snapshots", icon: Camera },
    ],
  },
  {
    id: "system",
    screenshot: "network",
    features: [
      { id: "network", icon: Network },
      { id: "startup", icon: Power },
      { id: "extensions", icon: Puzzle },
      { id: "spotlight", icon: Search },
    ],
  },
  {
    id: "homebrew",
    screenshot: "dependencies",
    features: [
      { id: "packages", icon: Package },
      { id: "dependencies", icon: Workflow },
      { id: "services", icon: Boxes },
      { id: "profiles", icon: FileText },
    ],
  },
  {
    id: "audit",
    screenshot: "signatures",
    features: [
      { id: "privacy", icon: Hand },
      { id: "signatures", icon: BadgeCheck },
      { id: "quarantine", icon: RotateCcwClock },
    ],
  },
] as const satisfies {
  id: string;
  screenshot: ScreenshotId;
  features: { id: string; icon: typeof Power }[];
}[];

export const everydayFeatures = [
  { id: "monitoring", icon: PanelTop },
  { id: "terminal", icon: SquareTerminal },
  { id: "languages", icon: Languages },
] as const;

export type FeatureGroupId = (typeof featureGroups)[number]["id"];

export type FeatureId =
  | (typeof applicationFeatures)[number]["id"]
  | (typeof featureGroups)[number]["features"][number]["id"]
  | (typeof everydayFeatures)[number]["id"];
