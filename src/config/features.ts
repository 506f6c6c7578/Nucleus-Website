import type { ImageMetadata } from "astro";
import {
  BadgeCheck,
  Boxes,
  FileCog,
  FileText,
  FolderCode,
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
import mobileDependencies from "@/assets/screenshots/mobile/dependencies.png";
import mobileSignatures from "@/assets/screenshots/mobile/signatures.png";
import mobileStorage from "@/assets/screenshots/mobile/storage.png";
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
    mobileScreenshot: mobileStorage,
    features: [
      { id: "startup", icon: Power },
      { id: "extensions", icon: Puzzle },
      { id: "caches", icon: HardDrive },
      { id: "projects", icon: FolderCode },
    ],
  },
  {
    id: "homebrew",
    screenshot: dependencies,
    mobileScreenshot: mobileDependencies,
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
    mobileScreenshot: mobileSignatures,
    features: [
      { id: "privacy", icon: Hand },
      { id: "signatures", icon: BadgeCheck },
      { id: "quarantine", icon: RotateCcwClock },
    ],
  },
] as const satisfies {
  id: string;
  screenshot: ImageMetadata;
  mobileScreenshot: ImageMetadata;
  features: { id: string; icon: typeof Power }[];
}[];

export type FeatureGroupId = (typeof featureGroups)[number]["id"];

export type FeatureId =
  | (typeof applicationFeatures)[number]["id"]
  | (typeof featureGroups)[number]["features"][number]["id"];
