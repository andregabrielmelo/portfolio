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

## Running locally

```bash
npm ci
npm run dev
```

## Deploy

The site runs as one Docker Compose service on `127.0.0.1:18090`, behind the host's nginx, which serves HTTPS with a certbot certificate. The nginx site file is [`deploy/nginx/andremelo.me.conf`](deploy/nginx/andremelo.me.conf).

First time on the server, once DNS for `andremelo.me` and `www.andremelo.me` points at it:

```bash
git clone https://github.com/andregabrielmelo/portfolio.git ~/portfolio
cd ~/portfolio && docker compose up -d --build
sudo certbot certonly --nginx -d andremelo.me -d www.andremelo.me
sudo cp deploy/nginx/andremelo.me.conf /etc/nginx/sites-available/portfolio
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio
sudo nginx -t && sudo systemctl reload nginx
```

To update:

```bash
cd ~/portfolio && git pull && docker compose up -d --build
```
