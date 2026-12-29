# Website

Next.js site deployed to Vercel from GitHub.

## Run locally
    npm install
    npm run dev

## Edit content
- Homepage copy and links: `content/homepage.html`
- Name, title, description, address: `content/site.json`
- Inner pages: `content/pages.json`
- Images: `public/assets/`

## Publish changes
Work on a branch and open a pull request. Check the Vercel preview, then merge to `main` to release.

## Contact form
Set `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` in Vercel, then redeploy. See `.env.example`.

## Launch
Set `url` to the real domain and `launched` to `true` in `content/site.json`. Until then search engines are told not to index the site.

## 3D window
`components/cabin-scene.js` draws the 3D cabin window with Three.js. Its depth pictures are in `public/window/`. If 3D cannot start, the normal photo stays.
