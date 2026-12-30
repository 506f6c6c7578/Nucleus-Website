import {
  Activity,
  Archive,
  BadgeCheck,
  BatteryMedium,
  Boxes,
  BrainCircuit,
  ChartPie,
  ClipboardList,
  Container,
  Copy,
  Cpu,
  FileArchive,
  FileCog,
  Files,
  FileText,
  FolderCode,
  FolderGit2,
  FolderSearch,
  Gauge,
  Hand,
  HardDrive,
  ImageOff,
  Keyboard,
  KeyRound,
  Layers,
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
  ShieldCheck,
  SlidersHorizontal,
  SquareTerminal,
  TriangleAlert,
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
    id: "review",
    screenshot: "overview",
    features: [
      { id: "overview", icon: Gauge },
      { id: "protection", icon: ShieldCheck },
      { id: "compatibility", icon: Cpu },
      { id: "crashes", icon: TriangleAlert },
      { id: "diagnostics", icon: ClipboardList },
    ],
  },
  {
    id: "storage",
    screenshot: "map",
    features: [
      { id: "storageSummary", icon: ChartPie },
      { id: "diskMap", icon: LayoutDashboard },
      { id: "caches", icon: HardDrive },
      { id: "projects", icon: FolderCode },
      { id: "duplicates", icon: Copy },
      { id: "archives", icon: FileArchive },
      { id: "largeFiles", icon: Files },
      { id: "models", icon: BrainCircuit },
      { id: "versions", icon: Layers },
      { id: "backups", icon: Archive },
    ],
  },
  {
    id: "system",
    screenshot: "network",
    features: [
      { id: "startup", icon: Power },
      { id: "processes", icon: Activity },
      { id: "network", icon: Network },
      { id: "battery", icon: BatteryMedium },
      { id: "extensions", icon: Puzzle },
      { id: "spotlight", icon: Search },
      { id: "keyboardCleaning", icon: Keyboard },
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
      { id: "repositories", icon: FolderGit2 },
      { id: "containers", icon: Container },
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
