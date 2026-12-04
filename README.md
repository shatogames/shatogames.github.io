# shatogames.github.io

Static site for Kick&Keep (GitHub Pages user/organization site). No build step.

- `index.html` — game page
- `support.html` — support + FAQ
- `privacy.html`, `terms.html` — templates; the text is written by the team (checklist in each page's source comment)
- `app-ads.txt` — AppLovin lines go here after the AppLovin account is set up; must stay at the domain root
- `lang.js` — TR/EN toggle (elements with `lang="en"` / `lang="tr"`)

Publish: repo must be named exactly `shatogames.github.io` under the `shatogames` organization → Settings → Pages → Deploy from branch `main`, folder `/ (root)`.
