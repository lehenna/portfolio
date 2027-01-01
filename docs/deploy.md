# Deployment

The site is static and is published on GitHub Pages at <https://lehenna.com>. Every push to `main` runs
[`.github/workflows/pages.yml`](../.github/workflows/pages.yml): it builds with `pnpm build` and publishes `dist/`.
No secrets are needed.

## Repository settings

**Settings → Pages:**

| Setting | Value |
| --- | --- |
| Source | GitHub Actions |
| Custom domain | `lehenna.com` |
| Enforce HTTPS | On, once the certificate is issued |

The domain lives in this setting; a `CNAME` file in the repository is not used.

## DNS

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| CNAME | `www` | `lehenna.github.io` |

Keep the mail records (`MX` and `TXT`) as they are. In Cloudflare, leave these records as *DNS only* until GitHub
issues the certificate. Pages redirects `www` to the apex domain on its own.

## Limits of GitHub Pages

- No custom response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`,
  `Permissions-Policy`).
- Every file is cached for 10 minutes; the cache time cannot be changed.

## Rollback

Revert the commit on `main`; the push publishes the previous version.
