import express from 'express';
import { Readable } from 'node:stream';

const PB_URL = (process.env.PB_URL || 'http://127.0.0.1:8090').replace(/\/$/, '');
const PORT = Number(process.env.PORT || 3000);
const CACHE_MS = Number(process.env.CACHE_SECONDS ?? 10) * 1000;

const app = express();
app.set('view engine', 'ejs');
app.set('views', new URL('./views', import.meta.url).pathname);
app.disable('x-powered-by');
app.use(express.static(new URL('./public', import.meta.url).pathname, { maxAge: '1h' }));

// ---------- leitura do PocketBase ----------
async function list(collection, params = {}) {
  const opts = { perPage: '200', sort: 'ordem', ...params };
  const qs = new URLSearchParams(Object.entries(opts).filter(([, v]) => v !== ''));
  const res = await fetch(`${PB_URL}/api/collections/${collection}/records?${qs}`);
  if (!res.ok) throw new Error(`${collection}: HTTP ${res.status}`);
  return (await res.json()).items;
}

async function loadContent() {
  const [configs, pilares, experiencias, projetos, categorias, servicos, passos, stack] = await Promise.all([
    list('configuracoes', { perPage: '1', sort: '' }),
    list('pilares'),
    list('experiencias'),
    list('projetos'),
    list('categorias_servico'),
    list('servicos'),
    list('passos'),
    list('stack'),
  ]);
  const cfg = configs[0] || {};
  return {
    cfg,
    pilares,
    experiencias,
    projetos,
    passos,
    stack,
    categorias: categorias
      .map((c) => ({ ...c, servicos: servicos.filter((s) => s.categoria === c.id) }))
      .filter((c) => c.servicos.length),
  };
}

let cache = { data: null, at: 0 };
async function getContent() {
  if (cache.data && Date.now() - cache.at < CACHE_MS) return cache.data;
  try {
    cache = { data: await loadContent(), at: Date.now() };
  } catch (err) {
    console.error('Falha ao ler o PocketBase:', err.message);
    if (!cache.data) throw err; // sem cópia anterior para mostrar
  }
  return cache.data;
}

// ---------- helpers para o template ----------
const escapeHtml = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const helpers = {
  esc: escapeHtml,
  // *negrito* e _itálico_ em campos de texto simples
  fmt: (s) => escapeHtml(s).replace(/\*(.+?)\*/g, '<strong>$1</strong>').replace(/_(.+?)_/g, '<em>$1</em>'),
  tags: (s) => String(s || '').split(',').map((t) => t.trim()).filter(Boolean),
  file: (rec, field) => (rec?.[field] ? `/files/${rec.collectionId}/${rec.id}/${encodeURIComponent(rec[field])}` : null),
  pad: (n) => String(n).padStart(2, '0'),
  digits: (s) => String(s || '').replace(/\D/g, ''),
  year: () => new Date().getFullYear(),
};

// ---------- rotas ----------
app.get('/', async (_req, res) => {
  try {
    res.render('index', { ...(await getContent()), ...helpers });
  } catch {
    res.status(503).send('<h1 style="font-family:sans-serif">Site em manutenção — volte em instantes.</h1>');
  }
});

// arquivos enviados pelo painel (foto, currículo, ícones)
app.get('/files/:col/:id/:name', async (req, res) => {
  const { col, id, name } = req.params;
  const upstream = await fetch(`${PB_URL}/api/files/${encodeURIComponent(col)}/${encodeURIComponent(id)}/${encodeURIComponent(name)}`).catch(() => null);
  if (!upstream?.ok) return res.sendStatus(404);
  for (const h of ['content-type', 'content-length', 'content-disposition']) {
    const v = upstream.headers.get(h);
    if (v) res.setHeader(h, v);
  }
  res.setHeader('cache-control', 'public, max-age=86400');
  Readable.fromWeb(upstream.body).pipe(res);
});

app.get('/healthz', (_req, res) => res.send('ok'));

app.listen(PORT, () => console.log(`Site em http://localhost:${PORT} · PocketBase: ${PB_URL}`));
