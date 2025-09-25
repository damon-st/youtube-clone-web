# Youtube-clone-web simple

<div style="display: flex; gap: 10px;">
  <img src="https://images.brayancevallos.dev/youtube-clone-web/1.png" width="45%"/>
  <img src="https://images.brayancevallos.dev/youtube-clone-web/2.png" width="45%"/>
</div>
<div style="display: flex; gap: 10px;">
  <img src="https://images.brayancevallos.dev/youtube-clone-web/3.png" width="45%"/>
  <img src="https://images.brayancevallos.dev/youtube-clone-web/4.png" width="45%"/>
</div>

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

This project is based from [video](https://www.youtube.com/watch?v=ArmPzvHTcfQ)

Storage for videos using [Mux](https://www.mux.com/)

Docs for [DrizzelORM](https://orm.drizzle.team/docs/get-started/postgresql-new)

Add [Upstash](https://upstash.com/)

Worflow guie use [Upstash](https://upstash.com/docs/workflow/quickstarts/vercel-nextjs#step-2%3A-run-the-development-server)

Authentication using [Clerk](https://clerk.com/)

Storage for images [Uploadthing](https://uploadthing.com/)

Develoment using [Bun](https://bun.com/)

Key Features:

- 🎥 Advanced video player with quality controls
- 🎬 Real-time video processing with Mux
- 📝 Automatic video transcription
- 🖼️ Smart thumbnail generation
- 🤖 AI-powered title and description generation
- 🗂️ Custom playlist management
- 📱 Responsive design across devices
- 💬 Interactive comment system
- 👍 Like and subscription system
- 🎯 Watch history tracking
- 🔐 Authentication system
- 🗄️ PostgreSQL with DrizzleORM
- 🚀 Next.js 15 & React 19
- 🔄 tRPC for type-safe APIs
- 💅 TailwindCSS & ShadcnUI styling

Create file `.env`

```bash
# CLERK
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/
CLERK_WEBHOOK_SIGNING_SECRET=""

# DrizzelORM
DATABASE_URL="postgresql://[username]:[passsword]@[host]:[port]/[namedatabase]"

# Default url app
NEXT_PUBLIC_APP_URL="http://localhost:3000"

#UPSTASH
UPSTASH_REDIS_REST_URL=""
UPSTASH_REDIS_REST_TOKEN=""
#Remplaze this url for your production this url local using
# npx @upstash/qstash-cli dev
QSTASH_URL=http://127.0.0.1:8080

QSTASH_TOKEN=
QSTASH_CURRENT_SIGNING_KEY=
QSTASH_NEXT_SIGNING_KEY=

#MUX
MUX_TOKEN_ID=""
MUX_TOKEN_SECRET=""
MUX_WEBHOOK_SECRET=""

#UPLOADTHING
UPLOADTHING_TOKEN=''


#OPENAI
OPENAI_API_KEY=""

```

- First create schemas into database

```bash
bunx drizzle-kit push
```

- Second create mock categories

```bash
#Run script or enter folder and run script
bun run bun run /src/scripts/seed-categories.ts
```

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
