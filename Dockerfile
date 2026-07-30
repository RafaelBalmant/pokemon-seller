# Stage 1: Build
FROM node:22-alpine AS builder

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:stable-alpine AS runner

# Instala certificados SSL + envsubst para runtime
RUN apk add --no-cache ca-certificates openssl gettext

# Copia os arquivos buildados
COPY --from=builder /app/dist /usr/share/nginx/html

# Template do Nginx com placeholder ${API_KEY}
RUN cat > /etc/nginx/conf.d/default.conf.template <<EOF
server {
    listen       80;
    server_name  pokemon-seller.balmantrafael.com;
    root   /usr/share/nginx/html;
    index  index.html;

    resolver 8.8.8.8 1.1.1.1 valid=300s;
    resolver_timeout 10s;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    location /api/pokemon-tcg/ {
        rewrite ^/api/pokemon-tcg/(.*)$ /v2/\$1 break;
        proxy_pass https://api.pokemontcg.io;
        proxy_set_header X-Api-Key \${API_KEY};
        proxy_ssl_verify off;        proxy_ssl_protocols TLSv1.2 TLSv1.3;
        proxy_ssl_ciphers HIGH:!aNULL:!MD5;
        proxy_ssl_server_name on;
        proxy_ssl_name api.pokemontcg.io;    }

    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff2?)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
server {
    listen 80 default_server;
    server_name _;
    return 301 https://pokemon-seller.balmantrafael.com;
}
EOF

EXPOSE 80

CMD ["/bin/sh", "-c", "envsubst '${API_KEY}' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf && nginx -g 'daemon off;'"]