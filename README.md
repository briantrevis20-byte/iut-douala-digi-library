# IUT Douala Digital Library

Reproduis fidèlement la maquette jointe : une plateforme de bibliothèque numérique

pour l'IUT de Douala. Respecte à l'identique la mise en page, la hiérarchie visuelle,

les espacements, la palette, les typographies et les composants de l'image. Si un

détail est ambigu, reste au plus près de l'image plutôt que d'improviser.



## Stack

React + TypeScript + Tailwind CSS (+ shadcn/ui si nécessaire), React Router,

TanStack Query. Interface entièrement en français, responsive (mobile d'abord,

connexions lentes fréquentes : pas d'images lourdes, chargement progressif).



## Écrans (selon la maquette jointe)

- Connexion / inscription

- Catalogue : barre de recherche, filtres (filière, catégorie, année, type), liste de documents

- Fiche document : métadonnées, aperçu, bouton consulter / télécharger

- Espace enseignant : dépôt d'un document, suivi du statut de ses dépôts

- Espace bibliothécaire : liste des dépôts en attente, valider / rejeter (avec motif)

- Tableau de bord administrateur : statistiques, gestion des utilisateurs



## Règle d'architecture n°1 : les données sont centralisées, jamais dans les composants

Interdit : tableaux de données, textes de démo ou objets factices écrits dans un composant

ou une page. Les composants n'affichent que ce que leur fournissent des hooks.



Structure imposée :

- src/types/ : interfaces TypeScript (User, Document, Category, DocumentStatus, AccessLevel, Stats)

- src/data/mock/ : UNIQUE source de données de démonstration (users.ts, documents.ts,

  categories.ts, stats.ts), typée avec les interfaces ci-dessus

- src/services/api.ts : client HTTP unique (fetch), base URL via VITE_API_URL

- src/services/dataSource.ts : couche d'accès aux données (voir règle n°2)

- src/hooks/ : useDocuments, useDocument, useCategories, useStats, useAuth, etc.,

  basés sur TanStack Query, qui appellent dataSource et jamais api.ts ni mock directement

- src/components/ et src/pages/ : présentation uniquement, aucune donnée en dur



## Règle d'architecture n°2 : fallback automatique si le backend ne répond pas

dataSource.ts tente d'abord l'API réelle. Si la requête échoue (erreur réseau, timeout

de 5 secondes, ou statut 5xx), il renvoie automatiquement les données de src/data/mock/

correspondantes, en appliquant les mêmes filtres/recherche/pagination côté client pour que

le comportement reste cohérent.

- Un état global (contexte) `isDemoMode` passe à true dès qu'un fallback est utilisé

- Une bannière discrète s'affiche alors en haut : « Mode démonstration : le serveur ne répond pas »

- Les erreurs 401/403/4xx NE déclenchent PAS le fallback (ce sont de vraies réponses du backend)

- Les écritures (dépôt, validation) en mode démo modifient un état local en mémoire

  et affichent clairement qu'elles ne sont pas persistées



## Contrat d'API à respecter (le backend Django DRF suivra ce contrat)

- POST  /api/auth/login              → { access, refresh, user }

- POST  /api/auth/register

- GET   /api/documents               → liste paginée, params : search, category, year, type, access

- GET   /api/documents/{id}

- POST  /api/documents               → dépôt (multipart), statut initial "en_attente"

- PATCH /api/documents/{id}/validate → { status: "publie" | "rejete", reason? }

- GET   /api/documents/{id}/download

- GET   /api/categories

- GET   /api/stats                   (administrateur)



Modèles :

- User : id, nom, email, role ("etudiant" | "enseignant" | "bibliothecaire" | "admin")

- Document : id, titre, auteur, categorie, filiere, annee, motsCles[], accessLevel

  ("public" | "libre" | "reserve"), status ("en_attente" | "publie" | "rejete"), fileUrl



## Rôles et accès

Le rôle vient de l'utilisateur authentifié. Les documents "public" sont consultables sans

compte. Masque les écrans et actions non autorisés selon le rôle (l'autorisation réelle est

vérifiée côté serveur, l'interface ne fait que refléter). Le token JWT est envoyé dans

l'en-tête Authorization: Bearer.



## Qualité

États de chargement (skeletons), états vides et messages d'erreur explicites sur chaque

liste. Aucun texte « Lorem ipsum » : les données de démo doivent être réalistes

(documents pédagogiques d'un IUT, filières Génie Informatique, etc.).

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://iut-douala-digi-library.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/e08828d6-74bf-4ddc-b69d-0a941ba92f6c).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
