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
- NuGet download counts are fetched on the server and refreshed every hour ([`src/lib/nuget.ts`](src/lib/nuget.ts)).

## Running locally

```bash
npm ci
npm run dev
```

## Deploy

Every merge into `main` is published and deployed by [`publish.yml`](.github/workflows/publish.yml), the same way cartly is:

1. **Publish** builds the Docker image and pushes it to `ghcr.io/andregabrielmelo/portfolio`, tagged with the commit's SHA and `latest`.
2. **Deploy** connects to the server over SSH and runs [`deploy/server/deploy.sh`](deploy/server/deploy.sh) with that SHA, which pulls the image and restarts the container. It skips until the repository variable `DEPLOY_HOST` is set.

[`ci.yml`](.github/workflows/ci.yml) lints and builds every PR before it can merge, so Publish doesn't run them again.

The server doesn't clone the repository: `/opt/portfolio` holds only [`docker-compose.yml`](docker-compose.yml), which runs the image on `127.0.0.1:18090`, `deploy.sh`, and a `.env` with `PORTFOLIO_TAG`, the commit running. The nginx site file [`deploy/nginx/andremelo.me.conf`](deploy/nginx/andremelo.me.conf) serves it over HTTPS with a certbot certificate.

First time on the server, once DNS for `andremelo.me` and `www.andremelo.me` points at it (as the `deploy` user, which can run Docker):

```bash
sudo mkdir -p /opt/portfolio && sudo chown deploy: /opt/portfolio && cd /opt/portfolio
curl -fsSLO https://raw.githubusercontent.com/andregabrielmelo/portfolio/main/docker-compose.yml
curl -fsSLO https://raw.githubusercontent.com/andregabrielmelo/portfolio/main/deploy/server/deploy.sh
curl -fsSLO https://raw.githubusercontent.com/andregabrielmelo/portfolio/main/deploy/nginx/andremelo.me.conf
chmod 755 deploy.sh
./deploy.sh <the SHA of main's latest Publish run>
sudo certbot certonly --nginx -d andremelo.me -d www.andremelo.me
sudo cp andremelo.me.conf /etc/nginx/sites-available/portfolio
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
sudo nginx -t && sudo systemctl reload nginx
```

To roll back, run `/opt/portfolio/deploy.sh <an older commit SHA>`; each release's SHA is in its Publish run.

If `docker-compose.yml` changes, the Deploy job prints the difference and fails, leaving the running release alone: copy the new file to `/opt/portfolio`, then run `./deploy.sh <sha>` there.

### Automatic deploys

The Deploy job's key is good for nothing but deploying: `authorized_keys` gives it `deploy.sh` as its forced command, with `restrict` (no shell, no forwarding, no terminal), and the script accepts only a commit SHA. To set it up, once the site runs:

1. **A key for CI.** On your machine, make a key without a passphrase, used for nothing else:

   ```bash
   ssh-keygen -t ed25519 -N '' -C portfolio-deploy -f portfolio-deploy
   ```

   On the server, add its public half to the `deploy` user's `~/.ssh/authorized_keys` as one line, with the forced command in front:

   ```text
   restrict,command="/opt/portfolio/deploy.sh" ssh-ed25519 AAAA… portfolio-deploy
   ```

2. **The host key**, so the job trusts only your server. On the server:

   ```bash
   echo "andremelo.me $(cut -d' ' -f1,2 /etc/ssh/ssh_host_ed25519_key.pub)"
   ```

3. **GitHub.** In the repository's Settings → Environments, create `production` and add two secrets: `DEPLOY_SSH_KEY`, the private key file `portfolio-deploy`, and `DEPLOY_KNOWN_HOSTS`, the line from step 2. Then, under Settings → Secrets and variables → Actions → Variables, add the repository variable `DEPLOY_HOST`, `andremelo.me`. Delete `portfolio-deploy` from your machine.

Check it by running the workflow on `main` (Actions → Publish → Run workflow): the Deploy job's log ends with `docker compose ps` and `Deployed <sha>`. To stop automatic deploys, delete `DEPLOY_HOST`; to revoke the key, delete its line from `authorized_keys`.

To try the image locally:

```bash
docker build -t ghcr.io/andregabrielmelo/portfolio:latest . && docker compose up -d
```
