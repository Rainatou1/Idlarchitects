# Ismael Dan Lele Architectes

## Démarrer Payload en développement

1. Exécuter `npm ci` avec Node.js 26.15.0 et npm 11.21.3.
2. Démarrer PostgreSQL depuis le gestionnaire de services Windows ou la console de l’hébergeur. Préparer une base de développement vide et un rôle autorisé à créer les tables dans son schéma. Payload ne crée pas la base. En développement, il peut synchroniser automatiquement le schéma. Ne jamais utiliser une base de production pour ce démarrage.
3. Copier `.env.example` dans `.env` si ce dernier n’existe pas. Renseigner `DATABASE_URL` avec l’URI fournie par PostgreSQL, en encodant les caractères réservés du mot de passe. Respecter les options TLS de l’hébergeur.
4. Exécuter `node -p "require('node:crypto').randomBytes(32).toString('hex')"` et conserver le résultat uniquement dans `PAYLOAD_SECRET` du fichier local. Les deux valeurs privées sont nécessaires pour initialiser Payload.
5. Exécuter `npm run dev`. Sur une instance privée, ouvrir http://localhost:3000/admin et créer le premier compte avant toute exposition publique. Vérifier la déconnexion et la reconnexion.

La page initiale reste sur `/`. Le futur frontend utilisera la Local API côté serveur, avec `overrideAccess: false` pour les lectures publiques. Les routes REST de Payload sont sous `/api`. GraphQL est désactivé. Après un changement de configuration, utiliser le support TypeScript natif de Node.js 26 avec `npx payload --disable-transpile generate:importmap` et `npx payload --disable-transpile generate:types`.

## Documentation du projet initial

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
