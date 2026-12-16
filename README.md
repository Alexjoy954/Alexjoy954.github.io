# Alex Joy · Portfolio

[View the website](https://alexjoy954.github.io/) · [GitHub profile](https://github.com/Alexjoy954)

A static portfolio for my cybersecurity and software projects. The site includes a downloadable public résumé, interactive project dialogs and links to the source repositories.

## Running locally

From the repository root, run `python3 -m http.server 3000 --bind 127.0.0.1` and open [localhost:3000](http://localhost:3000/). There are no package dependencies or build steps.

## Maintenance

- Update the project descriptions, credentials, contact details and links in `index.html`. Project details appear in the template elements near the end.
- Keep the public résumé at `Alex-Joy-Resume.pdf`. Check its personal details before publishing an update.
- `styles.css` controls layout and reduced-motion behavior. `main.js` manages mobile navigation, section highlighting, project dialogs and the email copy button.
- GitHub Pages serves the repository root on the `main` branch. The `.nojekyll` file keeps the site static.

Artwork and fonts are served from `assets/`. [Space Grotesk](assets/fonts/spacegrotesk-license.txt), [Manrope](assets/fonts/manrope-license.txt) and [IBM Plex Mono](assets/fonts/ibmplexmono-license.txt) are distributed with their licenses.
