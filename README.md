# West Coast Powder Coating — website

Static site (HTML/CSS/JS, no build step) for West Coast Powder Coating, 165 Mitchell Avenue, South San Francisco, California. Open Mon–Fri 7:30 AM–5:00 PM, closed weekends.

## Pages
- `index.html` — homepage: hero, stats, photo gallery, services, call-to-action
- `quote.html` — inquiry form with photo upload
- `thanks.html` — shown after a form is sent

## Publishing on GitHub Pages
1. Push these files to the root of a GitHub repository.
2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then Save.
3. The site goes live at `https://<username>.github.io/<repo-name>/` within a minute or two.

## Inquiry form
The quote form sends submissions (with photos, up to ~20 MB per inquiry) to [Forminit](https://forminit.com), form ID `dpeof4603vz`.
New inquiries show up in the Forminit dashboard under the **Inquire** form. Turn on email notifications there to get each one in your inbox.

## Swapping in real photos
Replace the files in `images/` and keep the same names:

| File | Used for |
|---|---|
| `hero.jpg` | Full-screen homepage background (landscape, 1920px+ wide) |
| `work-1.jpg` | Large gallery tile (Wheels) |
| `work-2.jpg` … `work-6.jpg` | Gallery tiles (Moto frames, Gates, Patio furniture, Industrial, Railings) |

To change a caption, edit the matching `<figcaption>` in `index.html`.
