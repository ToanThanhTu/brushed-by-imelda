# Brushed by Imelda

The website for **Brushed by Imelda**, a bridal hair and makeup artist in Sydney.

A fully static site: every page is built ahead of time from the content in Sanity, then served
from Cloudflare. There is no server, no database and no form backend. Enquiries go straight to
WhatsApp (or email), already written out.

| Part      | What it is                                                             | Where it runs                      |
| --------- | ---------------------------------------------------------------------- | ---------------------------------- |
| `web/`    | The website. Next.js 16, React 19, Tailwind CSS v4, `output: 'export'` | Cloudflare Workers (static assets) |
| `studio/` | Sanity Studio v6, where the content is edited                          | `brushedbyimelda.sanity.studio`    |

The full build plan, decisions and known traps live in `PLAN.md` one level up from this repo.

---

## First-time setup

You need Node 24 and pnpm 11.

```bash
nvm install && nvm use          # reads .nvmrc
corepack enable                 # provides the pnpm version pinned in package.json
pnpm install
```

### 1. Create the Sanity project

1. At [sanity.io/manage](https://www.sanity.io/manage), create a project on the free plan with a
   dataset called `production`.
2. Under **Datasets**, set `production` to **Public**. The site only reads published content, so
   it needs no API token and there is no secret anywhere in the build.
3. Under **API > CORS origins**, add `http://localhost:3333` with credentials allowed (for local
   Studio development). `sanity deploy` adds the hosted Studio's origin itself.

### 2. Environment files

```bash
cp studio/.env.example studio/.env         # SANITY_STUDIO_PROJECT_ID
cp web/.env.example web/.env.local         # SANITY_PROJECT_ID, SITE_URL, SITE_ENV
```

None of these values are secrets, and none of them reach the browser.

### 3. Generate types and seed the starting content

```bash
pnpm typegen     # writes web/src/sanity/types.gen.ts from the schema and the GROQ queries
pnpm seed        # creates every page plus the service menu (safe to re-run)
```

Commit `web/src/sanity/types.gen.ts`. Re-run `pnpm typegen` whenever the schema or a query
changes; the type check fails until you do.

### 4. Run it

```bash
pnpm dev:web      # http://localhost:3000
pnpm dev:studio   # http://localhost:3333
```

---

## Scripts

Run from the repo root.

| Command                                    | Does                                                     |
| ------------------------------------------ | -------------------------------------------------------- |
| `pnpm dev`                                 | Website and Studio together                              |
| `pnpm build`                               | Builds both packages                                     |
| `pnpm lint`                                | ESLint, both packages                                    |
| `pnpm typecheck`                           | TypeScript, both packages                                |
| `pnpm format` / `pnpm format:check`        | Prettier, with Tailwind class sorting                    |
| `pnpm typegen`                             | Regenerates Sanity types after a schema or query change  |
| `pnpm seed`                                | Creates missing starting content; never overwrites edits |
| `pnpm --filter @brushed/web run preview`   | Serves the built `web/out` locally through Wrangler      |
| `pnpm --filter @brushed/studio run deploy` | Publishes the Studio to `brushedbyimelda.sanity.studio`  |

---

## How the code is organised

```
web/src/
├── app/            Routes only: pages, layout, robots, sitemap, generated images
├── components/     UI, grouped by feature (ui, layout, sections, gallery, enquiry, media, seo)
├── modules/        Domain logic, framework-agnostic: queries, models, entities, services
├── hooks/          React hooks for the interactive components
├── constants/      Navigation, photo frame shapes, brand palette
├── lib/            Cross-cutting helpers: env, cn, whatsapp, text
└── sanity/         The Sanity client, cached fetch, image loader, generated types
```

The rules that matter most day to day:

- **Data flows one way.** GROQ result (generated _model_) → `fromJson` → _entity_ → component.
  Components never see raw Sanity data.
- **Module barrels are server-only.** Client Components import types from `@/modules/x`, and
  values only from `@/modules/x/enums`. Importing anything else fails the build on purpose.
- **One query per page**, composed from fragments each module owns.
- **Every photo goes through `SanityImage`**, and `sizes` is required.
- **Every WhatsApp link comes from `lib/whatsapp.ts`.**

### Placeholder content

Seeded content marks every unconfirmed fact in `[square brackets]`: prices, durations, the
service area, Imelda's story. The WhatsApp number starts as `61491570006`, from ACMA's range
reserved for fiction, so it can never reach a real person.

| `SITE_ENV`               | Placeholders                      | Search engines                                  |
| ------------------------ | --------------------------------- | ----------------------------------------------- |
| `development`, `preview` | Logged as warnings                | Blocked (`noindex`, `robots.txt` disallows all) |
| `production`             | **Build fails**, listing each one | Allowed                                         |

So the site cannot go live with a `[PRICE]` or a dead WhatsApp link in it.

---

## Deployment

### Website: Cloudflare Workers Builds

1. Cloudflare dashboard > **Workers & Pages** > **Create application** > **GitHub**, and pick
   this repo. When GitHub asks, install the Cloudflare app for this repository only.
2. Build settings:

   | Setting           | Value                                                                       |
   | ----------------- | --------------------------------------------------------------------------- |
   | Name              | `brushed-by-imelda` (must match `name` in `web/wrangler.jsonc`)             |
   | Production branch | `main`                                                                      |
   | Root directory    | `web` (where Cloudflare finds `wrangler.jsonc` and runs both commands)      |
   | Build command     | `pnpm build`                                                                |
   | Deploy command    | `npx wrangler deploy`                                                       |
   | Build watch paths | `web/*`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `package.json` (optional) |

   Node and pnpm need no setting: pnpm comes from `packageManager` in the root `package.json`,
   and Cloudflare's default Node is 24.

3. Build variables: `SANITY_PROJECT_ID`, `SANITY_DATASET=production`,
   `SITE_URL=https://<your domain>`, `SITE_ENV=production`. For non-production branch builds,
   set `SITE_ENV=preview`.
4. Under **Settings > Build**, enable the **build cache** (faster installs; the build script
   still clears cached Sanity content, so a publish never ships old text) and turn off builds
   for preview branches (CI already checks pull requests).
5. Attach the custom domain under **Settings > Domains & Routes**. A custom domain matches
   exactly, so `www` needs a proxied `AAAA` record to `100::` plus a redirect rule to the bare
   domain.
6. Optional: turn on **Web Analytics** for the domain. It sets no cookies, so no consent banner
   is needed. The CSP in `web/public/_headers` already allows its beacon.

A good build log ends with `CSP: hashed inline scripts on 7 pages`, then the Wrangler upload.

`web/wrangler.jsonc` must stay committed: without it Wrangler mistakes the project for a
server-rendered Next.js app and the deploy fails. It also keeps the `workers.dev` address on and
per-version preview links off, so a deploy never flips those switches in the dashboard.

#### Soft launch on the free address

Before the real domain exists, the site can run on its free Cloudflare address,
`https://brushed-by-imelda.<your-subdomain>.workers.dev`. Skip step 5, and set
`SITE_URL` to that address and `SITE_ENV=preview`. Preview builds accept `[placeholders]` and
keep search engines out, so Imelda can finish the content on the live site. Replace the
WhatsApp number before sharing the link: preview only warns about the placeholder.

To go live properly: attach the domain (step 5), then change `SITE_URL` to it and `SITE_ENV`
to `production`, and redeploy. The production build fails until every placeholder is gone.

### Publishing content: Sanity webhook to Cloudflare deploy hook

1. Cloudflare: the Worker > **Settings > Builds > Deploy Hooks** > create `sanity-production` on
   `main`. Copy the URL.
2. Sanity: open [sanity.io/manage](https://www.sanity.io/manage), pick the project, then
   **API**, then **Webhooks**, and create one:

   | Field            | Value                                                               |
   | ---------------- | ------------------------------------------------------------------- |
   | URL              | the deploy hook URL                                                 |
   | Dataset          | `production`                                                        |
   | Trigger on       | Create, Update, Delete (unpublishing counts as Delete)              |
   | Filter           | `!(_type match "sanity.*")` (a photo upload alone does not rebuild) |
   | Projection       | `{_id}` (Cloudflare ignores the body)                               |
   | HTTP method      | `POST`, no headers, no secret                                       |
   | Drafts, versions | off, so only publishing rebuilds the site                           |

A publish in the Studio now rebuilds the site; it is live in about two to three minutes. While
a hook build is still queued, more publishes join it; once it is running, the next publish
queues one more build. A burst of edits therefore costs one or two builds.

If a publish does not start a build, check the webhook's **⋯** menu > **Show attempts log** in
Sanity. It retries twice, 30 seconds apart, and gives up on any 4xx response.

**The deploy hook URL is a credential.** Keep it in the two dashboards only: never in the repo,
never in chat. If it leaks, delete the hook and create a new one.

### Studio

```bash
pnpm --filter @brushed/studio run deploy
```

Give Imelda an **Editor** seat in Sanity, not Administrator.

---

## Editing your website

_This part is for Imelda._

Your website is edited at **brushedbyimelda.sanity.studio**. Log in with the account you were
invited with. The menu on the left is laid out like the website itself.

**When do changes appear?** Press **Publish** (bottom right). The website updates itself in one
to two minutes. Nothing you type is visible to anyone until you press Publish.

**Made a mistake?** Every document keeps its full history. Click the clock icon at the top
right of the document to see earlier versions and restore one.

### Add photos to your portfolio

1. **Portfolio photos** > the **+** button.
2. Drag in the photo. **Use the original photo**, straight from your phone or photographer: do
   not shrink it, compress it or screenshot it. The website makes its own smaller copies, and a
   photo that arrives already shrunk can never be made sharp again.
3. Click the **crop** icon on the photo and drag the circle onto the face. Every place the photo
   appears is cropped around that point.

   Phones can store where a photo was taken inside the file, and anyone can download the
   original. When you send photos to yourself or export them, turn location off first (on an
   iPhone: **Share** > **Options** > turn off **Location**).

4. Fill in **Describe the photo** (one sentence, e.g. "Bride with soft glam makeup and a low
   chignon"), a short **Caption**, and the **Category**.
5. Turn on **Feature on home page** for your favourites. The first four appear there.
6. **Publish.**

To change the order, drag photos up and down in the **Portfolio photos** list.

### Change a price

**Services & prices** > the category > the service > edit **Price**, written exactly as it
should appear (`$280`, `from $350`). **Publish.**

### Words in italics

In headings, wrap a word in asterisks to show it in italics: `Made for your *moment*`.

### Anything in [square brackets]

Text like `[PRICE]` or `[24 hours]` is a placeholder waiting for the real detail. The website
will not go live while any are left, so replace them all, then publish.
