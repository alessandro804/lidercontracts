// MONTAR A AJUDA · dos guias para as paginas, nas tres linguas
//   node _ajuda/montar.js
// Escreve ajuda/, en/help/ e es/ayuda/, o indice da busca, o sitemap e o link "Ajuda" das outras paginas.
// O topo e o rodape sao os do proprio site, tirados da pagina de ferramentas gratis de cada lingua.
// Pasta que comeca com _ o GitHub Pages nao publica.
'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const RAIZ = path.join(__dirname, '..'), SITE = 'https://lidercontracts.com', DIA = '2026-12-30';
// o guia que mudou depois leva o dia dele: pagina, dados para o Google e sitemap
const MUDOU = { criar: '2026-12-31', negocio: '2026-12-31', senha: '2026-12-31', entrar: '2026-12-31', codigo: '2026-12-31' };
const G = { pt: require('./guias/pt'), en: require('./guias/en'), es: require('./guias/es') }, LINGUAS = ['pt', 'en', 'es'];
const conversas = require('./conversas.json');
const janela = {}; new Function('window', fs.readFileSync(path.join(RAIZ, 'app', 'textos.js'), 'utf8'))(janela);
const h = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const erros = [], digital = (f) => crypto.createHash('sha256').update(fs.readFileSync(path.join(RAIZ, f))).digest('hex').slice(0, 10);
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const dia = (l, id) => new Intl.DateTimeFormat({ pt: 'pt-BR', en: 'en-US', es: 'es-US' }[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date((MUDOU[id] || DIA) + 'T00:00:00Z'));

const TRACOS = {
  comecar: 'M5 21V4M5 4h13l-3 4 3 4H5', documentos: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8ZM14 3v5h5M9 13h6M9 17h4', cliente: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21a8 8 0 0 1 16 0', receber: 'M3 7h18v11H3ZM3 11h18M7 15h3',
  pagina: 'M4 5h16v14H4ZM4 15l4-4 4 4 3-3 5 5M15.500 9.500h.01', conta: 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6ZM9 12l2 2 4-4', lupa: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4', seta: 'm9 6 6 6-6 6', abre: 'm6 9 6 6 6-6', elo: 'M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1', mais: 'M12 5v14M5 12h14', lente: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', aviso: 'M12 8v5M12 16.500h.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z', toca: 'M8 5v14l11-7Z', fecha: 'M6 6l12 12M18 6 6 18',
};
const icone = (n, c) => `<svg${c ? ` class="${c}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${TRACOS[n]}"/></svg>`;
function tamanho(f) { const b = fs.readFileSync(f); const t = b.toString('latin1', 12, 16); if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; if (t === 'VP8X') return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1]; const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }

const pedaco = (l) => { const s = fs.readFileSync(path.join(RAIZ, { pt: 'ferramentas-gratis', en: 'en/free-tools', es: 'es/herramientas-gratis' }[l], 'index.html'), 'utf8'); return { topo: s.match(/<header class="topo"[\s\S]*?<\/header>/)[0], pe: s.match(/<footer class="rodape">[\s\S]*?<\/footer>/)[0], medir: s.match(/<script src="\/assets\/medir\.js[^>]*><\/script>/)[0], casa: s.match(/<script src="\/assets\/home-us\.js[^>]*><\/script>/)[0], css: s.match(/<link rel="stylesheet" href="\/assets\/site-us\.css[^>]*>/)[0] }; };
const urlDe = (l, id) => { const g = G[l]; if (!id) return `/${g.raiz}/`; if (g.assuntos[id] && !g.guias[id]) return `/${g.raiz}/${g.assuntos[id][0]}/`; const x = g.guias[id]; return `/${g.raiz}/${g.assuntos[x[0]][0]}/${x[1]}/`; };
const assuntoUrl = (l, a) => `/${G[l].raiz}/${G[l].assuntos[a][0]}/`;
const doAssunto = (l, a) => Object.keys(G[l].guias).filter((id) => G[l].guias[id][0] === a);

function linha(t, l, onde, sem) {
  const g = G[l], textos = janela.LC_TEXTOS[g.app], zap = pecas[l].pe.match(/https:\/\/wa\.me\/[^"]+/)[0];
  const botao = (k) => { let v = k.split('.').reduce((a, x) => a && a[x], textos); if (Array.isArray(v)) v = v.join(''); if (typeof v !== 'string') { erros.push(onde + ': texto que nao existe ' + k); return '?'; } return v; };
  let s = h(t).replace(/\{([\w.]+)\}/g, (_, k) => (sem ? h(botao(k)) : `<b class="bt">${h(botao(k))}</b>`));
  if (sem) return s.replace(/\*\*|\(\(\d\)\) ?/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\(\((\d)\)\)/g, (_, n) => `<i class="n" aria-label="${h(g.tela.numero.replace('{n}', n))}">${n}</i>`);
  return s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, x, u) => {
    if (u === 'zap') return `<a href="${zap}" target="_blank" rel="noopener">${x}</a>`;
    if (/^(https:|\/)/.test(u)) { if (u[0] === '/' && !fs.existsSync(path.join(RAIZ, u.split('?')[0]))) erros.push(onde + ': pagina que nao existe ' + u); return `<a href="${u}"${u[0] === '/' ? '' : ' target="_blank" rel="noopener"'}>${x}</a>`; }
    if (!g.guias[u]) { erros.push(onde + ': guia que nao existe ' + u); return x; }
    return `<a href="${urlDe(l, u)}">${x}</a>`;
  });
}
// ── a conversa: o que saiu de conversas.json, desenhado como mensagem ──────
const zapear = (t) => h(t).replace(/\*([^*\n]+)\*/g, '<b>$1</b>').replace(/https:\/\/\S+/g, (u) => `<u>${u}</u>`).replace(/\n/g, '<br>');
function conversa(nome, l, onde) {
  const m = (conversas[l] || {})[nome], T = G[l].tela;
  if (!m) { erros.push(onde + ': conversa que nao existe ' + nome); return ''; }
  const onda = Array.from({ length: 26 }, (_, i) => `<i style="height:${4 + Math.round(13 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .43)))}px"></i>`).join('');
  const b = m.map((x) => x.audio ? `<p class="eu aj-audio"><span class="onda">${icone('toca')}<span aria-label="${h(T.audio)}">${onda}</span><small>${x.tempo}</small></span><em>${h(x.audio)}</em></p>` : x.eu ? `<p class="eu">${zapear(x.eu)}</p>` : x.encaminhada ? `<p class="eu" lang="en"><small class="enc">${h(T.encaminhada)}</small>${zapear(x.encaminhada)}</p>`
    : x.pdf ? `<p class="ele pdf"><span>PDF</span><b>${h(x.pdf)}</b></p>` : x.foto ? `<p class="eu aj-foto"><img src="/assets/ajuda/foto-${x.img}.webp" width="560" height="420" alt="" loading="lazy">${h(x.foto)}</p>` : `<p class="ele"${/^(Hi |Hello)/.test(x.ele) ? ' lang="en"' : ''}>${zapear(x.ele)}</p>`).join('');
  return `<figure class="aj-conversa" aria-label="${h(T.conversa)}"><div class="zap-topo"><img src="/assets/logo-lc-marca.png" width="28" height="28" alt=""><b translate="no">Lider Contracts</b></div><div class="zap">${b}</div><figcaption>${h(T.exemplo)}</figcaption></figure>`;
}
function imagem(nome, legenda, l, onde) {
  const T = G[l].tela, f = ['assets/ajuda/' + nome + '-' + l + '.webp', 'assets/ajuda/' + nome + '.webp'].find((x) => fs.existsSync(path.join(RAIZ, x)));
  if (!f) { erros.push(onde + ': imagem que nao existe ' + nome); return ''; }
  usadas.add(f);
  const [L, A] = tamanho(path.join(RAIZ, f));
  return `<figure class="aj-foto"><button type="button" class="zoom" aria-label="${h(T.ampliar + ': ' + legenda)}"><img src="/${f}?v=${digital(f)}" width="${L / 2}" height="${Math.round(A / 2)}" alt="${h(T.tela + ': ' + legenda)}" loading="lazy" decoding="async"><span>${icone('lente')}${h(T.ampliar)}</span></button><figcaption>${h(legenda)}</figcaption></figure>`;
}
// ── o guia, de texto para pagina ───────────────────────────────────────────
function corpo(id, l) {
  const g = G[l], onde = l + '/' + id, sai = [], indice = [], faq = [], usados = {}, linhas = g.guias[id][5].trim().split('\n'), eu = (t) => linha(t, l, onde);
  const lista = (i, re, tag) => { const li = []; while (i < linhas.length && re.test(linhas[i])) li.push(`<li>${eu(linhas[i++].replace(re, ''))}</li>`); return [i, `<${tag}>${li.join('')}</${tag}>`, li]; };
  for (let i = 0; i < linhas.length;) {
    const t = linhas[i]; let m;
    if (!t.trim()) { i++; continue; }
    if ((m = t.match(/^## (.+)/))) { let s = slug(m[1]); if (usados[s]) s += '-2'; usados[s] = 1; indice.push([s, m[1]]); sai.push(`<h2 id="${s}">${eu(m[1])}</h2>`); i++; continue; }
    if ((m = t.match(/^\[img (\S+)\] (.+)/))) {
      const f = imagem(m[1], m[2], l, onde); i++; while (linhas[i] === '') i++;
      // imagem com numeros: a explicacao anda ao lado dela
      if (/^- \(\(1\)\)/.test(linhas[i] || '')) { const [j, , li] = lista(i, /^- /, 'ul'); i = j; sai.push(`<div class="lado-a-lado">${f}<ul class="numeros">${li.join('')}</ul></div>`); } else sai.push(f);
      continue;
    }
    if ((m = t.match(/^\[conversa (\S+)\]/))) { sai.push(conversa(m[1], l, onde)); i++; continue; }
    if (/^\d+\. /.test(t)) { const [j, x] = lista(i, /^\d+\. /, 'ol'); i = j; sai.push(x); continue; }
    if (/^- /.test(t)) { const [j, x] = lista(i, /^- /, 'ul'); i = j; sai.push(x); continue; }
    if (/^! /.test(t)) { sai.push(`<p class="aviso">${icone('aviso')}<span>${eu(t.slice(2))}</span></p>`); i++; continue; }
    if (/^\? /.test(t)) { const q = []; while (i < linhas.length && /^\? /.test(linhas[i])) { const [p, r] = linhas[i++].slice(2).split(' | '); faq.push([linha(p, l, onde, true), linha(r, l, onde, true)]); q.push(`<details><summary>${eu(p)}${icone('mais')}</summary><p>${eu(r)}</p></details>`); } sai.push(`<div class="duvidas">${q.join('')}</div>`); continue; }
    if (/^[[{#]/.test(t) && !/^[[{][^\]}]+[\]}]/.test(t)) erros.push(onde + ': linha estranha ' + t);
    sai.push(`<p>${eu(t)}</p>`); i++;
  }
  return { html: sai.join('\n'), indice, faq, texto: linhas.map((x) => linha(x.replace(/^(## |- |\d+\. |! |\? )|^\[(img|conversa) \S+\] ?/, '').replace(' | ', ' '), l, onde, true)).join(' ') };
}

// palavras que a pessoa usa e que o guia nao escreve
const TAMBEM = {
  pt: { lembretes: 'cliente não pagou não paga calote atrasado devendo cobrar cobrança dívida', pagamento: 'recebi pagou pix zelle recibo baixa', orcamento: 'estimate proposta cotação preço quote', adendo: 'change order aditivo a mais extra', codigo: 'não consigo entrar login acessar sms não recebi', entrar: 'login acessar painel site', cancelar: 'dinheiro de volta estorno assinatura parar de pagar', planos: 'preço valor quanto custa mensalidade limite marca d’água', suporte: 'ajuda atendimento telefone contato humano', ingles: 'traduzir tradução mensagem', publica: 'site perfil conseguir clientes divulgar', negocio: 'logo cor endereço zelle dados', assinar: 'assinatura contrato validade link', preco: 'valor cobrar tabela', mudar: 'corrigir editar errado alterar', entendeu: 'erro errado áudio', encerrar: 'apagar excluir deletar conta dados', relatorio: 'imposto contador tax 1099', fotos: 'imagem vídeo instagram postar', criar: 'cadastro registrar começar', avaliacoes: 'review google estrelas', senha: 'esqueci password trocar' },
  en: { lembretes: 'client did not pay unpaid late overdue owes collect', pagamento: 'got paid zelle receipt mark', orcamento: 'quote proposal bid', adendo: 'extra work additional', codigo: 'cannot log in login sms access', entrar: 'login log in access', cancelar: 'money back subscription stop paying', planos: 'price cost how much limit watermark pricing', suporte: 'help human phone contact', ingles: 'translate message answer', publica: 'website profile find clients', negocio: 'logo color address zelle details', assinar: 'signature valid link', preco: 'rate price', mudar: 'edit fix wrong correct', entendeu: 'error mistake wrong voice', encerrar: 'delete remove account data', relatorio: 'tax taxes 1099 accountant', fotos: 'picture video instagram post', criar: 'sign up register start', avaliacoes: 'google stars rating', senha: 'forgot reset' },
  es: { lembretes: 'cliente no pagó no paga atrasado debe cobrar deuda', pagamento: 'recibí pagó zelle recibo', orcamento: 'estimate cotización precio propuesta', adendo: 'change order extra adicional', codigo: 'no puedo entrar login acceder sms', entrar: 'login acceder', cancelar: 'devolución dinero suscripción dejar de pagar', planos: 'precio cuánto cuesta mensualidad límite marca de agua', suporte: 'ayuda atención teléfono contacto humano', ingles: 'traducir traducción mensaje', publica: 'sitio perfil conseguir clientes', negocio: 'logo color dirección zelle datos', assinar: 'firma válida enlace', preco: 'tarifa precio', mudar: 'corregir editar mal modificar', entendeu: 'error equivocado audio', encerrar: 'borrar eliminar cuenta datos', relatorio: 'impuestos contador taxes 1099', fotos: 'imagen video instagram publicar', criar: 'registro registrarse empezar', avaliacoes: 'google estrellas opiniones', senha: 'olvidé clave cambiar' },
};
const pecas = Object.fromEntries(LINGUAS.map((l) => [l, pedaco(l)])), usadas = new Set(), paginas = [];
const trocarLinguas = (s, id, tipo) => s.replace(/<a href="[^"]*"[^>]*class="topo-link[^>]*>/g, (a) => { const limpo = a.replace(/ aria-current="\w+"/, ''); return LINGUAS.some((x) => a.includes(`href="/${G[x].raiz}/"`)) ? limpo.replace('>', ' aria-current="page">') : limpo; }).replace(/<nav class="linguas"[\s\S]*?<\/nav>/g, (nav) => nav.replace(/<a href="[^"]*"( aria-current="true")?([^>]*?) lang="(\w\w)[^"]*">/g, (a, _c, r, x) => a.replace(/href="[^"]*"/, `href="${tipo === 'assunto' ? assuntoUrl(x, id) : urlDe(x, id)}"`)));
const busca = (l, grande) => `<div class="aj-busca${grande ? ' grande' : ''}" role="search">${icone('lupa')}<input id="procura" type="search" autocomplete="off" enterkeyhint="search" placeholder="${h(G[l].tela.procurar)}" aria-label="${h(G[l].tela.procurar)}" role="combobox" aria-expanded="false" aria-controls="achados" aria-autocomplete="list"><div id="achados" role="listbox" hidden></div></div>`;
const socorro = (l) => { const T = G[l].tela, zap = pecas[l].pe.match(/https:\/\/wa\.me\/[^"]+/)[0]; return `<section class="socorro"><div><h2>${h(T.falta)}</h2><p>${h(T.falta_sub)}</p></div><a class="btn btn-preto" href="${zap}" target="_blank" rel="noopener">${h(T.falar)}</a></section>`; };

function pagina(l, { id, tipo, titulo, desc, miolo, dados, dentro }) {
  const g = G[l], P = pecas[l], u = (x) => SITE + (tipo === 'assunto' ? assuntoUrl(x, id) : urlDe(x, id)), url = u(l);
  const alt = LINGUAS.map((x) => `<link rel="alternate" hreflang="${G[x].lang}" href="${u(x)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${u('en')}">`;
  const s = `<!DOCTYPE html><html lang="${g.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${h(titulo)} | Lider Contracts</title><meta name="description" content="${h(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${url}">${alt}<meta property="og:type" content="article"><meta property="og:url" content="${url}"><meta property="og:title" content="${h(titulo)}"><meta property="og:description" content="${h(desc)}"><meta property="og:site_name" content="Lider Contracts"><meta property="og:image" content="${SITE}/assets/compartilhar-${l}.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/png" href="/assets/favicon.png"><link rel="apple-touch-icon" href="/assets/favicon.png"><meta name="theme-color" content="${dentro ? '#fafaf9' : '#0a0809'}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Sora:wght@300;400;600&display=swap" rel="stylesheet">${P.css}<link rel="stylesheet" href="/assets/ajuda.css?v=${digital('assets/ajuda.css')}"><script type="application/ld+json">${JSON.stringify(dados).replace(/</g, '\\u003c')}</script></head><body class="aj${dentro ? '' : ' aj-entrada'}" data-busca="/assets/ajuda/busca-${l}.json?v=${indices[l]}" data-nada="${h(g.tela.nada)}" data-copiado="${h(g.tela.copiado)}" data-fechar="${h(g.tela.fechar)}">${trocarLinguas(P.topo, id, tipo)}${miolo}${trocarLinguas(P.pe, id, tipo)}${P.casa}<script src="/assets/ajuda.js?v=${digital('assets/ajuda.js')}" defer="defer"></script>${P.medir}</body></html>\n`;
  const pasta = path.join(RAIZ, url.slice(SITE.length)); fs.mkdirSync(pasta, { recursive: true }); fs.writeFileSync(path.join(pasta, 'index.html'), s);
  paginas.push({ l, id, chave: tipo + ':' + (id || ''), url, u });
}
const trilha = (l, itens) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: itens.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + item })) });
const cardDe = (l, id) => `<a class="aj-carta" href="${urlDe(l, id)}"><b>${h(G[l].guias[id][2])}</b><span>${h(G[l].guias[id][4])}</span>${icone('seta')}</a>`;
function menu(l, a, id) {
  const g = G[l];
  return `<aside class="menu"><details class="menu-cel"><summary>${h(g.tela.todos)}${icone('abre')}</summary><nav aria-label="${h(g.tela.todos)}">${Object.keys(g.assuntos).map((x) => `<details${x === a ? ' open' : ''}><summary>${icone(x)}<span>${h(g.assuntos[x][1])}</span>${icone('abre', 'vira')}</summary><ul>${doAssunto(l, x).map((y) => `<li><a href="${urlDe(l, y)}"${y === id ? ' aria-current="page"' : ''}>${h(g.guias[y][3])}</a></li>`).join('')}</ul></details>`).join('')}</nav></details></aside>`;
}

