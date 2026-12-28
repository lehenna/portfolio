# Despliegue

Un push a `main` construye la imagen, la publica en `ghcr.io/lehenna/portfolio:sha-<commit>`, entra al
servidor por Tailscale y hace `docker stack deploy` del stack `lehenna-portfolio`. En el servidor no quedan código
ni secretos.

| Pieza | Archivo |
| --- | --- |
| Workflow | [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) |
| Script que corre en el servidor | [`scripts/deploy.sh`](../scripts/deploy.sh) |
| Stack | [`docker-stack.yml`](../docker-stack.yml) |
| Imagen (nginx con el sitio estático) | [`Dockerfile`](../Dockerfile), [`deploy/`](../deploy) |

Requisitos del servidor: Docker en modo Swarm, Nginx Proxy Manager (NPM) en la red overlay *attachable*
`proxy_net` y SSH solo por red privada. No hace falta Traefik ni certbot.

## 1. Usuario `deploy` y llave

Si el usuario `deploy` ya existe (lo usa osutourney), sáltate la creación:

```bash
sudo adduser --disabled-password --gecos "" deploy
sudo usermod -aG docker deploy
sudo install -d -o deploy -g deploy -m 700 /home/deploy/.ssh
```

En tu PC, crea una llave solo para este repo (sin passphrase) y obtén la identidad del servidor:

```bash
ssh-keygen -t ed25519 -C lehenna-portfolio-deploy -f lehenna-portfolio-deploy
ssh-keyscan -t ed25519 <ip-tailscale> > lehenna-portfolio-known-hosts
```

**Añade** (sin reemplazar las que haya) el contenido de `lehenna-portfolio-deploy.pub` a
`/home/deploy/.ssh/authorized_keys` en el servidor (dueño `deploy`, modo 600).

Tailscale SSH tiene que estar apagado (`sudo tailscale set --ssh=false`): encendido responde él en el puerto 22
e ignora las llaves.

## 2. Tailscale

1. **Access controls:** `tag:ci` debe existir y llegar solo al SSH del servidor.

   ```json
   "tagOwners": { "tag:ci": ["autogroup:admin"] },
   "grants": [{ "src": ["tag:ci"], "dst": ["<ip-tailscale>"], "ip": ["tcp:22"] }]
   ```

2. **Settings → OAuth clients:** un cliente con escritura en **Auth Keys** y el tag `tag:ci`. El secreto se
   muestra una sola vez.

## 3. GitHub

**Settings → Environments → New environment `production`**, con *Deployment branches and tags* →
*Selected branches* → `main`. En **Environment secrets**:

| Secreto | Valor |
| --- | --- |
| `TS_OAUTH_CLIENT_ID` | Client ID del cliente OAuth |
| `TS_OAUTH_SECRET` | Su secreto |
| `SSH_HOST` | IP de Tailscale del servidor |
| `SSH_PRIVATE_KEY` | Todo el archivo `lehenna-portfolio-deploy` |
| `SSH_KNOWN_HOSTS` | Todo el archivo `lehenna-portfolio-known-hosts` |

Con `gh`, desde tu PC (los valores no pasan por el historial del shell):

```bash
gh secret set TS_OAUTH_CLIENT_ID --env production --repo lehenna/portfolio   # lo pide por teclado
gh secret set TS_OAUTH_SECRET    --env production --repo lehenna/portfolio
gh secret set SSH_HOST           --env production --repo lehenna/portfolio
gh secret set SSH_PRIVATE_KEY    --env production --repo lehenna/portfolio < lehenna-portfolio-deploy
gh secret set SSH_KNOWN_HOSTS    --env production --repo lehenna/portfolio < lehenna-portfolio-known-hosts
```

Después borra `lehenna-portfolio-deploy` de tu PC o guárdalo en tu gestor de contraseñas. `GITHUB_TOKEN` es
automático: GHCR no necesita secreto. Los secretos del despliegue anterior (`HOST` y la `SSH_PRIVATE_KEY`
de repositorio) se pueden borrar.

Si el push a GHCR responde `denied`, el paquete `portfolio` es anterior a este repo: en
**Package settings → Manage Actions access** añade el repo con permiso *Write*.

## 4. Primer despliegue

Con los secretos cargados: **Actions → Deploy → Run workflow** sobre `main` (o el push/merge a `main`).

## 5. Nginx Proxy Manager

Un solo *proxy host*:

| Campo | Valor |
| --- | --- |
| Domain Names | `lehenna.com`, `www.lehenna.com` |
| Scheme | `http` |
| Forward Hostname | `lehenna-portfolio_web` |
| Forward Port | `80` |
| SSL | El certificado subido (debe cubrir los dos dominios), **Force SSL**, **HTTP/2**, **HSTS** y **HSTS Subdomains** |

La redirección de `www` al dominio raíz la hace la propia imagen.

## Comprobaciones en el servidor

```bash
docker info --format '{{.Swarm.LocalNodeState}}'                      # active
docker network inspect proxy_net --format '{{.Driver}} {{.Attachable}}'  # overlay true
id deploy                                                             # en el grupo docker
docker stack services lehenna-portfolio                                       # 1/1 tras desplegar
docker run --rm --network proxy_net curlimages/curl -sI -H 'Host: lehenna.com' http://lehenna-portfolio_web/
```

Desde fuera: que el DNS de `lehenna.com` y `www` apunte a este servidor, y `curl -I https://lehenna.com`.

## Rollback

**Actions → Deploy → Run workflow** con `image_tag = sha-<commit completo>` de un despliegue anterior
(no se reconstruye nada). Si una versión nueva no queda sana, Swarm vuelve sola a la anterior y el
workflow falla.

## Imágenes

El sitio no depende de `cdn.lehenna.com`: todas sus imágenes están en `public/` y viajan en la imagen.
