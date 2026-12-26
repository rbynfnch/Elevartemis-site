# Elevartemis Marketing Group website

Static site: plain HTML, CSS, and JavaScript. No framework, no build step, no package.json.
Hosted on Vercel, deployed automatically from GitHub (`rbynfnch/Elevartemis-site`).

## Brand
- The name is spelled **Elevartemis** in all copy (the logo wordmark displays in capitals via CSS).
- Tone: practical, approachable, smart, confident. Not corporate, not salesy.
- Palette and fonts live as CSS variables at the top of `css/styles.css`
  (navy backgrounds, purple `--purple*`, orange `--orange*`; Libre Baskerville for headings, Montserrat for body).

## Structure
| Page | Files |
|---|---|
| Home | `index.html` |
| Services | `services.html`, `css/services.css` |
| Our Work (**draft, hidden**) | `work.html`, `css/work.css`, `js/work.js` |
| Resources | `resources.html`, `css/resources.css`, `js/resources.js`, `js/resources-data.js` |
| About | `about.html`, `css/about.css`, `js/about.js` |
| Contact | `contact.html`, `css/contact.css`, `js/contact.js` |
| Articles | `articles/*.html`, `css/article.css` |
| Client questionnaire (**unlisted**) | `Jaiden-Kinsey-Tattoos/` |

- `css/styles.css` and `js/main.js` are shared by every page (header, footer, scroll reveals, mobile menu).
- `js/newsletter.js` handles every newsletter signup.
- Every page repeats the same header nav and footer. When a link changes, update all six pages and every article in `articles/`.
- Nav order: Home | Services | Resources | About | Contact.
  (Our Work is a hidden draft until about May 2027: unlinked everywhere, `noindex`, and `vercel.json`
  redirects `/work.html` to the home page. Restore steps are in the comment at the top of `work.html`.
  When it returns, it goes back between Services and Resources.)

## Articles
- One page per article in `articles/` (e.g. `articles/seo-isnt-dead.html`). Copy an existing article
  as the template. Links inside `articles/` use `../` (`../css/styles.css`, `../contact.html`).
- Articles live under Resources (no separate nav item). After adding one: add it to `articles` in
  `js/resources-data.js` with its `url`, and update the "From the Marketing Library" cards on the home page.
- The header and footer are repeated in every article too, so nav/footer changes apply there as well.
- Articles are dated one week apart (Fridays): 1 Sep 25, 2026 (SEO Isn't Dead) · 2 Oct 2 (Brand) ·
  3 Oct 9 (Attention) · 4 Oct 16 (Measurement) · 5 Oct 23 (Local SEO) · 6 Oct 30 (Social) · 7 Nov 6 (Strategy).
  Newest first in `js/resources-data.js`.
- Home page "From the Marketing Library" shows exactly 3: a large **featured** card (`.post-featured`,
  currently article 5, Local SEO) plus two compact cards (`.post-side`, articles 7 and 6).

## Client questionnaire
- `Jaiden-Kinsey-Tattoos/` is a two-part discovery questionnaire for one client: unlinked, `noindex`,
  and without the site nav/footer on purpose. It borrows `css/styles.css` and `images/` through `../`.
- Questions, tap options, client name and delivery (`action`, a Formspree link) are in its `questions.js`.
  Don't reorder questions once the client has started: saved answers are matched by position.
- Answers live in the client's browser until they press Send. Never commit a client's answers (the repo is public).

## Do not break
- **Formspree links.** The contact form's `action` in `contact.html` and `NEWSLETTER.action` in
  `js/resources-data.js` are live endpoints. Never blank or overwrite them.
- **Resources content** comes from `js/resources-data.js`. Add guides, tools, articles, and
  Start Here paths there instead of hard-coding cards in HTML. Leave `url: ''` and the card shows "Coming soon".
- **Hidden client logo strip** on the home page is commented out on purpose (saved for later). Don't delete it.
- **Hidden sections saved for later** (commented out, don't delete): home page Our Work preview and
  testimonial (revisit after Nov 30, 2026); About page "The people behind the work" (revisit Sept 2027).

## Conventions
- Reuse existing classes and CSS variables before adding new ones. Watch for name clashes:
  `styles.css` already defines generic classes like `.step`, `.card`, and `.chip`.
- Animations use `data-reveal` (fade-up on scroll) and `data-sequence` with `.seq-item` and `--i` (staggered).
  Always add a `prefers-reduced-motion` fallback.
- Keep pages accessible: real labels, alt text (empty `alt=""` for decorative images), visible focus, keyboard support.
- Check layouts at desktop (about 1440px) and phone (about 390px) widths.
- Don't invent client names, results, testimonials, or metrics. Use [bracketed] placeholders.
- `images/work-elevartemis-desktop.jpg` and `-mobile.jpg` are screenshots of the home page shown on Our Work.
  They're out of date; refresh them when Our Work comes back.

## Deploying
- Vercel deploys from GitHub on every push. There are no environment variables.
  `vercel.json` only holds the temporary Our Work redirect.
- Claude can read the Vercel project (team "Elevartemis", project `elevartemis-site`) through the
  Vercel connector: deployment status, build logs, runtime errors, domains. If a deploy fails, check
  the build log there first.
- Don't roll back, promote, or change Vercel settings, domains, or DNS without asking the owner first.
