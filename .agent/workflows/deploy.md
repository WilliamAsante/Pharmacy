---
description: Steps to host the ASM Pharmacy site on Vercel
---

# Deploying to Vercel

Follow these steps to host your Vite-based ASM Pharmacy site on Vercel.

## 1. Prepare Your Repository
Ensure your project is pushed to a Git provider (GitHub, GitLab, or Bitbucket).

## 2. Connect to Vercel
1. Go to [vercel.com](https://vercel.com) and log in.
2. Click **Add New** > **Project**.
3. Import your ASM Pharmacy repository.

## 3. Configure Project Settings
Vercel should auto-detect Vite. Ensure the following settings are correct:
- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

## 4. Environment Variables
If your project uses Supabase for the Admin Dashboard or contact forms, you **MUST** add your environment variables in the Vercel dashboard:
1. Navigate to your project's **Settings** > **Environment Variables**.
2. Add the following keys (check your local `.env` file for values):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## 5. Deploy
Click **Deploy**. Vercel will build and host your site, giving you a production URL.

## 6. Deployment Fixes (Optional)
If you encounter routing issues on page refresh (404 errors), create a `vercel.json` file in the root directory:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
