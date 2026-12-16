# Questra Landing Page

**Intelligence Behind Every Question.**

An institutional marketing website for Questra, presenting its approach to syllabus management, AI-assisted question creation, faculty review, examination preparation, and student learning. The homepage includes an interactive dashboard preview with illustrative academic data.

![Questra design preview](artifacts/theme-colors-corrected.jpg)

## Features

- Responsive homepage with section navigation and a mobile menu.
- Interactive product dashboard preview for exploring academic workflows.
- Platform overview covering curriculum mapping, question banks, paper generation, and academic review.
- Faculty review, examination workflow, Student Portal, and analytics sections.
- Expandable FAQs and a validated institutional demo enquiry form.
- Theme switching, keyboard focus states, skip navigation, and reduced-motion styling.
- Site metadata, social preview image, favicon, robots rules, and sitemap.

## Technology

| Area | Stack |
| --- | --- |
| Framework | Next.js 15 with the App Router |
| Interface | React 19 and TypeScript |
| Styling | Tailwind CSS 4 and CSS Modules |
| Animation | Motion |
| Icons | Remix Icon and Lucide |
| Package manager | pnpm with a committed lockfile |

## Getting started

Install Node.js and pnpm, then clone the repository:

```sh
git clone https://github.com/Yasss333/questra-landing-page.git
cd questra-landing-page/template-solar-main
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

The Next.js application lives in `template-solar-main/`. Run all application commands from that directory.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve an existing production build |
| `pnpm lint` | Run the configured Next.js lint command |
| `pnpm exec tsc --noEmit` | Check TypeScript types |

To run a local production server:

```sh
pnpm build
pnpm start
```

Development output is written to `.next-dev/`; production output is written to `.next/`.

## Repository structure

```text
questra-landing-page/
├── README.md
├── plan.md                         # Scope and recorded implementation checks
├── artifacts/                      # Design preview images
└── template-solar-main/             # Next.js application and hosting root
    ├── public/
    │   ├── brand/                  # Questra logo
    │   └── images/                 # Product and template images
    ├── src/
    │   ├── app/                    # Homepage, layout, styles, and metadata
    │   ├── components/
    │   │   ├── marketing/          # Homepage sections and demo enquiry form
    │   │   └── ui/dashboard/       # Interactive dashboard views and demo data
    │   ├── lib/                    # Shared helpers
    │   └── registry/               # Additional UI components
    ├── package.json
    ├── pnpm-lock.yaml
    └── LICENSE.md                  # Upstream template license
```

## Customization

Paths below are relative to `template-solar-main/`:

| Change | File or directory |
| --- | --- |
| Site name, canonical URL, description, and contact email | `src/app/siteConfig.ts` |
| Homepage section order | `src/app/page.tsx` |
| Marketing content | `src/components/marketing/HomeSections.tsx` |
| Enquiry fields and submission | `src/components/marketing/DemoContact.tsx` |
| Marketing styles | `src/components/marketing/Marketing.module.css` |
| Navigation styles | `src/components/marketing/Navigation.module.css` |
| Dashboard sample data | `src/components/ui/dashboard/demo-data.ts` |
| Brand assets | `public/brand/` |

## Deployment

Use a hosting provider that supports Next.js and configure:

| Setting | Value |
| --- | --- |
| Project root | `template-solar-main` |
| Install command | `pnpm install --frozen-lockfile` |
| Build command | `pnpm build` |
| Start command, if required | `pnpm start` |

Set `siteConfig.url` to the intended public domain before deploying so generated metadata and sitemap URLs match the deployment. Environment files, dependencies, and generated output are excluded from Git.

## Project notes

- **Demo enquiries:** The public `/book-demo` form uses Web3Forms directly from the browser with JSON POST. Contact and homepage enquiry links lead to this form. Dashboard demonstration forms remain local illustrative workflows.

### Enquiry delivery

Configuration lives in `template-solar-main/src/app/enquiry-config.ts`: a public access key, endpoint, Questra subject and the intended recipient **mohasina@voicedots.io**. The actual recipient is controlled by the key's Web3Forms account configuration. No SMTP credentials, custom backend or environment variables are needed. Existing direct-email and telephone links are independent and unchanged.

The form includes all visitor fields, visitor email as `replyto`, and the supported `botcheck` honeypot. It disables fields and the submit button during a request, times out after 20 seconds, and only displays success for an HTTP success with JSON `success: true`. Errors preserve inputs for retry. Provider acceptance does not independently confirm inbox receipt.

Run `node scripts/test-web3forms.cjs` from the application directory for mocked validation, payload and response checks. Production build: `npm run build`. Any live test must be explicitly labelled `TEST ONLY — no follow-up required`; check provider acceptance separately from mailbox delivery. No account data or DNS changes are required.

- **Product preview:** Dashboard data and product concepts are illustrative. This repository contains the marketing site and frontend preview; production academic services and authentication require separate integration.
- **Verification:** `plan.md` records implementation scope and earlier checks. Run the commands above against your current checkout before deploying.

## Attribution

The project is based on Tremor's Solar template. Its included MIT license and copyright notice are preserved in [template-solar-main/LICENSE.md](template-solar-main/LICENSE.md).


## Complete examination feature master

The December 2026 Questra feature master is represented by 50 numbered modules, 479 feature lines, 10 signature product names and seven role-based portal descriptions. Content is centralized in `template-solar-main/src/components/marketing/feature-master.json`; capability groupings and existing-page mappings are in `feature-master.ts`, and portal links are in `portals.ts`.

| Capability page | Modules |
| --- | --- |
| `/autonomous-question-papers` | 1–14 |
| `/examination-security` | 15–21 |
| `/evaliq` | 22–33 |
| `/academic-intelligence` | 34–40 |
| `/portals-integrations` | 41–50 |

The seven portal pages cover Institution Admin, Controller of Examinations, HOD, Faculty / Staff, Evaluator & External Examiner, Student and Management. The existing `/faculty-portal` route is retained; six additional pages use `/portals/...`. These are public marketing descriptions, with the full documented feature lists, rather than authenticated portal applications. Release wording follows the product owner's confirmation that the features are live; human review of AI marks remains explicit.

From `template-solar-main`, run `node scripts/test-feature-master.cjs` for content and routing checks. After `npm run build`, run `node scripts/test-feature-master.cjs --built` to verify every documented feature line appears in the generated capability and portal pages. `node scripts/test-web3forms.cjs` verifies the enquiry flow using mocked requests.
