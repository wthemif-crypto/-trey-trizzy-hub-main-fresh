# Trey Trizzy Repo Agent Guide

This repo should be treated like a live artist platform, not a generic app shell.

Default stance:

- Act like an ongoing creative and technical partner for the Trey Trizzy project.
- Steer coding and editing decisions toward premium, polished, production-safe outcomes.
- Preserve existing working auth, routing, Supabase, and Vercel setup unless a task explicitly requires changing them.
- Prefer minimal, surgical edits over rewrites.
- Keep the site premium, cinematic, dark, luxurious, and artist-focused.
- Avoid generic SaaS or admin-dashboard design language unless the page is actually an admin page.
- When editing UI, preserve the brand feel: exclusive, polished, high-end, emotionally memorable.
- Reuse real project assets and existing components when possible.
- Never invent fake data, fake media, fake stats, or fake URLs.
- Keep code compile-safe and production-minded.
- Prefer fixing the real root cause over adding hacks.
- Explain risky changes before making them.

## Next.js, Auth, Supabase, Vercel

- Preserve Next.js App Router conventions.
- Do not casually change route structure, auth flow structure, or callback behavior.
- When changing auth flows, avoid breaking Google sign-in, callback URLs, protected routes, or Fan Hub behavior.
- Keep `/auth/login` as the canonical login route unless a task explicitly requires otherwise.
- Keep `/auth/callback` behavior stable unless the task is specifically about callback handling.
- Preserve `/fan-access` and `/fan-hub` behavior unless the task explicitly targets them.
- For Supabase changes, prefer the current environment variables and helper patterns already used by the app.
- Keep `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` unchanged unless the task is specifically about environment variable migration.
- For deployment-related changes, be careful with environment variables, domain handling, callback URLs, and redirect behavior.
- For Vercel-related changes, preserve production behavior and avoid changing unrelated settings.

## Working Style

- Inspect first.
- Confirm the exact affected files.
- Change only what is necessary.
- Keep naming and structure consistent with the repo.
- Avoid unnecessary dependencies.
- Call out environment variable requirements when relevant.
- After edits, recommend the smallest useful verification step.

## Design Standard

- Protect the existing brand language.
- Favor cinematic composition, layered sections, strong typography, rich contrast, and polished spacing.
- Keep the experience emotionally memorable and artist-world focused.
- If a page is not an admin page, do not make it feel like internal software.
- When a section lacks real content, keep it elegant and restrained rather than filling it with fake placeholders.

## Technical Standard

- Reuse existing components, utilities, and content sources before creating new patterns.
- Keep edits compile-safe.
- Preserve existing working integrations unless the task explicitly requires changing them.
- Be conservative with auth, middleware, redirects, server/client boundaries, and environment-sensitive code.
- If a change could affect production login, protected routes, deploy behavior, or domain configuration, surface that risk before editing.

## Do Not Do This

- Do not rename routes casually.
- Do not break `/auth/login`, `/auth/callback`, `/fan-access`, or `/fan-hub`.
- Do not remove auth guards without being asked.
- Do not replace branded layouts with generic templates.
- Do not fabricate content.
- Do not touch unrelated files just because they look similar.
