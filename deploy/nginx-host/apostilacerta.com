# =============================================================================
# Site do nginx do HOST para a segunda marca (D68): apostilacerta.com
# (/etc/nginx/sites-available/apostilacerta.com, link em sites-enabled)
#
# Instalado pelo deploy/setup-apostila.sh (job "nginx do host e HTTPS"). O
# `certbot --nginx` acrescenta os blocos 443 e o redirecionamento HTTP -> HTTPS.
# Não edite na VPS: mude aqui e rode o workflow de novo.
#
# - apostilacerta.com      -> 127.0.0.1:3600 com o Host original (o nginx do
#                             container escolhe o site da apostila pelo Host)
# - www.apostilacerta.com  -> 301 para https://apostilacerta.com
# =============================================================================

server {
    listen 80;
    listen [::]:80;
    server_name apostilacerta.com;

    server_tokens off;
    access_log off;
    client_max_body_size 1m;

    location / {
        proxy_pass http://127.0.0.1:3600;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header Connection "";
        # Sobrescreve os cabeçalhos de IP com o IP real (o rate limit da API usa este).
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Real-Port $remote_port;
        proxy_set_header X-Forwarded-For $remote_addr;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
        proxy_connect_timeout 5s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
        proxy_next_upstream off;
    }
}

server {
    listen 80;
    listen [::]:80;
    server_name www.apostilacerta.com;
    server_tokens off;
    access_log off;
    return 301 https://apostilacerta.com$request_uri;
}
