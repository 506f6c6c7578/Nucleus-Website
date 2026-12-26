<div align="center">

<img src="src/assets/icon.png" width="112" alt="Icône de Nucleus">

# nucleus.paulviandier.com

**Le site de [Nucleus](https://github.com/506f6c6c7578/Nucleus), l'application macOS qui désinstalle proprement vos applications.**

[Voir le site](https://nucleus.paulviandier.com) · [Télécharger Nucleus](https://github.com/506f6c6c7578/Nucleus/releases/latest) · [Code de l'application](https://github.com/506f6c6c7578/Nucleus)

<img src="public/og/home-fr.png" width="720" alt="Vos apps s'en vont. Leurs fichiers aussi.">

</div>

Le site est bilingue (français et anglais) et entièrement statique : aucune base de données, aucun formulaire, aucun traceur. Il reprend l'identité visuelle de [paulviandier.com](https://paulviandier.com).

## Technologies

- [Astro](https://astro.build) et TypeScript
- [Tailwind CSS](https://tailwindcss.com) et [Lucide](https://lucide.dev)
- Animations et défilement en CSS natif, sans bibliothèque
- [nginx](https://nginx.org), sans privilèges, pour servir les pages

## Démarrer en local

Prérequis : Node.js 22.23.4 ou plus récent, et pnpm.

```bash
pnpm install
pnpm dev
```

Le site est disponible sur `http://localhost:4321`.

| Commande       | Effet                                     |
| -------------- | ----------------------------------------- |
| `pnpm dev`     | Lance le serveur de développement         |
| `pnpm check`   | Vérifie les types                         |
| `pnpm build`   | Vérifie les types, puis construit le site |
| `pnpm preview` | Affiche le site construit                 |

## Modifier le contenu

| Contenu                        | Emplacement                                              |
| ------------------------------ | -------------------------------------------------------- |
| Textes et questions fréquentes | [fr.ts](src/i18n/fr.ts) et [en.ts](src/i18n/en.ts)       |
| Fonctionnalités et icônes      | [features.ts](src/config/features.ts)                    |
| Liens et adresse du site       | [site.ts](src/config/site.ts)                            |
| Mentions légales               | [src/content/pages/](src/content/pages/)                 |
| Couleurs et polices            | [global.css](src/styles/global.css)                      |
| Captures d'écran               | [src/assets/screenshots/](src/assets/screenshots/)       |
| Images de partage              | [public/og/](public/og/), au format 1200 x 630           |

Un texte absent d'une des deux langues interrompt la construction.

Les captures montrent des applications fictives. Gardez cette règle : une capture réelle révélerait les logiciels installés sur votre Mac. Astro crée les versions AVIF et WebP à partir des fichiers PNG.

Chaque capture a une version recadrée pour les téléphones, du même nom, dans [mobile/](src/assets/screenshots/mobile/). Mettez les deux à jour ensemble.

Le bouton de téléchargement mène toujours à la dernière version publiée sur GitHub. Une nouvelle version de Nucleus ne demande donc aucune modification du site.

## Déployer avec Dokploy

Le dépôt fournit un [Dockerfile](Dockerfile) et un [compose.yaml](compose.yaml). Aucune variable d'environnement n'est nécessaire.

1. Chez Cloudflare, ajoutez pour `nucleus` un enregistrement DNS identique à celui du domaine principal, avec le proxy activé.
2. Dans un projet Dokploy, créez un service **Compose** relié à ce dépôt, sur la branche `main`.
3. Indiquez `./compose.yaml` comme chemin du fichier Compose.
4. Dans **Domains**, ajoutez `nucleus.paulviandier.com` avec le service `nucleus-website`, le port `8080` et HTTPS activé.
5. Lancez le déploiement.

Dans Cloudflare, gardez le mode de chiffrement **Full (strict)**. Laissez Rocket Loader et l'injection automatique de Web Analytics désactivés : la politique de sécurité du site bloque leurs scripts.

## Sécurité

- Le conteneur tourne sans privilèges, avec un système de fichiers en lecture seule.
- La politique de sécurité du contenu (CSP) n'autorise que les fichiers du site. Astro calcule l'empreinte de chaque script et de chaque style à la construction.
- [nginx](nginx/default.conf) ajoute les autres en-têtes : HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` et protection contre l'intégration dans une autre page.
- Le serveur ne tient aucun journal des visites.

À chaque envoi sur `main` et sur chaque pull request, GitHub construit le conteneur, puis [vérifie](nginx/check.sh) ses pages et ses en-têtes.

Pour signaler une faille, écrivez à [contact@paulviandier.com](mailto:contact@paulviandier.com) plutôt que d'ouvrir une issue publique.

## Licence

Le code de ce site est public, mais [tous les droits sont réservés](LICENSE). L'application Nucleus est distribuée séparément, sous [licence MIT](https://github.com/506f6c6c7578/Nucleus/blob/main/LICENSE).
