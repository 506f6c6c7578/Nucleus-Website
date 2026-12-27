import {
  BadgeCheck,
  BatteryMedium,
  Boxes,
  Camera,
  Copy,
  Cpu,
  FileCog,
  Files,
  FileText,
  FolderCode,
  FolderSearch,
  Hand,
  HardDrive,
  ImageOff,
  KeyRound,
  LayoutDashboard,
  LayoutGrid,
  ListTree,
  Network,
  Package,
  PanelTop,
  Power,
  Puzzle,
  RotateCcwClock,
  Search,
  SlidersHorizontal,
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
    screenshot: "map",
    features: [
      { id: "diskMap", icon: LayoutDashboard },
      { id: "caches", icon: HardDrive },
      { id: "projects", icon: FolderCode },
      { id: "duplicates", icon: Copy },
      { id: "largeFiles", icon: Files },
      { id: "snapshots", icon: Camera },
    ],
  },
  {
    id: "system",
    screenshot: "network",
    features: [
      { id: "startup", icon: Power },
      { id: "processes", icon: Cpu },
      { id: "network", icon: Network },
      { id: "battery", icon: BatteryMedium },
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
    id: "development",
    screenshot: "environment",
    features: [
      { id: "environment", icon: SquareTerminal },
      { id: "hosts", icon: ListTree },
      { id: "keys", icon: KeyRound },
    ],
  },
  {
    id: "audit",
    screenshot: "signatures",
    features: [
      { id: "privacy", icon: Hand },
      { id: "signatures", icon: BadgeCheck },
      { id: "metadata", icon: ImageOff },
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
  { id: "personalization", icon: SlidersHorizontal },
] as const;

export type FeatureGroupId = (typeof featureGroups)[number]["id"];

export type FeatureId =
  | (typeof applicationFeatures)[number]["id"]
  | (typeof featureGroups)[number]["features"][number]["id"]
  | (typeof everydayFeatures)[number]["id"];
