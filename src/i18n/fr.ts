import type { CertaintyId } from "@/config/certainty";
import type { FeatureGroupId, FeatureId } from "@/config/features";
import type { SectionId } from "@/config/navigation";
import type { GuaranteeId } from "@/config/security";

interface TitledText {
  title: string;
  description: string;
}

export const fr = {
  languageName: "Version française",
  ogLocale: "fr_FR",
  a11y: {
    skipToContent: "Aller au contenu",
    mainNavigation: "Navigation principale",
    menu: "Menu",
    pauseAnimations: "Mettre les animations en pause",
    resumeAnimations: "Relancer les animations",
    home: "Accueil",
  },
  home: {
    title: "Nucleus | Désinstaller proprement ses applications sur Mac",
    description:
      "App macOS gratuite et open source\u00a0: désinstallez vos applications avec leurs fichiers, libérez de l'espace, gérez Homebrew et contrôlez votre sécurité.",
  },
  hero: {
    titleLines: ["Vos apps s'en vont.", "Leurs fichiers aussi."],
    intro:
      "Mettre une application à la Corbeille laisse des caches, des réglages et des programmes de démarrage. Nucleus les retrouve, explique pourquoi chacun est concerné et vous laisse décider.",
    download: "Télécharger pour Mac",
    sourceCode: "Code source",
    requirements:
      "Gratuit et open source. macOS 14 ou plus récent, Apple Silicon. En français et en anglais.",
    screenshot:
      "Le désinstalleur de Nucleus\u00a0: les fichiers résiduels d'une application, classés par niveau de certitude",
  },
  navigation: {
    features: "Fonctionnalités",
    security: "Sécurité",
    installation: "Installation",
    faq: "Questions",
  } satisfies Record<SectionId, string>,
  certainty: {
    title: "Chaque fichier doit prouver son lien",
    description:
      "Un nom de dossier ne suffit pas\u00a0: deux applications peuvent partager un éditeur ou un simple mot. Nucleus classe donc chaque fichier selon la preuve trouvée.",
    diagram:
      "Une application au centre et ses fichiers en orbite\u00a0: les liens certains sont les plus proches, les liens incertains les plus éloignés",
    selected: "Coché d'avance",
    unselected: "Jamais coché d'avance",
    levels: {
      certain: {
        title: "Certain",
        description:
          "Identifiant exact de l'application, composant embarqué ou chemin déclaré par Homebrew.",
      },
      probable: {
        title: "Probable",
        description: "Nom exact de l'application ou composant commun à son éditeur.",
      },
      uncertain: {
        title: "À vérifier vous-même",
        description: "Simple lien avec le même éditeur. C'est à vous de trancher.",
      },
    } satisfies Record<CertaintyId, TitledText>,
  },
  features: {
    title: "Tout l'entretien de votre Mac, au même endroit",
    description:
      "Une seule application native, sans abonnement. La ligne de commande reste une option.",
    groups: {
      review: {
        title: "Bilan et protection",
        description:
          "Voyez en un coup d'œil ce qui mérite votre attention. Des faits et un lien vers la bonne page, sans note ni alerte inutile.",
        screenshot:
          "Le bilan de Nucleus\u00a0: la place disponible, les protections, l'activité récente et les points à examiner",
      },
      storage: {
        title: "Stockage",
        description: "Voyez ce qui prend de la place, puis récupérez-la sans rien perdre d'utile.",
        screenshot:
          "La carte du disque\u00a0: chaque dossier est un rectangle, d'autant plus grand qu'il prend de la place",
      },
      system: {
        title: "Système et réseau",
        description: "Reprenez la main sur ce qui se lance, consomme et se connecte.",
        screenshot:
          "Les programmes qui occupent un port, avec un bouton pour les arrêter et ceux de macOS protégés",
      },
      homebrew: {
        title: "Homebrew",
        description: "Le gestionnaire de paquets de macOS, avec une interface claire.",
        screenshot: "Les paquets Homebrew qui dépendent d'openssl, présentés sous forme d'arbre",
      },
      development: {
        title: "Développement",
        description: "Votre environnement de travail, enfin lisible.",
        screenshot:
          "Les dossiers du PATH et le fichier qui ajoute chacun, avec un bouton pour retirer un dossier introuvable et un doublon",
      },
      audit: {
        title: "Sécurité et audit",
        description:
          "Sachez à qui vous faites confiance. Autorisations et signatures sont lues, jamais modifiées.",
        screenshot: "La liste des applications avec leur éditeur, l'état de leur signature et un bouton pour ouvrir leur fiche",
      },
    } satisfies Record<FeatureGroupId, TitledText & { screenshot: string }>,
    items: {
      overview: {
        title: "Bilan",
        description:
          "Une page d'accueil réunit la place disponible, les mises à jour, les dernières opérations et les points à examiner. Ignorez ceux que vous connaissez\u00a0: ils reviennent si la situation change.",
      },
      protection: {
        title: "Protection du Mac",
        description:
          "Vérifiez FileVault, SIP, Gatekeeper, le coupe-feu ou les mises à jour, et ouvrez le bon réglage ou l'explication d'Apple.",
      },
      compatibility: {
        title: "Compatibilité",
        description:
          "Repérez les logiciels conçus pour les Mac Intel, que macOS\u00a028 ne prendra presque plus en charge.",
      },
      crashes: {
        title: "Plantages",
        description: "Voyez quelles applications plantent, quand, pourquoi et à quelle fréquence.",
      },
      diagnostics: {
        title: "Diagnostic à partager",
        description:
          "Préparez un résumé sans aucun nom d'application ni de fichier pour demander de l'aide. Vous le lisez en entier, et Nucleus ne l'envoie pas.",
      },
      uninstaller: {
        title: "Désinstalleur",
        description: "Supprime une application et les fichiers qu'elle a laissés derrière elle.",
      },
      orphans: {
        title: "Fichiers orphelins",
        description: "Retrouve ce qu'ont laissé des applications supprimées depuis longtemps.",
      },
      associations: {
        title: "Associations",
        description:
          "Choisit l'application qui ouvre chaque type de fichier et répare le menu «\u00a0Ouvrir avec\u00a0».",
      },
      startup: {
        title: "Éléments de démarrage",
        description:
          "Voyez qui a publié ce qui se lance en arrière-plan et à quel moment, désactivez-le et soyez prévenu des ajouts.",
      },
      processes: {
        title: "Processus actifs",
        description:
          "Trouvez ce qui sollicite le processeur, la mémoire ou le disque, et arrêtez un programme bloqué.",
      },
      battery: {
        title: "Batterie et veille",
        description:
          "Suivez l'usure de la batterie et voyez quelles applications empêchent votre Mac de se mettre en veille.",
      },
      extensions: {
        title: "Extensions et polices",
        description:
          "Voyez les modules ajoutés au Finder, à Safari ou au système, et les polices en double.",
      },
      storageSummary: {
        title: "Résumé du disque",
        description:
          "Voyez ce qui occupe votre disque, ce qui peut être recréé et ce que le dernier nettoyage a vraiment libéré.",
      },
      diskMap: {
        title: "Carte du disque",
        description:
          "Repérez d'un coup d'œil ce qui remplit un dossier ou tout le disque, puis entrez dans chaque dossier.",
      },
      caches: {
        title: "Caches",
        description:
          "Nettoyez les caches de vos applications, de Xcode, npm, pip, Cargo, Gradle, Docker ou Podman.",
      },
      projects: {
        title: "Dépendances de projets",
        description:
          "Retrouvez les dossiers node_modules, .venv, target et .build que vos outils savent recréer.",
      },
      duplicates: {
        title: "Doublons",
        description:
          "Retrouvez les fichiers identiques, même renommés. Un exemplaire est toujours conservé.",
      },
      archives: {
        title: "Archives",
        description:
          "Ouvrez, vérifiez et extrayez les fichiers ZIP, 7z, RAR ou tar. Créez-en aussi, avec un mot de passe ou en plusieurs parties.",
      },
      largeFiles: {
        title: "Gros fichiers",
        description:
          "Repérez ce qui dépasse 100\u00a0Mo sur le Bureau, dans Téléchargements et dans Vidéos.",
      },
      models: {
        title: "Modèles d'IA",
        description:
          "Mesurez la place prise par les modèles de Hugging Face, LM Studio et Ollama, puis retirez ceux qui ne servent plus.",
      },
      versions: {
        title: "Anciennes versions",
        description:
          "Supprimez les simulateurs Xcode et les versions de Node et Python qui ne servent plus.",
      },
      backups: {
        title: "Sauvegardes",
        description:
          "Supprimez les instantanés Time Machine, excluez les dossiers recréables et voyez la taille des sauvegardes d'iPhone et d'iPad.",
      },
      network: {
        title: "Ports, connexions et DNS",
        description:
          "Trouvez et arrêtez le programme qui occupe un port, voyez à quels serveurs vos applications sont connectées et testez vos serveurs DNS.",
      },
      spotlight: {
        title: "Spotlight",
        description: "Reconstruisez l'index d'un disque quand la recherche oublie des fichiers.",
      },
      keyboardCleaning: {
        title: "Nettoyage du clavier",
        description: "Bloquez le clavier, le trackpad et la souris, écrans noirs, le temps de nettoyer votre Mac.",
      },
      packages: {
        title: "Paquets et casks",
        description:
          "Installez, mettez à jour et désinstallez en quelques clics. Nucleus peut chercher les nouvelles versions pour vous et vous prévenir, sans rien installer.",
      },
      dependencies: {
        title: "Dépendances",
        description: "Comprenez pourquoi un paquet est installé et ce qui en a besoin.",
      },
      services: {
        title: "Services et dépôts",
        description: "Démarrez et arrêtez les services, gérez les dépôts tiers.",
      },
      profiles: {
        title: "Profils",
        description: "Exportez un Brewfile et retrouvez vos logiciels sur un autre Mac.",
      },
      repositories: {
        title: "Dépôts Git",
        description:
          "Retrouvez les modifications et les commits qui n'existent que sur ce Mac, sans contacter de serveur.",
      },
      containers: {
        title: "Conteneurs",
        description:
          "Voyez l'état de vos conteneurs Docker et Podman et lisez leurs derniers messages, sans rien y changer.",
      },
      environment: {
        title: "Environnement",
        description:
          "Vérifiez le PATH de votre terminal, retirez les dossiers introuvables ou en double et trouvez le fichier qui définit chaque variable.",
      },
      hosts: {
        title: "Fichier hosts",
        description:
          "Activez ou désactivez des noms en un clic, un par un ou par profil, sans éditer le fichier.",
      },
      keys: {
        title: "Clés et certificats",
        description:
          "Repérez les clés SSH trop faibles ou mal protégées et les certificats qui expirent bientôt.",
      },
      privacy: {
        title: "Confidentialité",
        description: "Quelles applications ont accès au disque, à l'écran ou au clavier\u00a0?",
      },
      signatures: {
        title: "Signatures",
        description: "Identifiez l'éditeur d'une application, détectez une modification et retrouvez son origine et ses accès dans une fiche.",
      },
      metadata: {
        title: "Métadonnées",
        description:
          "Créez des copies de vos photos et de vos PDF sans position GPS, appareil, auteur ni titre, avant de les partager.",
      },
      quarantine: {
        title: "Historique et quarantaine",
        description:
          "Restaurez une suppression, annulez un changement système, relisez le journal complet et retrouvez l'origine d'un téléchargement.",
      },
      monitoring: {
        title: "Barre des menus et Finder",
        description:
          "Gardez un œil sur la place, la mémoire et les nouveaux points du Bilan. Dans le Finder, désinstallez une application, compressez, extrayez ou retirez des métadonnées.",
      },
      terminal: {
        title: "Dans le terminal",
        description:
          "La commande nucleus reprend l'essentiel des outils, avec les mêmes protections que l'application. L'option --json sert à vos scripts.",
      },
      personalization: {
        title: "À votre façon",
        description:
          "En français ou en anglais, en clair ou en sombre, avec les seules rubriques qui vous servent. Nucleus s'ouvre réduit au démarrage du Mac.",
      },
    } satisfies Record<FeatureId, TitledText>,
  },
  security: {
    title: "Mieux vaut oublier un fichier qu'en supprimer un de trop",
    description:
      "Un outil qui supprime des fichiers doit mériter votre confiance. Voici les règles que Nucleus s'impose.",
    guarantees: {
      confirmation: {
        title: "Vous décidez",
        description:
          "Rien n'est supprimé sans votre accord. Un mode simulation montre le résultat sans rien modifier.",
      },
      trash: {
        title: "Un retour en arrière",
        description:
          "Vos fichiers vont dans la Corbeille et se restaurent tant qu'elle n'est pas vidée. Avant de changer un fichier système, Nucleus en garde une copie.",
      },
      verification: {
        title: "Deux vérifications",
        description:
          "Chaque chemin est contrôlé à l'analyse, puis juste avant l'action. S'il a changé, la suppression est refusée.",
      },
      sharedFiles: {
        title: "Fichiers partagés protégés",
        description: "Un fichier utilisé par une autre application est verrouillé ou masqué.",
      },
      updates: {
        title: "Mises à jour signées",
        description: "Une version modifiée est refusée avant même d'être ouverte.",
      },
      privacy: {
        title: "Aucune donnée collectée",
        description:
          "Pas de compte, pas de statistiques. Nucleus contacte GitHub pour ses mises à jour, et vos serveurs DNS si vous affichez les domaines des connexions ou lancez un test DNS. Homebrew utilise sa propre connexion, quand vous le demandez ou selon la fréquence que vous choisissez.",
      },
    } satisfies Record<GuaranteeId, TitledText>,
    exception:
      "Quelques exceptions\u00a0: ce que nettoient Homebrew, Docker et Podman, les simulateurs et les instantanés Time Machine sont supprimés définitivement. Nucleus vous prévient avant.",
  },
  installation: {
    title: "Installé en une minute",
    description:
      "Nucleus n'est pas notarié par Apple, ce qui demande un compte développeur payant. macOS vous demandera donc de confirmer la première ouverture.",
    steps: [
      { title: "Téléchargez", description: "Récupérez le fichier .dmg de la dernière version sur GitHub." },
      { title: "Glissez", description: "Ouvrez-le, puis déposez Nucleus dans le dossier Applications." },
      { title: "Ouvrez", description: "Lancez Nucleus une première fois. macOS bloque l'ouverture, c'est normal." },
      {
        title: "Autorisez",
        description:
          "Dans Réglages Système > Confidentialité et sécurité, cliquez sur «\u00a0Ouvrir quand même\u00a0».",
      },
    ],
    download: "Télécharger la dernière version",
    releases: "Voir les nouveautés",
  },
  faq: {
    title: "Questions fréquentes",
    items: [
      {
        question: "Nucleus est-il vraiment gratuit\u00a0?",
        answer:
          "Oui, sans version payante ni publicité. Son code est public, sous licence MIT\u00a0: chacun peut le lire, le vérifier et le modifier.",
      },
      {
        question: "Dans quelles langues l'application est-elle disponible\u00a0?",
        answer:
          "En français et en anglais. Nucleus suit la langue de votre Mac, et vous pouvez en choisir une autre dans ses réglages. Si votre Mac utilise une autre langue, l'application s'affiche en anglais.",
      },
      {
        question: "Puis-je récupérer un fichier supprimé par erreur\u00a0?",
        answer:
          "Oui, tant que la Corbeille n'est pas vidée. L'historique de Nucleus garde la trace de chaque suppression et remet les fichiers à leur place. En revanche, ce que nettoient Homebrew, Docker et Podman, les simulateurs et les instantanés Time Machine sont supprimés définitivement.",
      },
      {
        question: "Nucleus peut-il supprimer mon code\u00a0?",
        answer:
          "Dans vos projets, il ne propose que les dossiers node_modules, .venv, target et .build. Il faut un fichier de verrouillage pour les recréer, et Git ne doit pas les suivre. Rien n'est coché d'avance, et tout passe par la Corbeille.",
      },
      {
        question: "Comment les doublons sont-ils reconnus\u00a0?",
        answer:
          "Nucleus compare le contenu entier des fichiers, jamais leur nom. Dans chaque groupe, un exemplaire est verrouillé et vérifié juste avant la suppression des autres. Vous choisissez lequel garder, et rien n'est coché d'avance.",
      },
      {
        question: "Quelles archives Nucleus peut-il ouvrir et créer\u00a0?",
        answer:
          "Il ouvre les fichiers ZIP, 7z, RAR, tar, gzip, bzip2, xz, zstd, ISO, CAB et d'autres. Il crée des archives ZIP, 7z et tar, mais pas de RAR, un format réservé à son éditeur. L'extraction se fait sans accès au réseau et ne remplace jamais un fichier.",
      },
      {
        question: "Nucleus modifie-t-il des fichiers système\u00a0?",
        answer:
          "Seulement le fichier hosts, vos propres agents de démarrage et, dans vos fichiers de terminal, une ligne qui ajoute au PATH un dossier introuvable ou en double. Rien ne change sans votre demande. Une copie est gardée avant chaque changement, que vous pouvez annuler depuis l'historique.",
      },
      {
        question: "Pourquoi macOS bloque-t-il la première ouverture\u00a0?",
        answer:
          "Parce que l'application n'est pas notariée par Apple, un service réservé aux comptes développeur payants. Vous autorisez Nucleus une seule fois, dans les Réglages Système. Les mises à jour sont ensuite vérifiées avec une signature propre à Nucleus.",
      },
      {
        question: "Dois-je lui donner l'accès complet au disque\u00a0?",
        answer:
          "Non, toutes les autorisations sont facultatives. Cet accès sert à nettoyer les conteneurs d'applications, à lire les autorisations que vous avez accordées et à mesurer les sauvegardes d'iPhone et d'iPad. Sans lui, le reste fonctionne normalement.",
      },
      {
        question: "Faut-il avoir Homebrew, Docker, Podman ou Xcode\u00a0?",
        answer: "Non. S'ils sont absents, seules leurs fonctions sont indisponibles.",
      },
      {
        question: "Nucleus fonctionne-t-il sur un Mac Intel\u00a0?",
        answer:
          "Non. Il faut un Mac Apple Silicon (puce M1 ou plus récente) avec macOS 14 ou une version plus récente.",
      },
    ],
  },
  closing: {
    title: "Prêt à faire le ménage\u00a0?",
    description: "Commencez par une simulation\u00a0: vous verrez tout, sans rien supprimer.",
  },
  notFound: {
    metaTitle: "Page introuvable | Nucleus",
    title: "Aucun fichier résiduel ici",
    description: "Cette page n'existe pas ou a changé d'adresse.",
    action: "Revenir à l'accueil",
  },
  updatedAt: "Mise à jour\u00a0:",
  footer: {
    releases: "Nouveautés",
    issues: "Signaler un problème",
    sourceCode: "Code du site",
    legal: "Mentions légales",
  },
};
