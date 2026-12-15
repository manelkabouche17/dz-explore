# DZ Explore — Discover the Beauty of Algeria

A beginner-friendly tourism website prototype built with HTML, CSS and vanilla JavaScript.

## Features
- Browse six sample Algerian destinations.
- Search destinations by name, region or description.
- Filter destinations by category.
- Open a destination details dialog.
- Submit a guided-tour booking request.
- View and cancel your own demo reservations.
- Open an administrator demo panel to add/delete destinations and view bookings.
- Save demo data in browser LocalStorage.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. No build tools or server are required.

## Deploy with GitHub Pages
1. Create a GitHub repository named `dz-explore`.
2. Upload `index.html`, `style.css`, `script.js`, `README.md` and `use-case-diagram.mmd`.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish the website. Your URL will look like:
   `https://YOUR-USERNAME.github.io/dz-explore/`

## Important prototype limitations
- There is no real backend, database, user authentication, email service or payment processing.
- The booking form simulates a reservation and stores it in the current browser only.
- The Admin demo panel is not protected by authentication. It is for demonstration only.
- Some destination photographs are loaded from Unsplash, so an internet connection is needed for those images and Google Fonts.

## Project structure
- `index.html` — page structure and forms
- `style.css` — responsive design
- `script.js` — search, filters, booking and admin demo logic
- `use-case-diagram.mmd` — Mermaid use case diagram source
- `DESIGN_DOCUMENT.md` — project design document
