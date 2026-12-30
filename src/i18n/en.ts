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
      review: {
        title: "Overview and protection",
        description:
          "See at a glance what deserves your attention. Facts and a link to the right page, with no grade and no needless alert.",
        screenshot:
          "The Nucleus overview: the available space, the protections, the recent activity and what to review",
      },
      storage: {
        title: "Storage",
        description: "See what takes up space, then get it back without losing anything useful.",
        screenshot:
          "The disk map: each folder is a rectangle, and the more space it takes up, the larger it is",
      },
      system: {
        title: "System and network",
        description: "Take back control of what launches, uses resources and connects.",
        screenshot:
          "The programs using a port, with a button to stop them and those of macOS protected",
      },
      homebrew: {
        title: "Homebrew",
        description: "The macOS package manager, with a clear interface.",
        screenshot: "The Homebrew packages that depend on openssl, shown as a tree",
      },
      development: {
        title: "Development",
        description: "Your working environment, finally readable.",
        screenshot:
          "The folders in PATH and the file that adds each one, with a button to remove a missing folder and a duplicate",
      },
      audit: {
        title: "Security and audit",
        description: "Know who you trust. Permissions and signatures are read, never changed.",
        screenshot: "The list of applications with their developer, their signature status and a button to open their sheet",
      },
    },
    items: {
      overview: {
        title: "Overview",
        description:
          "A home page brings together the available space, the updates, the latest operations and what to review. Ignore what you already know: it comes back if things change.",
      },
      protection: {
        title: "Mac protection",
        description:
          "Check FileVault, SIP, Gatekeeper, the firewall or updates, and open the right setting or the explanation from Apple.",
      },
      compatibility: {
        title: "Compatibility",
        description:
          "Find the software built for Intel Macs, which macOS\u00a028 will barely support anymore.",
      },
      crashes: {
        title: "Crashes",
        description: "See which applications crash, when, why and how often.",
      },
      diagnostics: {
        title: "Diagnostic report",
        description:
          "Prepare a summary without any application or file name to ask for help. You read it in full, and Nucleus does not send it.",
      },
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
          "See who published what launches in the background and when, disable it and get notified of new items.",
      },
      processes: {
        title: "Active processes",
        description:
          "Find what is using the processor, memory or disk, and stop a program that is stuck.",
      },
      battery: {
        title: "Battery and sleep",
        description:
          "Follow the wear of the battery and see which applications prevent your Mac from sleeping.",
      },
      extensions: {
        title: "Extensions and fonts",
        description:
          "See the modules added to Finder, Safari or the system, and the duplicate fonts.",
      },
      storageSummary: {
        title: "Disk summary",
        description:
          "See what fills your disk, what can be recreated and what the last cleanup really freed.",
      },
      diskMap: {
        title: "Disk map",
        description:
          "Spot at a glance what fills a folder or the whole disk, then open each folder to look inside.",
      },
      caches: {
        title: "Caches",
        description:
          "Clean the caches of your applications, Xcode, npm, pip, Cargo, Gradle, Docker or Podman.",
      },
      projects: {
        title: "Project dependencies",
        description:
          "Find the node_modules, .venv, target and .build folders that your tools can recreate.",
      },
      duplicates: {
        title: "Duplicates",
        description: "Find identical files, even renamed ones. One copy is always kept.",
      },
      archives: {
        title: "Archives",
        description:
          "Open, check and extract ZIP, 7z, RAR or tar files. Create your own too, with a password or in several parts.",
      },
      largeFiles: {
        title: "Large files",
        description: "Spot anything over 100 MB on the Desktop, in Downloads and in Movies.",
      },
      models: {
        title: "AI models",
        description:
          "Measure the space taken by Hugging Face, LM Studio and Ollama models, then remove those you no longer use.",
      },
      versions: {
        title: "Old versions",
        description: "Delete Xcode simulators and the Node and Python versions you no longer use.",
      },
      backups: {
        title: "Backups",
        description:
          "Delete Time Machine snapshots, exclude the folders that can be recreated and see the size of iPhone and iPad backups.",
      },
      network: {
        title: "Ports, connections and DNS",
        description:
          "Find and stop the program using a port, see which servers your applications are connected to and test your DNS servers.",
      },
      spotlight: {
        title: "Spotlight",
        description: "Rebuild the index of a disk when search misses files.",
      },
      keyboardCleaning: {
        title: "Keyboard Cleaning",
        description: "Block the keyboard, trackpad and mouse, with black screens, while you clean your Mac.",
      },
      packages: {
        title: "Packages and casks",
        description:
          "Install, update and uninstall in a few clicks. Nucleus can look for new versions for you and let you know, without installing anything.",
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
      repositories: {
        title: "Git repositories",
        description:
          "Find the changes and commits that only exist on this Mac, without contacting any server.",
      },
      containers: {
        title: "Containers",
        description:
          "See the state of your Docker and Podman containers and read their latest messages, without changing anything.",
      },
      environment: {
        title: "Environment",
        description:
          "Check the PATH of your terminal, remove missing or duplicate folders and find the file that sets each variable.",
      },
      hosts: {
        title: "Hosts file",
        description:
          "Turn names on or off in one click, one by one or by profile, without editing the file.",
      },
      keys: {
        title: "Keys and certificates",
        description:
          "Spot weak or badly protected SSH keys, and the certificates that are about to expire.",
      },
      privacy: {
        title: "Privacy",
        description: "Which applications can access the disk, the screen or the keyboard?",
      },
      signatures: {
        title: "Signatures",
        description: "Identify an application's developer, detect any modification and find its origin and access in one sheet.",
      },
      metadata: {
        title: "Metadata",
        description:
          "Make copies of your photos and PDFs without GPS location, device, author or title before you share them.",
      },
      quarantine: {
        title: "History and quarantine",
        description:
          "Restore a deletion, undo a system change, read the complete log and find out where a download came from.",
      },
      monitoring: {
        title: "Menu bar and Finder",
        description:
          "Keep an eye on the space, the memory and new findings of the Overview. In Finder, uninstall an application, compress, extract or remove metadata.",
      },
      terminal: {
        title: "In the terminal",
        description:
          "The nucleus command covers most of the tools, with the same protections as the application. The --json option is there for your scripts.",
      },
      personalization: {
        title: "The way you like it",
        description:
          "In English or French, light or dark, with only the sections you use. Nucleus opens minimized when your Mac starts.",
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
        title: "A way back",
        description:
          "Your files go to the Trash and can be restored until it is emptied. Before changing a system file, Nucleus keeps a copy of it.",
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
          "No account, no statistics. Nucleus contacts GitHub for its updates, and your DNS servers if you show the domains of connections or run a DNS test. Homebrew uses its own connection, when you ask for it or as often as you choose.",
      },
    },
    exception:
      "A few exceptions: what Homebrew, Docker and Podman clean up, simulators and Time Machine snapshots are permanently deleted. Nucleus warns you first.",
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
          "Yes, as long as the Trash has not been emptied. The history keeps a record of every deletion and puts the files back in place. However, what Homebrew, Docker and Podman clean up, simulators and Time Machine snapshots are permanently deleted.",
      },
      {
        question: "Can Nucleus delete my code?",
        answer:
          "In your projects, it only offers the node_modules, .venv, target and .build folders. There must be a lockfile to recreate them, and Git must not track them. Nothing is selected by default, and everything goes through the Trash.",
      },
      {
        question: "How are duplicates recognized?",
        answer:
          "Nucleus compares the full contents of files, never their names. In each group, one copy is locked and checked right before the others are deleted. You choose which one to keep, and nothing is selected by default.",
      },
      {
        question: "Which archives can Nucleus open and create?",
        answer:
          "It opens ZIP, 7z, RAR, tar, gzip, bzip2, xz, zstd, ISO, CAB and other files. It creates ZIP, 7z and tar archives, but not RAR, a format reserved for its publisher. Extraction runs without network access and never replaces a file.",
      },
      {
        question: "Does Nucleus change system files?",
        answer:
          "Only the hosts file, your own launch agents and, in your terminal files, a line that adds a missing or duplicate folder to the PATH. Nothing changes unless you ask. A copy is kept before every change, which you can undo from the history.",
      },
      {
        question: "Why does macOS block the first launch?",
        answer:
          "Because the application is not notarized by Apple, a service reserved for paid developer accounts. You allow Nucleus once, in System Settings. Updates are then verified with Nucleus's own signature.",
      },
      {
        question: "Do I have to give it Full Disk Access?",
        answer:
          "No, every permission is optional. This one is used to clean application containers, to read the permissions you have granted and to measure iPhone and iPad backups. Without it, everything else works normally.",
      },
      {
        question: "Do I need Homebrew, Docker, Podman or Xcode?",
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
