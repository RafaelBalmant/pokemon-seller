#!/bin/bash
set -e

echo "🚀 Atualizando Pokémon Seller..."

# Ler a chave do .env (se existir)
if [ -f .env ]; then
  API_KEY=$(grep VITE_POKEMON_TCG_API_KEY .env | cut -d '=' -f2)
else
  read -sp "Digite a API key da Pokémon TCG: " API_KEY
  echo ""
fi

# Parar e remover o container antigo
docker stop pokemon-seller && docker rm pokemon-seller 2>/dev/null || true

# Baixar a nova imagem
docker pull balmantrafael/pokemon-seller:latest

# Rodar o container com a chave em runtime
docker run -d \
  --name pokemon-seller \
  -p 80:80 \
  -e API_KEY="$API_KEY" \
  --restart unless-stopped \
  balmantrafael/pokemon-seller:latest

echo ""
echo "✅ Pokémon Seller atualizado com sucesso!"
echo "   Acesse: https://pokemon-seller.balmantrafael.com"

sleep 2
if curl -s -o /dev/null -w "%{http_code}" http://localhost | grep -q "200\|301\|302"; then
  echo "   Status: Online 🟢"
else
  echo "   ⚠️  Verifique o log: docker logs pokemon-seller"
fi