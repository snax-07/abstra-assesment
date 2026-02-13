# Smart Bookmark App

A real-time bookmark manager built with **Next.js**, **Supabase**, and **Tailwind CSS**.

## Features

- **Google OAuth**: Fast and secure authentication using Supabase Auth.
- **Private Bookmarks**: Each user has their own personal list of bookmarks enforced by Row Level Security (RLS).
- **Real-time Sync**: Updates appear instantly across all tabs and devices without refreshing.
- **Modern UI**: Clean, responsive design with glassmorphism effects and dark mode support.
- **CRUD Operations**: Easily add and delete bookmarks with instant feedback.

## Tech Stack

- **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS
- **Backend**: Supabase (Database, Auth, Realtime)
- **Icons**: Lucide React

## Getting Started

### 1. Supabase Setup

1. Create a new project at [supabase.com](https://supabase.com).
2. Go to the **SQL Editor** and run the script found in `supabase/migrations/0000_create_bookmarks.sql`.
3. Enable **Google OAuth** in Authentication > Providers:
   - You will need a Google Cloud Project to get the Client ID and Secret.
   - Set the Authorized Redirect URI in Google Cloud to `https://<YOUR_PROJECT_ID>.supabase.co/auth/v1/callback`.
4. Enable **Realtime** for the `bookmarks` table:
   - Go to Database > Replicated Tables.
   - Toggle "Realtime" to ON for the `bookmarks` table.

### 2. Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
```

### 3. Installation & Development

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment on Vercel

1. Push your code to a GitHub repository.
2. Link your repository to a new Vercel project.
3. Add your environment variables in the Vercel project settings.
4. Deploy!

## Known Issues & Solutions

- **Realtime not working**: Ensure you have enabled the "Realtime" publication for the `bookmarks` table in the Supabase dashboard.
- **OAuth Redirect**: Double-check that your `redirectTo` URL in `src/app/login/page.tsx` matches your Vercel deployment URL if testing in production.
