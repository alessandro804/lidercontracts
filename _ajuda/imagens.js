// IMAGENS DA AJUDA · as telas de verdade, tiradas do exemplo que esta no ar
//   node _ajuda/imagens.js [so-esta ...]
// A Central sai nas tres linguas. As paginas do cliente sao sempre em ingles, e saem uma vez so.
// `marcas`: os numeros vermelhos, na ordem em que o guia fala deles. Cada uma e [seletor, lado], e o lado
// diz onde o numero encosta: e (esquerda), a (antes do texto), d (direita) ou c (depois do texto).
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process'), { chromium } = require('playwright');
const SAI = path.join(__dirname, '..', 'assets', 'ajuda'), TMP = fs.mkdtempSync(path.join(require('os').tmpdir(), 'ajuda-'));
const SIGN = 'https://sign.lidercontracts.com/', APP = 'https://lidercontracts.com/app/';
const ex = (onde) => APP + '?exemplo&lang={l}' + onde, campo = (c) => `.campo:has(#c-${c})`;
const CENTRAL = {
  criar: { url: APP + '?criar&lang={l}', corte: ['form.criar'], marcas: [['.opcoes .chave', 'd'], ['#cria-nome', 'd'], ['#cria-empresa', 'd'], ['#cria-email', 'd'], ['#confirmar', 'd']] },
  entrar: { url: APP + '?lang={l}', corte: ['.porta-lado h1', '.porta-lado .botao.leve'], marcas: [['.porta-lado input', 'd'], ['.porta-lado .botao', 'd'], ['.porta-lado form .elo', 'c'], ['.porta-lado .botao.leve, .porta-pe .botao, .porta-lado a.botao', 'd']] },
  codigo: { url: APP + '?lang={l}', faz: async (p) => { await p.route('**/central/codigo*', (r) => r.fulfill({ json: { ok: true, por: 'ambos' }, headers: { 'access-control-allow-origin': 'https://lidercontracts.com', 'access-control-allow-credentials': 'true' } })); await p.fill('.porta-lado input', '(407) 555-0101'); await p.click('.porta-lado .botao'); await p.waitForTimeout(900); }, corte: ['.porta-lado h1', '.porta-lado form'] },
  inicio: { url: ex(''), corte: ['.titulo', '.uso'], marcas: [['.ultimo img', 'd'], ['.uso > :nth-child(1)', 'd'], ['.uso > :nth-child(2)', 'd'], ['.uso > :nth-child(4)', 'd']] },
  numeros: { url: ex(''), folga: 6, corte: ['.numeros'], marcas: [['.numeros > :nth-child(1) h3', 'c'], ['.numeros > :nth-child(2) h3', 'c'], ['.do-ano b', 'c']] },
  relatorio: { url: ex(''), corte: ['.do-ano'] },
  'negocio-topo': { url: ex('#negocio'), corte: ['#negocio fieldset:nth-of-type(1)'], marcas: [['#c-nome', 'd'], ['.logo-caixa', 'd'], ['.cor-campo input', 'd']] },
  'negocio-contrato': { url: ex('#negocio'), corte: ['#negocio fieldset:nth-of-type(3)'], marcas: [['#c-responsavel', 'd'], ['#c-sinal_padrao', 'd'], ['#c-garantia', 'd']] },
  'negocio-paga': { url: ex('#negocio'), corte: ['#negocio fieldset:nth-of-type(4)'] },
  acesso: { url: ex('#perfil'), corte: ['.cartao-eu', '#perfil div.parte:has([data-faz="trocar-senha"])'] },
  encerrar: { url: ex('#perfil'), corte: ['#perfil div.parte:has([data-faz="encerrar"])'] },
  publicar: { url: ex('#negocio'), corte: ['#pagina h2', '#pagina .marcar'], marcas: [['.no-ar .botao', 'd'], ['.oficios legend', 'c'], ['#v-area', 'd'], ['label[for=v-busca]', 'c']] },
  trabalhos: { url: ex('#negocio'), corte: ['.pares', '#pagina > .campos > .acoes'], marcas: [['.par-fotos', 'e'], ['label[for=v-sim]', 'c'], ['#pagina .acoes .botao', 'd']] },
  avaliacoes: { url: ex('#negocio'), corte: ['.avaliacoes'] },
  pedidos: { url: ex('#negocio'), corte: ['.pedidos:not(.avaliacoes)'] },
  documentos: { url: ex('#documentos'), corte: ['#miolo h1', '#lista'], marcas: [['#busca', 'd'], ['.filtros button:nth-child(1)', 'd'], ['.papeis li:nth-child(4) .sit', 'a']] },
  documento: { url: ex('#documentos/3'), corte: ['#folha .capa', '#folha .acoes'], marcas: [['.passos li:nth-child(1)', 'c'], ['[data-baixar]', 'd'], ['[data-copiar]', 'd']] },
  invoice: { url: ex('#documentos/1'), corte: ['#folha .capa', '#folha .acoes'], marcas: [['.passos li:nth-child(1)', 'c'], ['[data-faz=recebi]', 'd'], ['[data-mandar]', 'd']] },
  anotar: { url: ex('#documentos/1'), faz: async (p) => { await p.click('[data-faz=recebi]'); await p.waitForTimeout(700); }, corte: ['#recebi-nome', '#folha .acoes'], marcas: [['#r-valor', 'd'], ['.formas legend', 'c'], ['#r-dia', 'd']] },
  plano: { url: ex('#plano'), corte: ['.meu-plano'], marcas: [['.medidor b', 'c'], ['[data-faz=cuidar]', 'd'], ['[data-faz=cancelar-plano]', 'd']] },
  planos: { url: ex('#plano'), corte: ['.escolha', '.planos-pe'], marcas: [['.escolha .chave', 'd'], ['.plano:nth-child(1) .preco', 'c'], ['.plano:nth-child(1) .botao', 'd']] },
};
const CLIENTE = {
  'cliente-orcamento': { url: SIGN + 'demo-estimate', tela: true, marcas: [['.faixa .logo', 'd'], ['.capa h1 + p', 'c'], ['.barra .botao', 'e']] },
  'cliente-contrato': { url: SIGN + 'demo', tela: true, marcas: [['.faixa .logo', 'd'], ['.capa h1 + p', 'c'], ['.barra .botao', 'e']] },
  'cliente-assinar': { url: SIGN + 'demo', tela: true, faz: async (p) => { await p.click('.barra .botao'); await p.waitForTimeout(900); } },
  'cliente-pagar': { url: SIGN + 'demo-invoice', corte: ['#pay'], marcas: [['.forma:nth-child(1) .copiar', 'd'], ['#ja-pagou', 'd']] },
  'cliente-adendo': { url: SIGN + 'demo-change', tela: true, marcas: [['.fatos', 'd'], ['.itens li:nth-child(1)', 'd'], ['.barra .botao', 'e']] },
  'cliente-fotos': { url: SIGN + 'demo-photos', corte: ['.fotos'] },
  'pagina-publica': { url: SIGN + 'pro/demo', tela: true, espera: 6000 },
};
const so = process.argv.slice(2), quero = (n) => !so.length || so.includes(n);
async function tirar(c, nome, x, l) {
  const p = await c.newPage(), CORS = { 'access-control-allow-origin': 'https://lidercontracts.com', 'access-control-allow-credentials': 'true' };
  // ★★★ a tela e a de verdade; so a resposta e de mentira. O cadastro nao pode gastar codigo a cada foto nem
  //   depender de o WhatsApp estar conectado, e a conta de exemplo nao tem o e-mail dos avisos
  await p.route('**/central/criar', (r) => r.fulfill({ headers: CORS, json: { ok: true, codigo: 'EXEMPLO', whatsapp: '10000000000', mensagens: { pt: '', es: '', en: '' }, a_mostra: { pt: '', es: '', en: '' }, curtos: { pt: '#', es: '#', en: '#' }, ligado: true, por_email: true, precos: [['plus', 'mensal', 900], ['plus', 'anual', 4800], ['pro', 'mensal', 2300], ['pro', 'anual', 21600]].map(([plano, ciclo, centavos]) => ({ plano, ciclo, centavos })) } }));
  await p.route('**/central/exemplo*', async (r) => { const y = await (await r.fetch()).json(); Object.assign(y.negocio, { por_email: true }); Object.assign(y.negocio.campos, { aviso_email: '', avisos: 'sim' }); y.negocio.padrao.aviso_email = y.negocio.campos.email; await r.fulfill({ headers: CORS, json: y }); });
  await p.setViewportSize({ width: 400, height: x.tela ? 780 : /negocio/.test(x.url) ? 6600 : 2600 });
  await p.goto(x.url.replace('{l}', l), { waitUntil: 'load' });
  await p.waitForTimeout(x.espera || 2200);
  if (x.faz) await x.faz(p);
  // o aviso de exemplo e a barra de baixo saem da foto
  await p.addStyleTag({ content: '.faixa-exemplo,.aviso-demo{display:none!important}#folha .fechar{visibility:hidden}*{caret-color:transparent!important}' + (x.tela ? '' : '.abas,.barra{display:none!important}') });
  await p.evaluate(() => { const a = [...document.querySelectorAll('body *')].find((e) => !e.children.length && /^This is a sample/.test(e.textContent.trim())); if (a) (a.closest('p') || a).style.display = 'none'; document.activeElement && document.activeElement.blur(); });
  await p.evaluate(() => Promise.all([...document.images].map((i) => { i.loading = 'eager'; return i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 5000); }); })));
  await p.waitForTimeout(400);
  const caixa = await p.evaluate(({ corte, marcas, tela, folga }) => {
    const alto = document.querySelector('dialog[open]') || document.body, erros = [];
    (marcas || []).forEach(([s, lado], i) => {
      const e = [...document.querySelectorAll(s)].find((y) => y.getClientRects().length);
      if (!e) return erros.push(s);
      const r = document.createRange(); r.selectNodeContents(e);
      const b = e.getBoundingClientRect(), t = lado === 'c' ? r.getBoundingClientRect() : b, T = 26;
      const linha = lado === 'c' ? [...r.getClientRects()].filter((q) => q.top < t.top + 22).reduce((m, q) => Math.max(m, q.right), 0) : 0;
      const x = lado === 'c' ? Math.min(linha + 8, innerWidth - T - 6) : lado === 'e' ? Math.max(b.left - T / 2, 3) : lado === 'a' ? b.left - T - 8 : Math.min(b.right - T / 2 - 2, innerWidth - T - 3), y = lado === 'c' ? t.top + Math.min(t.height, 24) / 2 - T / 2 : 'ea'.includes(lado) && b.height < 60 ? b.top + b.height / 2 - T / 2 : b.top - T / 2 + 2;
      const n = document.createElement('i'), o = alto === document.body ? { left: 0, top: 0 } : null;
      n.textContent = i + 1; n.style.cssText = `all:initial;position:fixed;z-index:2147483647;left:${x}px;top:${y}px;width:${T}px;height:${T}px;border-radius:50%;background:#e30002;color:#fff;font:700 14px/26px Inter,system-ui,sans-serif;text-align:center;box-shadow:0 0 0 2.5px #fff,0 3px 10px rgba(0,0,0,.35);pointer-events:none`;
      alto.appendChild(n);
    });
    if (tela) return { erros };
    const l = corte.map((s) => { const e = [...document.querySelectorAll(s)].filter((y) => y.getClientRects().length); return e.length ? e[e.length > 1 && s.includes('.marcar') ? 0 : 0].getBoundingClientRect() : null; }).filter(Boolean);
    const de = Math.max(0, Math.min(...l.map((b) => b.top)) - folga), ate = Math.max(...l.map((b) => b.bottom)) + 18;
    return { erros, clip: { x: 0, y: de, width: 400, height: ate - de } };
  }, { corte: x.corte, marcas: x.marcas, tela: x.tela, folga: x.folga === undefined ? 18 : x.folga });
  if (caixa.erros.length) console.log('SEM MARCA', nome, l, caixa.erros);
  const f = path.join(TMP, nome + '-' + l + '.png'), fim = path.join(SAI, nome + (CLIENTE[nome] ? '' : '-' + l) + '.webp');
  await p.screenshot({ path: f, clip: caixa.clip });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-c:v', 'libwebp', '-quality', '86', fim]);
  await p.close();
}
(async () => {
  fs.mkdirSync(SAI, { recursive: true });
  const b = await chromium.launch(), uma = async (l, tabela) => {
    const c = await b.newContext({ viewport: { width: 400, height: 900 }, bypassCSP: true, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce', locale: { pt: 'pt-BR', es: 'es-US', en: 'en-US' }[l], timezoneId: 'America/New_York' });
    const fila = Object.entries(tabela).filter(([n]) => quero(n));
    await Promise.all([0, 1, 2].map(async () => { for (let x; (x = fila.shift());) await tirar(c, x[0], x[1], l).catch((e) => console.log('FALHOU', x[0], l, e.message.split('\n')[0])); }));
  };
  await Promise.all([uma('pt', CENTRAL), uma('es', CENTRAL), uma('en', CENTRAL), uma('en', CLIENTE)]);
  await b.close();
})();
