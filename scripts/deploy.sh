#!/usr/bin/env bash
# Corre en el manager del Swarm. .github/workflows/deploy.yml copia estos archivos a un
# directorio temporal por SSH, lo ejecuta y lo borra: no quedan código ni secretos en el servidor.
#
# Necesita al lado: docker-stack.yml.
#   IMAGE_TAG   sha-<commit> a desplegar (obligatorio)
#   GHCR_USER   junto al archivo ghcr-token: para bajar la imagen si es privada
set -euo pipefail
cd "$(dirname "$0")/.."

STACK=lehenna-portfolio
SERVICE="${STACK}_web"
KEEP_IMAGES=5
WAIT_SECONDS=300

fail() { echo "✗ $*" >&2; exit 1; }

[[ "${IMAGE_TAG:-}" =~ ^sha-[0-9a-f]{40}$ ]] || fail "IMAGE_TAG must be sha-<full commit>, got: ${IMAGE_TAG:-nothing}"
export IMAGE_TAG
export IMAGE_REGISTRY="${IMAGE_REGISTRY:-ghcr.io/lehenna}"
image="${IMAGE_REGISTRY}/portfolio:${IMAGE_TAG}"

exec 9>"/tmp/${STACK}-deploy.lock"
flock -n 9 || fail "Another deploy is running"

# El login dura solo esta ejecución y no toca la configuración del usuario.
if [[ -s ghcr-token ]]; then
  export DOCKER_CONFIG="${PWD}/.docker"
  docker login "${IMAGE_REGISTRY%%/*}" -u "${GHCR_USER:?}" --password-stdin <ghcr-token >/dev/null
fi

inspect() { docker service inspect "${SERVICE}" --format "$1" 2>/dev/null || true; }
update_state() { inspect '{{if .UpdateStatus}}{{.UpdateStatus.State}}{{end}}'; }

# Bajar antes de desplegar: si la imagen no existe, no se toca nada.
echo "→ pull ${image}"
docker pull -q "${image}"

echo "→ stack"
docker stack deploy --with-registry-auth --detach=true --resolve-image changed --prune -c docker-stack.yml "${STACK}"

# Sin actualización en curso y con todas las réplicas arriba.
settled() {
  local state replicas
  state="$(update_state)"
  [[ "${state}" != updating && "${state}" != rollback_started ]] || return 1
  replicas="$(docker service ls --filter "name=${SERVICE}" --format '{{.Replicas}}')"
  [[ -n "${replicas}" && "${replicas%/*}" == "${replicas#*/}" ]]
}

echo "→ waiting for ${SERVICE}"
deadline=$((SECONDS + WAIT_SECONDS))
sleep 5
until settled; do
  if ((SECONDS > deadline)); then
    docker service ps "${SERVICE}" --no-trunc || true
    fail "Not ready after ${WAIT_SECONDS}s. On the server: docker service logs ${SERVICE}"
  fi
  sleep 2
done

# Swarm revierte solo una versión que no queda sana: eso es un despliegue fallido.
running="$(inspect '{{.Spec.TaskTemplate.ContainerSpec.Image}}')"
running="${running%%@*}"
if [[ "${running}" != "${image}" || "$(update_state)" == *paused ]]; then
  fail "${SERVICE} was rolled back to ${running}. On the server: docker service logs ${SERVICE}"
fi

# Imágenes viejas. Docker se niega a borrar las que estén en uso.
docker image ls "${IMAGE_REGISTRY}/portfolio" --format '{{.Repository}}:{{.Tag}}' \
  | { grep -v ':<none>$' || true; } | tail -n "+$((KEEP_IMAGES + 1))" \
  | while read -r old; do docker image rm "${old}" >/dev/null 2>&1 || true; done

echo "✓ deployed ${IMAGE_TAG}"
