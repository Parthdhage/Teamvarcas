# Team VARCAS Website

A React/Vite website presenting the student motorsport team, vehicle work, competition participation and sponsors. This is a content website with client-side pages; it has no account system or custom backend. The Join Team action opens the team's existing Google Form.

Live site: https://teamvarcas.netlify.app/

## Run

Use Node.js 22.12 or later:

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Pages are defined in src/App.jsx. Components live in src/components, their styles in src/styles, and team images in public/images. public/_redirects sends direct requests such as /gallery back to the app on Netlify. netlify.toml records the build command and output folder.

## Scope and contribution

The repository contains the public website implementation and supplied team assets. Team activity, vehicle development, photos, logos and sponsor brands belong to their respective contributors; the site is not a claim that one developer created all team work. The team page currently shows an overview card, not individual member profiles.

Maintenance changes add keyboard activation to the competition card, focus handling to the photo dialog, accessible social-link names, an explicit unknown-page view and reproducible deployment configuration. Starter branding and duplicate exported website bundles were removed. See [change notes](docs/CHANGES.md).

## Manual checks

Open /about, focus the competition card and press Enter/Space. Open /gallery, open the dialog, Tab through its buttons, press Escape and check that focus returns to the opener. Check the site at a phone-sized width. On Netlify, refresh /gallery directly. Verify external team/form links with the team before sharing; this repo cannot guarantee the availability of third-party pages.

Content and photographs need the team's approval for public reuse. No unverified membership details or competition results have been added.

Run `npm test` for gallery index, navigation and image fallback tests. Preview images decode asynchronously; stacked background photos are decorative for assistive technology. For future asset optimization, obtain team-approved originals and generate responsive WebP/AVIF variants rather than replacing originals without review.
