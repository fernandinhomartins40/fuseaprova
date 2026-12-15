#!/usr/bin/env bash
# =============================================================================
# Segunda marca (D68): site do nginx do HOST e HTTPS de apostilacerta.com.
# Roda depois do setup-host.sh, no mesmo job, como root. Idempotente.
#   bash /root/fuseaprova/deploy/setup-apostila.sh --email voce@exemplo.com.br
# Só mexe no site apostilacerta.com. Se o DNS ainda não apontar para a VPS,
# instala o site em HTTP e deixa o certificado para o próximo deploy.
# =============================================================================
set -euo pipefail

VPS_IP="${VPS_IP:-72.60.10.112}"
DOMINIO="apostilacerta.com"
DOMINIO_WWW="www.apostilacerta.com"
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODELO="$DIR/nginx-host/$DOMINIO"
DISPONIVEL="/etc/nginx/sites-available/$DOMINIO"
ATIVO="/etc/nginx/sites-enabled/$DOMINIO"
MARCA="/etc/nginx/.apostilacerta-site.sha256"

log()  { printf '[setup-apostila %s] %s\n' "$(date '+%H:%M:%S')" "$*"; }
aviso(){ printf '[setup-apostila %s] AVISO: %s\n' "$(date '+%H:%M:%S')" "$*" >&2; }
fail() { printf '[setup-apostila %s] ERRO: %s\n' "$(date '+%H:%M:%S')" "$*" >&2; exit 1; }

EMAIL=""
while (($#)); do
  case "$1" in
    --email) EMAIL="${2:-}"; shift 2 ;;
    *) fail "opção desconhecida: $1" ;;
  esac
done
[[ "$EMAIL" =~ ^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$ ]] || fail "informe --email"
[[ "$(id -u)" == 0 ]] || fail "rode como root"
[[ -f "$MODELO" ]] || fail "não achei $MODELO"

resolve() { getent ahostsv4 "$1" 2>/dev/null | awk '{print $1}' | sort -u | grep -qx "$VPS_IP"; }

# Outro site já responde por estes nomes? Não mexemos nele.
for nome in "$DOMINIO" "$DOMINIO_WWW"; do
  outros="$(grep -rlE "server_name[^;]*[[:space:]]${nome//./\\.}([[:space:];]|$)" /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ 2>/dev/null | grep -vx "$ATIVO" || true)"
  [[ -z "$outros" ]] || fail "$nome já aparece em outro site do nginx: $outros"
done

gerado="$(mktemp)"; trap 'rm -f -- "$gerado"' EXIT
cp "$MODELO" "$gerado"
[[ -e /proc/net/if_inet6 ]] || sed -i '/listen \[::\]:/d' "$gerado"
sha_novo="$(sha256sum "$gerado" | awk '{print $1}')"

if [[ -f "$DISPONIVEL" && "$sha_novo" == "$(cat "$MARCA" 2>/dev/null || true)" ]]; then
  log "site sem mudança no modelo; mantendo o atual (com o TLS do certbot)"
else
  backup=""
  [[ -f "$DISPONIVEL" ]] && { backup="$DISPONIVEL.anterior-$(date '+%Y%m%d%H%M%S')"; cp -p "$DISPONIVEL" "$backup"; }
  install -m 644 "$gerado" "$DISPONIVEL"
  ln -sfn "$DISPONIVEL" "$ATIVO"
  if nginx -t 2>&1; then
    systemctl reload nginx
    printf '%s\n' "$sha_novo" > "$MARCA"
    log "site instalado (nginx recarregado)"
  else
    aviso "nginx -t falhou; voltando ao anterior"
    if [[ -n "$backup" ]]; then cp -p "$backup" "$DISPONIVEL"; else rm -f -- "$ATIVO" "$DISPONIVEL"; fi
    nginx -t >/dev/null 2>&1 && systemctl reload nginx || true
    fail "configuração inválida; nada foi recarregado com ela"
  fi
fi

nomes=()
resolve "$DOMINIO" && nomes+=(-d "$DOMINIO") || aviso "$DOMINIO ainda não resolve para $VPS_IP (DNS propagando?)"
resolve "$DOMINIO_WWW" && nomes+=(-d "$DOMINIO_WWW") || log "$DOMINIO_WWW ainda não resolve para $VPS_IP"
if ((${#nomes[@]} == 0)); then
  aviso "sem DNS: o certificado fica para o próximo deploy"
  exit 0
fi
# Falha do certbot não derruba o deploy do Fuse Aprova: só avisa.
if certbot --nginx --non-interactive --agree-tos -m "$EMAIL" --cert-name "$DOMINIO" \
     --keep-until-expiring --expand --redirect "${nomes[@]}"; then
  nginx -t >/dev/null 2>&1 && systemctl reload nginx
  printf '%s\n' "$sha_novo" > "$MARCA"
  log "HTTPS ok: https://$DOMINIO"
else
  aviso "o certbot falhou para $DOMINIO; veja /var/log/letsencrypt/letsencrypt.log"
fi
