# Portfólio Steve / Mellonry — continuação (2026-11-18 12:25)

Leia antes: `README.md` (estrutura, painel, Docker, túnel, backup).

Arquivamento: a conversa anterior rodou na extensão do VS Code, sem id de sessão do app. Não há o que arquivar automaticamente.

Sem worktree: edite direto na pasta; nada de branch, worktree ou commit sem pedido.

## Objetivo
Portfólio pessoal do Steve com a identidade da Mellonry (paleta #17212B, #EAE3D3, #F44240, #16222C), editável por painel admin, publicado no servidor local.

## Estado verificado (2026-11-18)
- Site novo: Node/Express + EJS em `site/`, lendo o PocketBase (`pocketbase/`, v0.40.6). Conteúdo inicial em `pocketbase/pb_migrations/`.
- Rodando no servidor do Steve com `docker compose`: site na porta 5555, painel na 5556.
- `https://steve.dev.br` serve o site novo pela Cloudflare (Cloudflare Tunnel, `cloudflared` instalado fora do Docker). Na rede de casa o DNS do roteador ainda tinha cache antigo.
- Painel em `https://port-admin.steve.dev.br/_/`, funcionando (a raiz `/` dá 404 do PocketBase, é normal).
- O site antigo (container `portfolio-web`, nginx na porta 3000) segue no ar, movido para `port-old.steve.dev.br`. O Steve escreveu "port-old.stevedev.br", sem o ponto; não foi confirmado como está no túnel.
- Mudanças locais ainda sem commit.

## Decidido pelo usuário
- Sem preços no catálogo; "fundador" fora dos textos; voz pessoal com o toque Mellonry.
- Stack em uma linha que rola sozinha.
- Portas 5555 (site) e 5556 (painel), também no túnel.

## Próximos passos
1. **Pedido atual (2026-11-23):**
   a. Trocar o WhatsApp para **+55 48 8428-9855**. O número vem do campo `whatsapp` da coleção `configuracoes`: altere no painel ou numa nova migração, e atualize o valor inicial em `pocketbase/pb_migrations/1763400000_conteudo_inicial.js`. Em `site/views/index.ejs`, a formatação `waFmt` espera 13 dígitos, e o número novo tem 12 (sem o 9 na frente): ajuste para mostrar `(48) 8428-9855`.
   b. Remover a etiqueta sobre a foto ("Steve Thomas / Full-Stack Dev · Mellonry"): o bloco `.hero-tag` em `site/views/index.ejs` e o CSS dele em `site/public/css/style.css`.
   c. Melhorar a responsividade, principalmente o menu mobile (`.nav-links`/`.burger` em `style.css`, abaixo de 900px; JS em `site/public/js/script.js`). Confira com o Chrome headless em 390 e 768 px de largura, com o menu aberto.
   Depois, rode `docker compose up -d --build` no servidor.
   (Já entregue: a descrição para o Workana.)
2. Sugerido e não feito: proteger `port-admin` com Cloudflare Access; redirecionar `/` do painel para `/_/`.

## Não refazer
- Redesign, painel PocketBase, docker-compose, portas, túnel: já feitos e no ar.

## Precisa de nova aprovação
- Commit/push das mudanças (o `index.html` saiu da raiz; GitHub Pages, se ainda ativo, quebraria).
- Parar/remover o container `portfolio-web`.
