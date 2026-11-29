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

## Deploying this project

1. **Environment variables.** Add these in your host's settings
   (Vercel: Project → Settings → Environment Variables). See `.env.example`.
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_SECRET_KEY` (server only, never `NEXT_PUBLIC_`)
   - `NEXT_PUBLIC_SITE_URL` (optional, e.g. `https://invite.example.com`).
     If it's empty, guest links use the domain the admin page is opened on.

   `NEXT_PUBLIC_*` values are built into the bundle, so redeploy after changing them.
2. **Database.** Run the SQL in `supabase/migrations/` once in the Supabase SQL Editor.
3. **Auth redirect.** In Supabase → Authentication → URL Configuration, set
   the Site URL to your production domain.
4. **Build check.** `npm run build` must pass locally before you deploy.

Guest links look like `/i/<token>`. New tokens are 24 letters and digits;
older tokens that contain `-` or `_` still work.
