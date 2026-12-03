# Yambele

One-page static site. No build step, no dependencies.

## Files

- `index.html` — the page (HTML + CSS + a few lines of JS, all inline)
- `favicon.svg`, `robots.txt` — static assets

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Copy the contents of this repo to the web root of your server (e.g. `rsync -av --exclude .git ./ user@host:/var/www/yambele/`).
Any static host works (nginx, Apache, Caddy, S3, etc.).

## TODO before launch

- Point the signup form's `action` in `index.html` at a real endpoint.
- Replace the placeholder copy and `hello@yambele.com`.
- Add an Open Graph image (`og:image`) and a `sitemap.xml` once the domain is known.
