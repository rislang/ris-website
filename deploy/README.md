# Deploying rislang.com

The site runs on `con` (Contabo, `deploy` user) as a Meridian service: the static `_site/`
in a small Caddy image, behind Meridian's shared Caddy, which holds the TLS certificate.

```sh
deploy/build        # ris run site.ri, podman build, sets image: in .meridian/deploy.yml
mer check
mer deploy
deploy/check-links  # every link on the live pages answers
```

First time on a host: `mer server bootstrap con` (as the admin user), then `mer setup`.
`ssl: true` needs rislang.com and www.rislang.com pointing at con first (DNS only while Caddy gets it),
or Caddy cannot get a certificate.

## A new ris release

The header shows the latest ris release: `site.ri` asks GitHub at build
time and keeps it in `ris-version`. `deploy/auto-update` redeploys when
the live site is behind. It runs hourly from a systemd user timer on the
maintainer's machine (con has no ris or mer), in `~/dev/ris-website-1`:

```sh
cp deploy/systemd/rislang-auto-update.* ~/.config/systemd/user/
systemctl --user enable --now rislang-auto-update.timer
journalctl --user -u rislang-auto-update   # what it did
```
