# Portfólio · Steve Thomas (Mellonry)

Site pessoal com painel de administração para editar todo o conteúdo sem mexer em código.

```
pocketbase/   banco + painel admin (PocketBase) e o conteúdo inicial (pb_migrations/)
site/         servidor Node/Express que gera o HTML a partir do banco
  views/      template da página (index.ejs)
  public/     css, js, imagens e currículo padrão
```

## Subir no servidor

```bash
cp .env.example .env      # defina e-mail e senha do painel
docker compose up -d --build
```

- Site: `http://<servidor>:5555`
- Painel: `http://<servidor>:5556/_/` (entre com o e-mail e a senha do `.env`)

Na primeira vez, o banco é criado já com todo o conteúdo atual do site.

## O que dá para editar no painel

| Coleção | O que é |
|---|---|
| `configuracoes` | Textos do topo, bio, títulos das seções, foto, currículo e contatos (registro único) |
| `experiencias` | Linha do tempo da trajetória |
| `projetos` | Lista de projetos (status `em breve` mostra sem link) |
| `categorias_servico` / `servicos` | Abas e cards do catálogo da Mellonry |
| `passos` | Etapas do "Como trabalho" |
| `pilares` | Os 4 diferenciais da seção Sobre |
| `stack` | Tecnologias da faixa que rola |

Todos os itens de lista têm **ordem** (menor aparece primeiro) e **visivel** (desmarque para ocultar sem apagar).

Nos títulos, `*texto*` vira **negrito** e `_texto_` vira *itálico*. Em `hero_destaques`, separe os itens com `|`.

As mudanças aparecem no site em até 10 segundos (`CACHE_SECONDS`).

## Publicar na internet (servidor em casa)

Sem abrir portas no roteador, use um Cloudflare Tunnel:

1. No painel da Cloudflare: Zero Trust → Networks → Tunnels → criar túnel e copiar o token.
2. Coloque o token em `CLOUDFLARE_TUNNEL_TOKEN` no `.env`.
3. No túnel, em *Public Hostnames*, aponte `steve.dev.br` para `http://localhost:5555` (e, se quiser, `admin.steve.dev.br` para `http://localhost:5556`).
4. `docker compose --profile tunnel up -d`

## Backup

Todo o conteúdo e os arquivos enviados ficam no volume `pb_data`:

```bash
docker compose run --rm -v "$PWD":/backup --entrypoint tar pocketbase czf /backup/pb_backup.tgz -C /pb pb_data
```

O próprio painel também tem backups em Settings → Backups.

## Desenvolvimento local sem Docker

```bash
cd site && npm install
PB_URL=http://127.0.0.1:8090 npm run dev
```
