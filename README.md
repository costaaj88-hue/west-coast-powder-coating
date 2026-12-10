# West Coast Powder Coating — website

Static site (HTML/CSS/JS, no build step) for West Coast Powder Coating, 165 Mitchell Ave, South San Francisco.

## Pages
- `index.html` — homepage: hero, stats, photo gallery, services, call-to-action
- `quote.html` — inquiry form with photo upload
- `thanks.html` — shown after a form is sent

## Publishing on GitHub Pages
1. Push these files to the root of a GitHub repository.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then Save.
3. The site goes live at `https://<username>.github.io/<repo-name>/` within a minute or two.

## Inquiry form
The form sends submissions (with attached photos) by email through [FormSubmit](https://formsubmit.co) to **costaaj88@gmail.com**.

- **First submission only:** FormSubmit emails a one-time confirmation link to that address. Click it, or no inquiries will be delivered.
- After confirming, FormSubmit gives you a random alias string. You can swap it into the form's `action` in `quote.html` (`https://formsubmit.co/<alias>`) so the email address isn't visible in the page source.
- Photos are limited to about 10 MB total per inquiry.

## Swapping in real photos
Replace the files in `images/` and keep the same names:

| File | Used for |
|---|---|
| `hero.jpg` | Full-screen homepage background (landscape, 1920px+ wide) |
| `work-1.jpg` | Large gallery tile (Wheels) |
| `work-2.jpg` … `work-6.jpg` | Gallery tiles (Moto frames, Gates, Patio furniture, Industrial, Railings) |

To change a caption, edit the matching `<figcaption>` in `index.html`.
