#!/usr/bin/env bash
# Deploys one published release of the portfolio on the server: points PORTFOLIO_TAG at the
# commit's image, pulls it and starts it with Docker Compose. publish.yml's Deploy job runs it over
# SSH as the forced command of its own key, so that key can run nothing else (README, Automatic
# deploys). Run it by hand to deploy or roll back to any published commit.
#
# On the server:
#   install -m 0755 deploy.sh /opt/portfolio/deploy.sh
#   /opt/portfolio/deploy.sh <commit SHA>
#
# Over SSH the commit is the command the client asked for (SSH_ORIGINAL_COMMAND). When the release's
# docker-compose.yml arrives on standard input, as CI sends it, the script refuses a release whose
# Compose file differs from the server's: copy the new file to the server by hand first.
#
# .env changes only once the release is up. If pulling or starting it fails, the script starts the
# release .env still names again, and exits non-zero.
set -euo pipefail

deployment="${PORTFOLIO_DEPLOYMENT:-/opt/portfolio}"

fail() {
    echo "error: $*" >&2
    exit 1
}

tag="${1:-${SSH_ORIGINAL_COMMAND:-}}"
[[ $tag =~ ^[0-9a-f]{40}$ ]] || fail "expected a full commit SHA (40 lowercase hex digits), got '$tag'"

cd "$deployment"

exec 9> .deploy.lock
flock -n 9 || fail "another deploy is running"

if [[ ! -t 0 ]]; then
    incoming="$(mktemp)"
    trap 'rm -f "$incoming"' EXIT
    cat > "$incoming"
    if [[ -s $incoming ]] && ! cmp -s "$incoming" docker-compose.yml; then
        diff -u docker-compose.yml "$incoming" >&2 || true
        fail "this release's docker-compose.yml differs from the server's (diff above). Copy the new one to $deployment, then run: $deployment/deploy.sh $tag"
    fi
fi

touch .env

# Exported: Compose prefers the shell's variables to .env's.
export PORTFOLIO_TAG="$tag"

echo "Deploying $tag"
if ! docker compose pull --quiet || ! docker compose up -d; then
    echo "Deploying $tag failed; starting the release .env names again" >&2
    env -u PORTFOLIO_TAG docker compose up -d || true
    exit 1
fi

if grep -qE '^PORTFOLIO_TAG=' .env; then
    sed -i "s#^PORTFOLIO_TAG=.*#PORTFOLIO_TAG=$tag#" .env
else
    echo "PORTFOLIO_TAG=$tag" >> .env
fi

docker compose ps
echo "Deployed $tag"
