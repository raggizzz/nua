# Subir o Nua na VPS

Requisitos: Docker e Docker Compose na VPS.

```sh
mkdir nua && cd nua
# copie docker-compose.yml e .env.example desta pasta para cá
cp .env.example .env
nano .env                      # preencha NUA_PUBLIC_URL e NUA_SECRET (openssl rand -hex 32)
sed -i 's/USUARIO/seu-usuario-dockerhub/' docker-compose.yml
mkdir -p data/files data/db && sudo chown -R 1000:1000 data
docker compose up -d
```

Atualizar para a versão mais nova:

```sh
docker compose pull && docker compose up -d
```

Se a imagem no Docker Hub for privada, rode `docker login` na VPS antes do `pull`.
O banco (SQLite) e os anexos ficam em `./data` — faça backup dessa pasta.