// ── tudo ───────────────────────────────────────────────────────────────────
for (const l of LINGUAS) fs.rmSync(path.join(RAIZ, G[l].raiz), { recursive: true, force: true });
const feitos = {}, indices = {};
for (const l of LINGUAS) {
  feitos[l] = Object.fromEntries(Object.keys(G[l].guias).map((id) => [id, corpo(id, l)]));
  const f = `assets/ajuda/busca-${l}.json`;
  fs.writeFileSync(path.join(RAIZ, f), JSON.stringify(Object.keys(G[l].guias).map((id) => { const x = G[l].guias[id]; return { u: urlDe(l, id), t: x[2], a: G[l].assuntos[x[0]][1], d: x[4], k: TAMBEM[l][id] || '', h: feitos[l][id].indice.map((y) => y[1]).join(' '), c: feitos[l][id].texto.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ') }; })));
  indices[l] = digital(f);
}
for (const l of LINGUAS) {
  const g = G[l], T = g.tela, n = Object.keys(g.guias).length;
  pagina(l, { id: null, tipo: 'entrada', titulo: T.ajuda + ': ' + T.titulo, desc: T.desc, dados: [trilha(l, [[T.inicio, l === 'pt' ? '/' : `/${l}/`], [T.ajuda, urlDe(l)]])], miolo: `<main><section class="capa"><canvas id="onda" aria-hidden="true"></canvas><div class="wrap"><h1>${h(T.titulo)}</h1><p>${h(T.sub.replace('{n}', n))}</p>${busca(l, true)}</div></section>
<section class="wrap bloco"><h2>${h(T.mais)}</h2><div class="populares">${g.mais.map((id) => `<a href="${urlDe(l, id)}">${h(g.guias[id][2])}${icone('seta')}</a>`).join('')}</div></section>
<section class="wrap bloco"><h2>${h(T.assuntos)}</h2><div class="assuntos">${Object.keys(g.assuntos).map((a) => `<div class="assunto"><a class="assunto-t" href="${assuntoUrl(l, a)}"><i>${icone(a)}</i><span><b>${h(g.assuntos[a][1])}</b><small>${h(g.assuntos[a][2])}</small></span></a><ul>${doAssunto(l, a).map((id) => `<li><a href="${urlDe(l, id)}">${h(g.guias[id][3])}</a></li>`).join('')}</ul></div>`).join('')}</div></section><div class="wrap">${socorro(l)}</div></main>` });
  for (const a of Object.keys(g.assuntos)) pagina(l, { id: a, tipo: 'assunto', dentro: true, titulo: g.assuntos[a][1] + ', ' + T.ajuda.toLowerCase(), desc: g.assuntos[a][2] + ' ' + T.desc, dados: [trilha(l, [[T.ajuda, urlDe(l)], [g.assuntos[a][1], assuntoUrl(l, a)]])], miolo: `<main class="wrap grade sem-indice">${menu(l, a)}<article>${busca(l)}<nav class="trilha"><a href="${urlDe(l)}">${h(T.ajuda)}</a><span>${h(g.assuntos[a][1])}</span></nav><h1>${h(g.assuntos[a][1])}</h1><p class="aj-desc">${h(g.assuntos[a][2])}</p><div class="cartas">${doAssunto(l, a).map((id) => cardDe(l, id)).join('')}</div>${socorro(l)}</article></main>` });
  for (const id of Object.keys(g.guias)) {
    const [a, , titulo, , desc, , veja] = g.guias[id], c = feitos[l][id], ind = c.indice.map(([s, t]) => `<a href="#${s}">${linha(t, l, id)}</a>`).join(''), url = SITE + urlDe(l, id);
    if (c.indice.length < 2 || !desc || desc.length > 175) erros.push(l + '/' + id + ': indice ou descricao ' + desc.length);
    const dados = [trilha(l, [[T.ajuda, urlDe(l)], [g.assuntos[a][1], assuntoUrl(l, a)], [titulo, urlDe(l, id)]]), { '@context': 'https://schema.org', '@type': 'TechArticle', headline: titulo, description: desc, inLanguage: g.lang, dateModified: MUDOU[id] || DIA, mainEntityOfPage: url, publisher: { '@id': SITE + '/#organizacao' } }];
    if (c.faq.length) dados.push({ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: g.lang, mainEntity: c.faq.map(([p, r]) => ({ '@type': 'Question', name: p.replace(/&quot;/g, '"'), acceptedAnswer: { '@type': 'Answer', text: r.replace(/&quot;/g, '"') } })) });
    pagina(l, { id, tipo: 'guia', dentro: true, titulo, desc, dados, miolo: `<main class="wrap grade">${menu(l, a, id)}<article>${busca(l)}<nav class="trilha"><a href="${urlDe(l)}">${h(T.ajuda)}</a><a href="${assuntoUrl(l, a)}">${h(g.assuntos[a][1])}</a></nav><h1>${h(titulo)}</h1><p class="aj-desc">${h(desc)}</p><div class="aj-meta"><span>${h(T.atualizado.replace('{data}', dia(l, id)))}</span><button type="button" id="copiar">${icone('elo')}<span>${h(T.copiar)}</span></button></div><details class="indice-cel"><summary>${h(T.nesta)}${icone('abre')}</summary><nav>${ind}</nav></details><div class="texto">${c.html}</div><section class="veja"><h2>${h(T.veja)}</h2><div class="cartas">${veja.map((x) => cardDe(l, x)).join('')}</div></section>${socorro(l)}</article><aside class="indice"><nav aria-label="${h(T.nesta)}"><b>${h(T.nesta)}</b>${ind}</nav><a class="testar" href="/app/?criar=gratis&amp;lang=${g.app}" rel="nofollow"><b>${h(T.testar)}</b><span>${h(T.testar_sub)}</span></a></aside></main>` });
  }
}

// ── o sitemap e o link nas outras paginas ──────────────────────────────────
const mapa = path.join(RAIZ, 'sitemap.xml'), M = '  <!-- ajuda -->\n';
let xml = fs.readFileSync(mapa, 'utf8').split(M)[0].replace('</urlset>', '').trimEnd() + '\n';
fs.writeFileSync(mapa, xml + M + paginas.map((p) => `  <url>\n    <loc>${p.url}</loc>\n    <lastmod>${MUDOU[p.id] || DIA}</lastmod>\n${LINGUAS.map((x) => `    <xhtml:link rel="alternate" hreflang="${G[x].lang}" href="${p.u(x)}"/>`).join('\n')}\n  </url>\n`).join('') + '</urlset>\n');
let tocadas = 0;
(function andar(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) { if (!/^(\.|_|app$|assets$)/.test(f.name)) andar(p); continue; }
    if (f.name !== 'index.html') continue;
    const s = fs.readFileSync(p, 'utf8'), l = (s.match(/<html lang="(\w\w)/) || [])[1], g = G[l];
    if (!g) continue;
    const link = `<a href="/${g.raiz}/">${g.tela.ajuda}</a> `;
    const novo = s.replace(/(<nav class="rodape-links">)([\s\S]*?)(<\/nav>)/, (_, a, m, z) => (m.includes(`href="/${g.raiz}/"`) ? _ : a + m.replace('<a href="/app/', link + '<a href="/app/') + z))
      .replace(/(<div class="topo-acoes[\s\S]*?)(<a href="\/app\/[^"]*" class="topo-link")/, (t, a, b) => (a.includes(`href="/${g.raiz}/"`) ? t : a + `<a href="/${g.raiz}/" class="topo-link some">${g.tela.ajuda}</a> ` + b));
    if (novo !== s) { fs.writeFileSync(p, novo); tocadas++; }
  }
})(RAIZ);
const sobra = fs.readdirSync(path.join(RAIZ, 'assets/ajuda')).filter((f) => /webp$/.test(f) && !usadas.has('assets/ajuda/' + f) && !/^foto-/.test(f));
if (sobra.length) console.log('imagens sem uso:', sobra.join(', '));
console.log(`${paginas.length} paginas de ajuda, ${tocadas} paginas com o link, ${usadas.size} imagens`);
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }
