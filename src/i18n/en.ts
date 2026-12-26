import type { fr } from "@/i18n/fr";

export const en: typeof fr = {
  languageName: "English version",
  ogLocale: "en_US",
  a11y: {
    skipToContent: "Skip to content",
    mainNavigation: "Main navigation",
    menu: "Menu",
    pauseAnimations: "Pause animations",
    resumeAnimations: "Resume animations",
    home: "Home",
  },
  home: {
    title: "Nucleus | Cleanly uninstall apps on your Mac",
    description:
      "Free, open source macOS app: uninstall applications along with their leftover files, free up space, manage Homebrew and check your Mac's security.",
  },
  hero: {
    titleLines: ["Your apps leave.", "So do their files."],
    intro:
      "Moving an application to the Trash leaves caches, settings and startup programs behind. Nucleus finds them, explains why each one is listed and lets you decide.",
    download: "Download for Mac",
    sourceCode: "Source code",
    requirements: "Free and open source. macOS 14 or later, Apple Silicon. In English and French.",
    screenshot:
      "The Nucleus uninstaller: an application's leftover files, ranked by confidence level",
  },
  navigation: {
    features: "Features",
    security: "Safety",
    installation: "Installation",
    faq: "FAQ",
  },
  certainty: {
    title: "Every file has to prove its link",
    description:
      "A folder name is not enough: two applications can share a developer or a simple word. Nucleus therefore ranks each file by the evidence it finds.",
    diagram:
      "An application at the center with its files in orbit: certain links are the closest, uncertain links are the farthest",
    selected: "Selected by default",
    unselected: "Never selected by default",
    levels: {
      certain: {
        title: "Certain",
        description:
          "The application's exact identifier, an embedded component or a path declared by Homebrew.",
      },
      probable: {
        title: "Probable",
        description: "The application's exact name, or a component shared by its developer's apps.",
      },
      uncertain: {
        title: "For you to check",
        description: "A mere link to the same developer. The decision is yours.",
      },
    },
  },
  features: {
    title: "All your Mac maintenance in one place",
    description:
      "A single native application, with no subscription. The command line remains an option.",
    groups: {
      storage: {
        title: "Disk space",
        description: "See what takes up space, then get it back without losing anything useful.",
        screenshot:
          "The project dependencies Nucleus can clean, with their size and the date the project was last modified",
      },
      system: {
        title: "System and network",
        description: "Take back control of what launches, installs itself and connects.",
        screenshot:
          "The programs using a port, with a button to stop them and those of macOS protected",
      },
      homebrew: {
        title: "Homebrew",
        description: "The macOS package manager, with a clear interface.",
        screenshot: "The Homebrew packages that depend on openssl, shown as a tree",
      },
      audit: {
        title: "Security and audit",
        description: "Know who you trust. Permissions and signatures are read, never changed.",
        screenshot: "The list of applications with their developer and signature status",
      },
    },
    items: {
      uninstaller: {
        title: "Uninstaller",
        description: "Removes an application and the files it left behind.",
      },
      orphans: {
        title: "Orphaned files",
        description: "Finds what applications you deleted long ago have left behind.",
      },
      associations: {
        title: "File associations",
        description:
          'Chooses which application opens each file type and repairs the "Open With" menu.',
      },
      startup: {
        title: "Startup items",
        description:
          "See who published what launches in the background, disable it and get notified of new items.",
      },
      extensions: {
        title: "Extensions and fonts",
        description:
          "See the modules added to Finder, Safari or the system, and the duplicate fonts.",
      },
      caches: {
        title: "Caches",
        description: "Clean the caches of your applications, Xcode, npm, pip, Cargo, Gradle or Docker.",
      },
      projects: {
        title: "Project dependencies",
        description:
          "Find the node_modules, .venv, target and .build folders that your tools can recreate.",
      },
      largeFiles: {
        title: "Large files",
        description: "Spot anything over 100 MB on the Desktop, in Downloads and in Movies.",
      },
      snapshots: {
        title: "Simulators and Time Machine",
        description:
          "Delete old Xcode simulators and the Time Machine snapshots kept on your Mac.",
      },
      network: {
        title: "Ports and connections",
        description:
          "Find the program using a port, stop it and see which servers your applications are connected to.",
      },
      spotlight: {
        title: "Spotlight",
        description: "Rebuild the index of a disk when search misses files.",
      },
      packages: {
        title: "Packages and casks",
        description: "Install, update and uninstall in a few clicks.",
      },
      dependencies: {
        title: "Dependencies",
        description: "Understand why a package is installed and what needs it.",
      },
      services: {
        title: "Services and taps",
        description: "Start and stop services, and manage third-party repositories.",
      },
      profiles: {
        title: "Profiles",
        description: "Export a Brewfile and get your software back on another Mac.",
      },
      privacy: {
        title: "Privacy",
        description: "Which applications can access the disk, the screen or the keyboard?",
      },
      signatures: {
        title: "Signatures",
        description: "Identify an application's developer and detect any modification.",
      },
      quarantine: {
        title: "History and quarantine",
        description: "Restore a deletion and find out where a download came from.",
      },
      monitoring: {
        title: "In the menu bar",
        description:
          "Offers a cleanup when you delete an application, and reminds you of inactive projects once a week at most.",
      },
      terminal: {
        title: "In the terminal",
        description:
          "The nucleus command scans and cleans your Mac, with the same protections as the application.",
      },
      languages: {
        title: "In English and French",
        description:
          "The application, the command and the release notes follow the language of your Mac, or the one you choose.",
      },
    },
  },
  security: {
    title: "Better to miss a file than to delete one too many",
    description:
      "A tool that deletes files has to earn your trust. These are the rules Nucleus sets for itself.",
    guarantees: {
      confirmation: {
        title: "You decide",
        description:
          "Nothing is deleted without your approval. A simulation mode shows the result without changing anything.",
      },
      trash: {
        title: "Trash first",
        description:
          "Your files are moved there and can be restored from the history until it is emptied.",
      },
      verification: {
        title: "Two checks",
        description:
          "Each path is checked during the scan, then again right before the action. If it has changed, the deletion is refused.",
      },
      sharedFiles: {
        title: "Shared files protected",
        description: "A file used by another application is locked or hidden.",
      },
      updates: {
        title: "Signed updates",
        description: "A modified version is rejected before it is even opened.",
      },
      privacy: {
        title: "No data collected",
        description:
          "No account, no statistics. Nucleus contacts GitHub for its updates, and your DNS server if you show the domains of connections.",
      },
    },
    exception:
      "A few exceptions: what Homebrew and Docker clean up, simulators and Time Machine snapshots are permanently deleted. Nucleus warns you first.",
  },
  installation: {
    title: "Installed in a minute",
    description:
      "Nucleus is not notarized by Apple, which requires a paid developer account. macOS will therefore ask you to confirm the first launch.",
    steps: [
      { title: "Download", description: "Get the .dmg file of the latest version on GitHub." },
      { title: "Drag", description: "Open it, then drop Nucleus into the Applications folder." },
      { title: "Open", description: "Launch Nucleus once. macOS blocks it, which is expected." },
      {
        title: "Allow",
        description: 'In System Settings > Privacy & Security, click "Open Anyway".',
      },
    ],
    download: "Download the latest version",
    releases: "See what's new",
  },
  faq: {
    title: "Frequently asked questions",
    items: [
      {
        question: "Is Nucleus really free?",
        answer:
          "Yes, with no paid version and no ads. Its code is public under the MIT license: anyone can read, check and modify it.",
      },
      {
        question: "Which languages is the application available in?",
        answer:
          "English and French. Nucleus follows the language of your Mac, and you can choose another one in its settings. If your Mac uses another language, the application is displayed in English.",
      },
      {
        question: "Can I recover a file deleted by mistake?",
        answer:
          "Yes, as long as the Trash has not been emptied. The history keeps a record of every deletion and puts the files back in place. However, what Homebrew and Docker clean up, simulators and Time Machine snapshots are permanently deleted.",
      },
      {
        question: "Can Nucleus delete my code?",
        answer:
          "In your projects, it only offers the node_modules, .venv, target and .build folders. There must be a lockfile to recreate them, and Git must not track them. Nothing is selected by default, and everything goes through the Trash.",
      },
      {
        question: "Why does macOS block the first launch?",
        answer:
          "Because the application is not notarized by Apple, a service reserved for paid developer accounts. You allow Nucleus once, in System Settings. Updates are then verified with Nucleus's own signature.",
      },
      {
        question: "Do I have to give it Full Disk Access?",
        answer:
          "No, every permission is optional. This one is used to clean application containers and to read the permissions you have granted. Without it, everything else works normally.",
      },
      {
        question: "Do I need Homebrew, Docker or Xcode?",
        answer: "No. If they are missing, only their features are unavailable.",
      },
      {
        question: "Does Nucleus run on an Intel Mac?",
        answer: "No. It requires an Apple Silicon Mac (M1 or later) with macOS 14 or later.",
      },
    ],
  },
  closing: {
    title: "Ready to clean up?",
    description: "Start with a simulation: you will see everything without deleting anything.",
  },
  notFound: {
    metaTitle: "Page not found | Nucleus",
    title: "No leftover files here",
    description: "This page does not exist or has moved.",
    action: "Back to home",
  },
  updatedAt: "Updated:",
  footer: {
    releases: "Release notes",
    issues: "Report a problem",
    sourceCode: "Website code",
    legal: "Legal notice",
  },
};
