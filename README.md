# Portfolio Website

I made this website to show a little bit more about myself.

## Inspirations

Below is a list of sites that served as inspiration for my portfolio website:

- [Paco Coursey](https://paco.me/)
- [Anthony Fu](https://antfu.me/projects)
- [Brittany Chiang](https://brittanychiang.com/)
- [Takuya Matsuyama](www.craftz.dog/)
- [Nexxel](https://www.nexxel.dev/)
- [Bruno Simon](https://bruno-simon.com/)
- [Zach Jordan](https://www.zachjordan.io/)
- [Josh Comeau](https://www.joshwcomeau.com/)
- [Mark Horn](https://markhorn.dev/work)
- [Sébastien Bartoli](https://dazzle.io/articles/)
- [Caio Rosa](https://caiorosadev.com/)

## Content and languages

The site is one page, in Portuguese at `/` and in English at `/en`. [`src/proxy.ts`](src/proxy.ts) maps those URLs onto `app/[lang]`.

- What the page says lives in [`src/content/`](src/content): experience, projects, skills, education, hobbies and the contact details. Texts that change with the language are `{ pt, en }` objects.
- Interface text (headings, buttons, labels) lives in [`src/i18n/dictionaries/`](src/i18n/dictionaries). `en.ts` has the type of `pt.ts`, so the build fails if a key is missing.
- NuGet download counts are fetched on the server and refreshed once a day ([`src/lib/nuget.ts`](src/lib/nuget.ts)).

## Running locally

```bash
npm ci
npm run dev
```

## Deploy

On every push to `main`, [a workflow](.github/workflows/docker-image.yml) builds the Docker image and pushes it to `ghcr.io/andregabrielmelo/portfolio`. The server doesn't clone the repository: it needs only [`docker-compose.yml`](docker-compose.yml), which runs that image on `127.0.0.1:18090`, and the nginx site file [`deploy/nginx/andremelo.me.conf`](deploy/nginx/andremelo.me.conf), which serves it over HTTPS with a certbot certificate.

First time on the server, once DNS for `andremelo.me` and `www.andremelo.me` points at it:

```bash
sudo mkdir -p /opt/portfolio && sudo chown $USER: /opt/portfolio && cd /opt/portfolio
curl -fsSLO https://raw.githubusercontent.com/andregabrielmelo/portfolio/main/docker-compose.yml
curl -fsSLO https://raw.githubusercontent.com/andregabrielmelo/portfolio/main/deploy/nginx/andremelo.me.conf
docker compose pull && docker compose up -d
sudo certbot certonly --nginx -d andremelo.me -d www.andremelo.me
sudo cp andremelo.me.conf /etc/nginx/sites-available/portfolio
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
sudo nginx -t && sudo systemctl reload nginx
```

To update, once the workflow for your push to `main` has finished:

```bash
cd /opt/portfolio && docker compose pull && docker compose up -d
```

To roll back, put a previous commit's SHA in place of `latest` in `docker-compose.yml` and run `docker compose up -d`.

To try the image locally:

```bash
docker build -t ghcr.io/andregabrielmelo/portfolio:latest . && docker compose up -d
```
