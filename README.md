# Alex Joy · Portfolio

[View the website](https://alexjoy954.github.io/) · [GitHub profile](https://github.com/Alexjoy954)

A static portfolio for my cybersecurity and software projects. The site includes a downloadable public résumé, interactive project summaries and links to the source repositories.

## Running locally

From the repository root, run `python3 -m http.server 3000 --bind 127.0.0.1` and open [localhost:3000](http://localhost:3000/). There are no package dependencies or build steps.

## Maintenance

- Update the project descriptions, credentials and links in `index.html`.
- Keep the public résumé at `Alex-Joy-Resume.pdf`. Check its personal details before publishing an update.
- `styles.css` controls layout and reduced-motion behavior. `site.js` manages mobile navigation and section highlighting.
- GitHub Pages serves the repository root on the `main` branch. The `.nojekyll` file keeps the site static.

Space Grotesk and Inter are self-hosted under the SIL Open Font License. See [Space Grotesk](space-grotesk-license.txt) and [Inter](inter-license.txt) for their license terms.
