/// <reference path="../pb_data/types.d.ts" />

// Cria as coleções do portfólio e cadastra o conteúdo inicial do site.
// Roda uma única vez, na primeira inicialização do PocketBase.

migrate((app) => {
  const publico = (filtro) => ({ listRule: filtro, viewRule: filtro, createRule: null, updateRule: null, deleteRule: null });
  const ordem = { name: "ordem", type: "number", help: "Posição na lista (menor aparece primeiro)" };
  const visivel = { name: "visivel", type: "bool" };
  const imagem = (name) => ({ name, type: "file", maxSelect: 1, maxSize: 10485760, mimeTypes: ["image/jpeg", "image/png", "image/webp", "image/svg+xml"] });

  const criar = (def) => { const c = new Collection(def); app.save(c); return c; };

  // ---------- configurações gerais (um único registro) ----------
  const config = criar({
    type: "base", name: "configuracoes", ...publico(""),
    fields: [
      { name: "disponivel", type: "bool" },
      { name: "hero_saudacao", type: "text" },
      { name: "hero_nome", type: "text" },
      { name: "hero_texto", type: "editor" },
      { name: "nome_completo", type: "text" },
      { name: "cargo", type: "text" },
      { name: "hero_destaques", type: "text" },
      imagem("foto"),
      { name: "sobre_mim", type: "editor" },
      { name: "sobre_mellonry", type: "editor" },
      { name: "trajetoria_titulo", type: "text" },
      { name: "projetos_titulo", type: "text" },
      { name: "servicos_titulo", type: "text" },
      { name: "servicos_subtitulo", type: "text" },
      { name: "processo_titulo", type: "text" },
      { name: "processo_texto", type: "text" },
      { name: "citacao", type: "text" },
      { name: "stack_titulo", type: "text" },
      { name: "contato_texto", type: "text" },
      { name: "whatsapp", type: "text" },
      { name: "whatsapp_mensagem", type: "text" },
      { name: "email", type: "email" },
      { name: "instagram", type: "text" },
      { name: "linkedin", type: "text" },
      { name: "github", type: "text" },
      { name: "curriculo", type: "file", maxSelect: 1, maxSize: 20971520, mimeTypes: ["application/pdf"] },
    ],
  });

  const pilares = criar({
    type: "base", name: "pilares", ...publico("visivel = true"),
    fields: [{ name: "titulo", type: "text", required: true }, { name: "descricao", type: "text" }, ordem, visivel],
  });

  const experiencias = criar({
    type: "base", name: "experiencias", ...publico("visivel = true"),
    fields: [
      { name: "periodo", type: "text", help: "Ex.: Agora, 2024 — 2025, Antes" },
      { name: "titulo", type: "text", required: true },
      { name: "cargo", type: "text" },
      { name: "descricao", type: "text" },
      { name: "tags", type: "text", help: "Separadas por vírgula" },
      { name: "destaque", type: "bool", help: "Mostra o período em vermelho" },
      ordem, visivel,
    ],
  });

  const projetos = criar({
    type: "base", name: "projetos", ...publico("visivel = true"),
    fields: [
      { name: "titulo", type: "text", required: true },
      { name: "descricao", type: "text" },
      { name: "tags", type: "text", help: "Separadas por vírgula" },
      { name: "link", type: "url" },
      { name: "status", type: "select", maxSelect: 1, values: ["publicado", "em breve"] },
      ordem, visivel,
    ],
  });

  const categorias = criar({
    type: "base", name: "categorias_servico", ...publico("visivel = true"),
    fields: [{ name: "nome", type: "text", required: true }, { name: "introducao", type: "text" }, ordem, visivel],
  });

  const servicos = criar({
    type: "base", name: "servicos", ...publico("visivel = true"),
    fields: [
      { name: "categoria", type: "relation", collectionId: categorias.id, maxSelect: 1, required: true, cascadeDelete: true },
      { name: "titulo", type: "text", required: true },
      { name: "descricao", type: "text" },
      { name: "itens", type: "editor", help: "Use uma lista com marcadores" },
      ordem, visivel,
    ],
  });

  const passos = criar({
    type: "base", name: "passos", ...publico("visivel = true"),
    fields: [{ name: "titulo", type: "text", required: true }, { name: "descricao", type: "text" }, ordem, visivel],
  });

  const stack = criar({
    type: "base", name: "stack", ...publico("visivel = true"),
    fields: [
      { name: "nome", type: "text", required: true },
      { name: "icone_url", type: "url", help: "Link de um ícone (ex.: devicon). Ou envie um arquivo abaixo." },
      imagem("icone"),
      ordem, visivel,
    ],
  });

  // ---------- conteúdo inicial ----------
  const add = (col, data) => {
    const r = new Record(col);
    for (const k in data) r.set(k, data[k]);
    app.save(r);
    return r;
  };
  const lista = (itens, extra = {}) => itens.forEach((d, i) => add(extra.col, { ...d, ordem: i + 1, visivel: true }));
  const ul = (itens) => "<ul>" + itens.map((i) => `<li>${i}</li>`).join("") + "</ul>";

  add(config, {
    disponivel: true,
    hero_saudacao: "Oi, eu sou",
    hero_nome: "Steve",
    hero_texto: "<p>Sou desenvolvedor full-stack e gosto de entender pessoas antes de escrever código. Pela <strong>Mellonry</strong>, construo sites, sistemas web e software <mark>do zero, sob medida</mark> — do jeito que o seu negócio trabalha.</p>",
    nome_completo: "Steve Thomas",
    cargo: "Full-Stack Dev · Mellonry",
    hero_destaques: "Ciência da Computação · Univali | Bolsista CNPq | Sites · Sistemas web · Software sob medida",
    sobre_mim: "<p>Sou apaixonado por tecnologia e desenvolvimento de software, com experiência em projetos web no front-end e no back-end. Minha trajetória começou no curso técnico em Informática, quando já atuava como desenvolvedor freelancer.</p><p>Hoje curso <strong>Ciência da Computação na Univali</strong>, sou bolsista de Iniciação Tecnológica do <strong>CNPq</strong>. Foi juntando tudo isso que nasceu a Mellonry: o meu jeito de fazer software — de perto, conversando, como amigo.</p>",
    sobre_mellonry: "<p>Nas histórias antigas, existiam portas que só se abriam para quem dissesse a palavra certa. Não era um feitiço complicado — a palavra era, simplesmente, <em>amigo</em>.</p><p>Acredito que tecnologia boa não começa no código: começa na conversa. Nada de pacotes prontos ou templates reaproveitados. Cada projeto é construído do zero, para resolver um problema real — o seu.</p>",
    trajetoria_titulo: "Do primeiro freela até *aqui*.",
    projetos_titulo: "Coisas que eu *construí*.",
    servicos_titulo: "Três frentes. *Um só jeito* de trabalhar: do seu jeito.",
    servicos_subtitulo: "Cada projeto recebe uma proposta sob medida, por escrito, antes de começar.",
    processo_titulo: "Da ideia ao sistema no ar, *em cinco passos* claros.",
    processo_texto: "Você acompanha cada etapa de perto e aprova antes de seguirmos. Sem surpresas, sem caixa-preta.",
    citacao: "Um bom sistema não se impõe à sua rotina. Ele se encaixa nela.",
    stack_titulo: "Minha *stack*.",
    contato_texto: "Conte o que você precisa. Em até 2 dias úteis você recebe uma proposta sob medida — sem compromisso.",
    whatsapp: "5549991181131",
    whatsapp_mensagem: "Olá, Steve! Vim pelo site e quero conversar sobre um projeto.",
    email: "contato@steve.dev.br",
    instagram: "mellon.ry",
    linkedin: "stevepagno",
    github: "steve-pagno",
  });

  lista([
    { titulo: "100% customizado", descricao: "Nada de template: tudo pensado para você." },
    { titulo: "Contato direto", descricao: "Você fala comigo, quem desenvolve." },
    { titulo: "Qualquer tela", descricao: "Celular, tablet e computador." },
    { titulo: "Pronto para crescer", descricao: "Arquitetura que acompanha sua evolução." },
  ], { col: pilares });

  lista([
    { periodo: "Agora", destaque: true, titulo: "Mellonry", cargo: "Meu estúdio de software", descricao: "Onde atendo cada cliente de perto: sites, sistemas web e software sob medida, da conversa inicial à entrega." },
    { periodo: "Agora", titulo: "CNPq", cargo: "Bolsista de Iniciação Tecnológica", descricao: "Pesquisa e desenvolvimento aplicados em paralelo à graduação." },
    { periodo: "Em curso", titulo: "Univali", cargo: "Ciência da Computação", descricao: "Base sólida em algoritmos, engenharia de software e sistemas." },
    { periodo: "Antes", titulo: "Big Boss Cloud", cargo: "Desenvolvedor Full-Stack (estágio)", descricao: "Desenvolvimento e manutenção do CRM da empresa, aprimorando funcionalidades e interface.", tags: "HTML, CSS / Bootstrap, jQuery, PHP · CodeIgniter, MySQL" },
    { periodo: "Antes", titulo: "RS Telecom", cargo: "Suporte Técnico", descricao: "Suporte aos técnicos de campo na instalação e reparo de Vivo Fibra, TV e telefonia fixa." },
    { periodo: "Início", titulo: "Técnico em Informática", cargo: "Desenvolvedor Freelancer", descricao: "Onde tudo começou: primeiros projetos web para clientes reais." },
  ], { col: experiencias });

  lista([
    { titulo: "Meu Primeiro Alô", descricao: "Plataforma para maternidades e hospitais aplicarem e gerenciarem o teste da orelhinha.", tags: "Sistema web, Saúde", link: "https://meuprimeiroalo.com.br", status: "publicado" },
    { titulo: "Dashboard CSV", descricao: "Painel para análise de dados a partir de arquivos CSV, com gráficos e filtros interativos.", tags: "Python, Streamlit", link: "https://dashboard-csv-steve.streamlit.app/", status: "publicado" },
    { titulo: "QueenBank", descricao: "Simulação de um sistema bancário completo, com contas e operações persistidas em banco.", tags: "PHP, MySQL", status: "em breve" },
  ], { col: projetos });

  const catalogo = [
    ["Sites", "A primeira impressão do seu negócio acontece online. Faço com que ela seja inesquecível.", [
      ["Landing Page", "Uma página única e objetiva, com uma só missão: transformar visitantes em contatos.", ["Design exclusivo e persuasivo", "Botão de WhatsApp e formulário", "Rápida e otimizada para celular", "Analytics e Pixel"]],
      ["Site Institucional", "A casa digital da sua empresa: transmite credibilidade e mostra quem você é.", ["Home, Sobre, Serviços e Contato", "Painel para editar textos e imagens", "SEO para ser encontrado no Google", "Mapa, redes sociais e formulário"]],
      ["Loja Virtual", "Venda 24 horas por dia com uma loja feita para a sua marca — não uma cópia de tantas outras.", ["Catálogo com filtros", "Carrinho e checkout simplificado", "Pix, cartão e boleto", "Frete e gestão de pedidos"]],
      ["Portal e Blog", "Conteúdo que atrai, educa e posiciona sua marca como referência.", ["Categorias e tags", "Área de autores e editores", "SEO avançado por artigo", "Captura de e-mails e newsletter"]],
    ]],
    ["Sistemas web", "Ferramentas que trabalham por você, acessíveis de qualquer lugar, a qualquer hora.", [
      ["Portal do Cliente", "Uma área exclusiva onde seus clientes resolvem tudo sozinhos.", ["Login seguro e perfis de acesso", "Pedidos, documentos e histórico", "Chamados com acompanhamento", "Notificações por e-mail"]],
      ["Agendamento Online", "Sua agenda aberta 24 horas: o cliente escolhe o horário e você só aparece para atender.", ["Agenda por profissional e serviço", "Lembretes automáticos", "Pagamento antecipado opcional", "Painel de gestão de horários"]],
      ["Dashboards e Painéis", "Os números do seu negócio em uma tela clara, para decidir com dados.", ["Indicadores e gráficos atualizados", "Filtros por período, equipe e produto", "Relatórios em PDF e Excel", "Permissões por usuário"]],
      ["Plataforma SaaS / MVP", "Tirar do papel uma primeira versão do seu produto, pronta para validar com clientes reais.", ["Cadastro de usuários e planos", "Cobrança recorrente", "Painel administrativo completo", "Base técnica pronta para escalar"]],
    ]],
    ["Sistemas para empresas", "Software que se adapta à sua operação, e não o contrário. Menos planilhas, mais controle.", [
      ["Gestão Integrada (ERP)", "Toda a empresa em um só lugar, com informações que conversam entre si.", ["Contas a pagar e receber", "Compras, vendas e faturamento", "Clientes e fornecedores", "Módulos escolhidos por você"]],
      ["CRM e Funil de Vendas", "Nenhum cliente esquecido, nenhuma oportunidade perdida no caminho.", ["Funil visual por etapas", "Histórico completo de cada cliente", "Tarefas, lembretes e follow-ups", "Metas e desempenho da equipe"]],
      ["Estoque e Logística", "Saiba exatamente o que entra, o que sai e o que precisa ser reposto.", ["Entradas, saídas e inventário", "Alertas de estoque mínimo", "Leitura de código de barras", "Múltiplos depósitos"]],
      ["Integrações e Automações", "Seus sistemas atuais conectados, sem digitação dupla.", ["Integração via APIs", "Emissores de nota fiscal", "Rotinas e relatórios automáticos", "Migração de planilhas"]],
    ]],
  ];
  catalogo.forEach(([nome, introducao, itens], ci) => {
    const cat = add(categorias, { nome, introducao, ordem: ci + 1, visivel: true });
    itens.forEach(([titulo, descricao, li], si) =>
      add(servicos, { categoria: cat.id, titulo, descricao, itens: ul(li), ordem: si + 1, visivel: true }));
  });

  lista([
    { titulo: "Conversa inicial", descricao: "Um bate-papo sem compromisso para entender seu negócio e o problema a resolver." },
    { titulo: "Proposta sob medida", descricao: "Escopo, prazo e investimento por escrito — em até 2 dias úteis." },
    { titulo: "Design e protótipo", descricao: "Você vê as telas antes de uma linha de código. Ajustes aqui custam pouco." },
    { titulo: "Desenvolvimento", descricao: "Entregas parciais para você testar e opinar ao longo do caminho." },
    { titulo: "Entrega e suporte", descricao: "Tudo no ar, equipe treinada e eu por perto para evoluções." },
  ], { col: passos });

  const devicon = (p) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${p}`;
  lista([
    { nome: "HTML5", icone_url: devicon("html5/html5-original.svg") },
    { nome: "CSS3", icone_url: devicon("css3/css3-original.svg") },
    { nome: "JavaScript", icone_url: devicon("javascript/javascript-original.svg") },
    { nome: "React", icone_url: devicon("react/react-original.svg") },
    { nome: "Node.js", icone_url: devicon("nodejs/nodejs-original.svg") },
    { nome: "PHP", icone_url: devicon("php/php-original.svg") },
    { nome: "Python", icone_url: devicon("python/python-original.svg") },
    { nome: "MySQL", icone_url: devicon("mysql/mysql-original.svg") },
    { nome: "MongoDB", icone_url: devicon("mongodb/mongodb-original.svg") },
  ], { col: stack });
}, (app) => {
  for (const nome of ["servicos", "categorias_servico", "stack", "passos", "projetos", "experiencias", "pilares", "configuracoes"]) {
    try { app.delete(app.findCollectionByNameOrId(nome)); } catch (_) {}
  }
});
