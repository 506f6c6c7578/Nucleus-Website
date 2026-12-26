import type { ImageMetadata } from "astro";
import {
  BadgeCheck,
  Boxes,
  FileCog,
  FileText,
  FolderSearch,
  Hand,
  HardDrive,
  LayoutGrid,
  Package,
  Power,
  Puzzle,
  RotateCcwClock,
  Workflow,
} from "@lucide/astro";
import dependencies from "@/assets/screenshots/dependencies.png";
import signatures from "@/assets/screenshots/signatures.png";
import storage from "@/assets/screenshots/storage.png";

export const applicationFeatures = [
  { id: "uninstaller", icon: LayoutGrid },
  { id: "orphans", icon: FolderSearch },
  { id: "associations", icon: FileCog },
] as const;

export const featureGroups = [
  {
    id: "system",
    screenshot: storage,
    features: [
      { id: "startup", icon: Power },
      { id: "extensions", icon: Puzzle },
      { id: "caches", icon: HardDrive },
    ],
  },
  {
    id: "homebrew",
    screenshot: dependencies,
    features: [
      { id: "packages", icon: Package },
      { id: "dependencies", icon: Workflow },
      { id: "services", icon: Boxes },
      { id: "profiles", icon: FileText },
    ],
  },
  {
    id: "audit",
    screenshot: signatures,
    features: [
      { id: "privacy", icon: Hand },
      { id: "signatures", icon: BadgeCheck },
      { id: "quarantine", icon: RotateCcwClock },
    ],
  },
] as const satisfies {
  id: string;
  screenshot: ImageMetadata;
  features: { id: string; icon: typeof Power }[];
}[];

export type FeatureGroupId = (typeof featureGroups)[number]["id"];

export type FeatureId =
  | (typeof applicationFeatures)[number]["id"]
  | (typeof featureGroups)[number]["features"][number]["id"];
