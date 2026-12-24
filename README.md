# NextGen Scholars Academy

A standalone React and Vite website with curriculum study materials, student benefits, and a WhatsApp contact form. No server or database is required.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install` from the project root.
3. Copy `frontend/.env.example` to `frontend/.env.local` and set `VITE_WHATSAPP_NUMBER` to the academy's WhatsApp number, including the country code and digits only.
4. Run `npm run dev` and open the address shown in the terminal.

The contact form opens a prefilled WhatsApp conversation. The visitor sends the message from WhatsApp. Without a configured number, WhatsApp prompts the visitor to choose a recipient.

## Cloudflare Pages

Build locally with `npm run build` and preview with `npm run preview`.

## GitHub Pages

Run `npm run build:pages` to regenerate the static site in `docs/` after editing the React source. Commit and push the source and `docs/` folder to your GitHub repository.

In the repository's **Settings → Pages**, choose **Deploy from a branch**, select the branch containing the project, and select `/docs`. In **Custom domain**, enter `nextgenscholars.org` once you have access to its DNS settings. Follow GitHub's domain instructions to point the domain to the Pages site.

See [GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

The live Cloudflare Pages site is [nextgenscholars.pages.dev](https://nextgenscholars.pages.dev/). It is connected to the `main` branch of `ayushmurugkar11/NextGenScholars` and publishes the checked-in static files from `docs/`.

After editing the React source, run `npm run build:pages` to regenerate `docs/`. Cloudflare Pages will then deploy the pushed changes automatically.

After a successful deployment, add your domain under the project's **Custom domains** settings and follow Cloudflare's domain setup prompts. A custom domain must be supplied and managed by its owner.

Cloudflare documentation covers [build settings](https://developers.cloudflare.com/pages/configuration/build-configuration/) and [custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/).

## Editing

Edit `frontend/src/data/catalog.js` for curricula, sample notes, and benefits. Page sections live in `frontend/src/components/`, and shared styles live in `frontend/src/style.css`.

