# Leslie An D. Formalejo: Portfolio

Static site (HTML, CSS, JS). No build step.

## Run locally
    python3 -m http.server 8000      # then open http://localhost:8000

## Deploy
- **GitHub Pages:** push this folder to a repo, Settings > Pages > Deploy from branch (root).
- **Vercel / Netlify:** import the repo or drag the folder in; no build command needed.

## Edit your content
All lists (skills, projects, certifications) are at the top of `js/main.js`.
- Add project links: `links: [{ label: 'GitHub', url: 'https://github.com/...', icon: 'fab fa-github' }]`
- Add a profile photo: put it at `img/profile.jpg` and follow the comment in `index.html` (hero section).
- Replace gallery photos: swap files in `img/gallery/` (keep names `photo-01.webp` ... `photo-10.webp`).
- Remove the resume button: delete the "View Resume" link in `index.html` and the PDF file.

## Certificates
Cisco certificates link to their public Credly pages (`url:` in the `CERTS` list in `js/main.js`). The other two are PDFs in `certificates/` (`file:`).
The TESDA copy has the certificate number, ULI and QR code covered for privacy. Keep your original PDF safe and send it to employers on request.

## Theme (dark / light)
The toggle is in the top bar. First visit follows the device theme; the visitor's choice is saved in the browser (localStorage).
All theme colors are CSS variables at the top of `css/styles.css` (`:root` = dark, `[data-theme="light"]` = light).

## Gallery
11 photos in `img/gallery/photo-01.webp` ... `photo-11.webp`, shown in numerical order in a scrolling strip (black and white, color on hover).
To add more photos, drop in `photo-12.webp` and change `GALLERY_COUNT` in `js/main.js`.
