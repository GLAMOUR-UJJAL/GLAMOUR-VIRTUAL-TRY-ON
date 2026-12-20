# GLAMOUR PWA package

Upload the contents of this folder to the root of the GitHub repository that publishes:
https://glamour-ujjal.github.io/GLAMOUR-VIRTUAL-TRY-ON/

Files:
- index.html: your uploaded latest website code with only PWA metadata and service-worker registration added
- manifest.webmanifest: installable app name, display mode, scope and icons
- service-worker.js: conservative app-shell worker
- icons/: app icons

Important:
- Keep the folder structure exactly as shown.
- Do not upload this package inside another new folder. The files must sit at the repository root (icons stay inside icons/).
- The service worker only caches the app shell/navigation and icons. It does not cache Firebase, Supabase, checkout, customer records, or external APIs.
- Offline access is limited: the shell may open, but live products, login, checkout, and try-on still need their online services.
- After deployment, open the site over HTTPS, then check Chrome > site menu > Install app / Add to Home screen.
