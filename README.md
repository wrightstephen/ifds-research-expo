# IFDS Research Expo — website

Static website for the **IFDS Research Expo**, August 10–12, 2026,
University of Wisconsin–Madison.

Published at:
<https://wrightstephen.github.io/ifds-research-expo/>

## Contents

| File              | Purpose                                                          |
| ----------------- | ---------------------------------------------------------------- |
| `index.html`      | Single-page site (about, speakers, program, registration, etc.). |
| `hotel.html`      | Conference Hotel room-block details and booking link.            |
| `style.css`       | Stylesheet.                                                      |
| `.nojekyll`       | Tells GitHub Pages to serve files as-is (no Jekyll build).       |
| `create-form.gs`  | Google Apps Script that creates the registration Google Form.    |

There is no build step. Anything you commit to `main` is published.

## One-time setup: publish on GitHub Pages

1. **Create the registration form.**
   - Open <https://script.google.com>, create a new project, paste the
     contents of `create-form.gs` into `Code.gs`, and save.
   - Run the function `createExpoRegistrationForm` once and approve the
     OAuth prompt.
   - In **View → Logs**, copy the value of `publishedURL`.

2. **Drop the registration URL into the page.**
   In `index.html`, replace both occurrences of `REGISTRATION_URL` with
   the `publishedURL` from step 1.

3. **Create the GitHub repo and push.**
   From this directory:

   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   # create an empty repo named ifds-research-expo at github.com/wrightstephen
   git remote add origin https://github.com/wrightstephen/ifds-research-expo.git
   git push -u origin main
   ```

4. **Turn on GitHub Pages.**
   On GitHub: **Settings → Pages → Build and deployment**
   - Source: **Deploy from a branch**
   - Branch: **main**, folder **/ (root)**
   - Save.

   The site appears at
   <https://wrightstephen.github.io/ifds-research-expo/>
   within a minute or two.

## Updating the site later

```bash
# edit index.html (e.g., paste the registration URL, add a schedule link)
git add index.html
git commit -m "Add registration URL"
git push
```

GitHub Pages will redeploy automatically.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

## Contact

Stephen J. Wright — <swright@cs.wisc.edu>
