// ═══════════════════════════════════════════════════════════════════════════
// CENTRAL · lidercontracts.com/app
// ═══════════════════════════════════════════════════════════════════════════
// Fonte em `lidercontracts-backend/front/app`; o que esta no repositorio do site e copia.
//
// ★★★★ A CHAVE DA SESSAO NUNCA PASSA POR AQUI: ela vai num cookie que esta pagina nao le.
//
// ★★★★ TUDO QUE VEM DE FORA PASSA PELO `h` antes de virar pagina. O nome do cliente e
//   digitado por outra pessoa.
//
// ★★★ `?exemplo` abre a Central com dados inventados, sem conta e sem gravar nada. `?p=` abre so a
//   escolha do plano, com o link que chega no WhatsApp. `?criar=plus-anual` e o cadastro de quem
//   vem do site, e `?k=` e o link que entra sozinho, uma vez.
'use strict';
(function () {
  const raiz = document.documentElement, API = raiz.dataset.api, SIGN = raiz.dataset.sign, TEXTOS = window.LC_TEXTOS;
  const el = (id) => document.getElementById(id), app = el('app'), folha = el('folha');
  const h = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const por = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => h(v[k]));
  const quantos = (l, n) => por(l[n === 1 ? 0 : 1], { n });
  // ── o que o endereco pede. `pago` e `volta` dizem que a pessoa vem da pagina da cobranca, e
  //    saem do endereco: recarregar nao comemora de novo ──
  const pede = new URLSearchParams(location.search), querExemplo = pede.has('exemplo'), doLink = pede.get('p'), querCriar = pede.has('criar');
  let pagou = pede.get('pago') === '1', voltou = pede.get('volta') === '1', chave = pede.get('k');
  // ★★★ a chave que entra sozinha nao fica no endereco nem no historico do navegador
  pede.delete('pago'); pede.delete('volta'); pede.delete('k');
  let endereco = location.pathname + (String(pede) ? '?' + String(pede).replace(/=(?=&|$)/g, '') : '');
  if (pagou || voltou || chave) history.replaceState(null, '', endereco + location.hash);

  // ── o que fica lembrado neste aparelho: a lingua, o numero, e se ja ha senha ──
  const memoria = {
    ler: (k) => { try { return localStorage.getItem('lc_' + k); } catch (e) { return null; } },
    por: (k, v) => { try { if (v == null) localStorage.removeItem('lc_' + k); else localStorage.setItem('lc_' + k, v); } catch (e) { /* proibido ou cheio: segue sem lembrar */ } },
  };
  // so ate a aba fechar: o que estava esperando quando a pessoa foi pagar
  const daAba = { ler: (k) => { try { return sessionStorage.getItem('lc_' + k); } catch (e) { return null; } }, por: (k, v) => { try { sessionStorage.setItem('lc_' + k, v || ''); } catch (e) { /* segue sem lembrar */ } } };
  const daUrl = (location.search.match(/[?&]lang=(pt|es|en)\b/) || [])[1];
  let lingua, t;
  function falar(l) { lingua = TEXTOS[l] ? l : 'en'; t = TEXTOS[lingua]; raiz.lang = lingua; }
  falar(daUrl || memoria.ler('lingua') || ((navigator.language || '').match(/^(pt|es)/) || [])[1]);

  const ICONE = {
    inicio: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5H15v-6H9v6H5.5A1.5 1.5 0 0 1 4 19z"/>', documentos: '<path d="M7 3.5h7L18.5 8v11a1.5 1.5 0 0 1-1.5 1.5H7A1.5 1.5 0 0 1 5.5 19V5A1.5 1.5 0 0 1 7 3.5z"/><path d="M13.5 3.5v5h5M9 13h6M9 16.5h6"/>',
    negocio: '<path d="M4.5 8h15A1.5 1.5 0 0 1 21 9.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5v-9A1.5 1.5 0 0 1 4.5 8z"/><path d="M8.5 8V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V8M8.5 8v12M15.5 8v12"/>',
    plano: '<path d="M4.5 5.5h15A1.5 1.5 0 0 1 21 7v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V7a1.5 1.5 0 0 1 1.5-1.5z"/><path d="M3 10h18M7 15h3.5"/>', certo: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    zap: '<path d="M4 20l1.2-4A8 8 0 1 1 8.3 19z"/><path d="M9 9.2c0 3.2 2.6 5.8 5.8 5.8l1.2-1.7-2.2-1.1-1 .9a5 5 0 0 1-2-2l.9-1L10.7 8z"/>', lupa: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    video: '<rect x="3.5" y="6" width="12" height="12" rx="2.5"/><path d="M15.5 11l5-3v8l-5-3"/>', perfil: '<circle cx="12" cy="8.5" r="4"/><path d="M4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6"/>', sair: '<path d="M14 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H14M10.5 12H20m-3.5-3.5L20 12l-3.5 3.5"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>', baixar: '<path d="M12 4v11m-4.5-4.5L12 15l4.5-4.5M5 19.5h14"/>', mandar: '<path d="M20.5 3.5l-10 10M20.5 3.5l-6 17-4-7-7-4z"/>', copiar: '<path d="M9 9h10.5v11H9zM15 9V4H4.5v11H9"/>', alerta: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.8v5M12 16.2v.1"/>',
  };
  const icone = (n) => '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICONE[n] + '</svg>';
  const marca = '<a class="marca" href="https://lidercontracts.com/" translate="no"><img src="marca.png" alt="" width="28" height="28"><span><b>Lider</b>Contracts</span></a>';
  const linguas = () => '<div class="linguas">' + Object.keys(TEXTOS).map((l) => `<button type="button" data-lingua="${l}" aria-pressed="${l === lingua}" aria-label="${TEXTOS[l].nome}">${l.toUpperCase()}</button>`).join('') + '</div>';
  // ★★★ a ajuda mora no site: no navegador abre ao lado, e no aplicativo na mesma tela, com o voltar
  const daAjuda = (classe, nome, resto) => `<a class="${classe}" aria-label="${h(nome)}" href="${t.ajuda.pagina + (resto || '')}"${/LiderContractsApp/.test(navigator.userAgent) ? '' : ' target="_blank" rel="noopener"'}>${h(nome)}</a>`;
  const ajudaELinguas = () => `<div class="pe-lado">${daAjuda('elo duvida', t.ajuda.nome)}${linguas()}</div>`;
  const erroDe = (motivo) => (typeof t.erro[motivo] === 'string' ? t.erro[motivo] : t.erro.outro);
  const caixa = (motivo) => (motivo ? '<p class="erro" role="alert">' + icone('alerta') + '<span>' + h(erroDe(motivo)) + '</span></p>' : '');
  const zap = (numero, texto) => 'https://wa.me/' + numero + (texto ? '?text=' + encodeURIComponent(texto) : '');

  // ── dinheiro sempre no formato americano; data, na lingua de quem le e no dia da conta ──
  const dolares = (c) => (c / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  const LOCAL = { pt: 'pt-BR', es: 'es-US', en: 'en-US' };
  const noDia = (iso) => new Date(iso + 'T12:00:00Z');
  function curta(d, fuso) {
    const p = {}; for (const x of new Intl.DateTimeFormat(LOCAL[lingua], { day: 'numeric', month: 'short', timeZone: fuso }).formatToParts(d)) p[x.type] = x.value.replace('.', '');
    return lingua === 'en' ? p.month + ' ' + p.day : p.day + ' ' + p.month;
  }
  const dia = (iso) => curta(noDia(iso), 'UTC');
  const longa = (iso, o) => noDia(iso).toLocaleDateString(LOCAL[lingua], Object.assign({ timeZone: 'UTC' }, o || { day: 'numeric', month: 'long' }));
  const momento = (v) => curta(new Date(v), casa.fuso) + ', ' + new Date(v).toLocaleTimeString(LOCAL[lingua], { timeZone: casa.fuso, hour: 'numeric', minute: '2-digit' });

  // ═══════════════════════════════════════════════════════════════════════════
  // FALAR COM O SISTEMA
  // ═══════════════════════════════════════════════════════════════════════════
  let exemplo = null;
  async function pedir(caminho, corpo) {
    if (exemplo) return doExemplo(caminho, corpo);
    const cru = corpo instanceof Blob;
    let r, j;
    try {
      r = await fetch(API + '/central/' + caminho, { method: corpo === undefined ? 'GET' : 'POST', credentials: 'include', headers: corpo === undefined ? {} : { 'Content-Type': cru ? corpo.type : 'application/json' }, body: corpo === undefined ? undefined : cru ? corpo : JSON.stringify(corpo) });
      j = await r.json();
    } catch (e) { return { ok: false, motivo: r ? 'outro' : 'rede' }; }
    // a entrada venceu com a tela aberta: quem pediu nao continua, e a tela vira a de entrar
    if (j && j.motivo === 'entrar') { sairDaTela(); return new Promise(() => {}); }
    return j && typeof j.ok === 'boolean' ? j : { ok: false, motivo: 'outro' };
  }
  function doExemplo(caminho, corpo) {
    if (corpo !== undefined) return { ok: false, motivo: 'exemplo' };
    const [parte, id] = caminho.split('?')[0].split('/'), q = new URLSearchParams(caminho.split('?')[1] || '');
    if (parte !== 'documentos') return exemplo[parte];
    if (id) return exemplo.detalhes[id] || { ok: false, motivo: 'documento' };
    const b = (q.get('busca') || '').toLowerCase();
    return { ok: true, mais: false, documentos: exemplo.documentos.documentos.filter((d) => (!q.get('tipo') || d.tipo === q.get('tipo')) && (d.cliente + ' ' + d.titulo + ' ' + d.numero).toLowerCase().includes(b)) };
  }
  // ── dentro do aplicativo do Google Play e da App Store (`aplicativo/`) ─────
  // A mesma Central, com o que so o aparelho faz: mandar para outro aplicativo e abrir o PDF.
  // ★★★★ LA NAO SE VENDE PLANO: as lojas cobram regra propria para isso. A tela mostra o plano que a
  //   pessoa tem, e o link para assinar continua chegando no WhatsApp
  const noApp = /LiderContractsApp/.test(navigator.userAgent);
  const nativo = (plugin, metodo, dados) => window.Capacitor.nativePromise(plugin, metodo, dados);
  const desistiu = (e) => /cancel/i.test(String(e && e.message));
  // o botao de voltar do Android: fecha o que esta por cima, depois volta, e no comeco sai
  if (noApp && window.Capacitor && window.Capacitor.getPlatform() === 'android') window.Capacitor.nativeCallback('App', 'addListener', { eventName: 'backButton' }, (x) => { if (folha.open) folha.close(); else if (x && x.canGoBack) history.back(); else nativo('App', 'exitApp', {}); });
  let relogioDoRecado = 0;
  function recado(texto, ruim) {
    const r = el('recado');
    r.textContent = texto; r.className = ruim ? 'ruim' : ''; r.hidden = false;
    // a folha aberta cobre a pagina inteira, e o recado tem de aparecer por cima dela
    (folha.open ? folha : document.body).appendChild(r);
    clearTimeout(relogioDoRecado); relogioDoRecado = setTimeout(() => { r.hidden = true; }, ruim ? 5000 : 2600);
  }
  // ★★★ o recado mora dentro da folha enquanto ela esta aberta: ele sai antes de ela ser trocada
  const encher = (html) => { document.body.appendChild(el('recado')); folha.innerHTML = html; };
  const falhou = (r) => recado(r.motivo === 'exemplo' ? t.exemplo.nao : erroDe(r.motivo), r.motivo !== 'exemplo');

  // ═══════════════════════════════════════════════════════════════════════════
  // PARA ONDE IR
  // ═══════════════════════════════════════════════════════════════════════════
  // `casa` e o que o sistema disse de quem entrou; sem ela, a tela e a de entrar
  let casa = null, tela = null, porta = {}, destino = '';
  // o que esta aberto na tela, para trocar de lingua sem perder o lugar
  let aberto = () => {};
  // o perfil nao e aba: abre pelo botao com a pessoa, que esta em toda tela
  const ABAS = ['inicio', 'documentos', 'negocio', 'plano'], TELAS = ABAS.concat('perfil');
  function irPara(nome) { const x = nome === 'inicio' ? '' : '#' + nome; if (location.hash !== x) history.pushState(null, '', endereco + x); return abrirTela(); }
  async function abrirTela() {
    if (!casa) { if (tela === 'entrar') return null; if (location.hash) { destino = location.hash; history.replaceState(null, '', endereco); } tela = 'entrar'; return telaDeEntrar(); }
    const [nome, id] = location.hash.slice(1).split('/'), antes = tela, nova = TELAS.includes(nome) ? nome : 'inicio';
    if (nova !== antes) guardarOQueFalta();
    if (nova !== antes || !el('miolo')) {
      tela = nova; await { inicio, documentos, negocio, plano, perfil }[nova]();
      if (tela !== nova) return null;
      if (TELAS.includes(antes)) { scrollTo(0, 0); const titulo = app.querySelector('h1'); if (titulo) titulo.focus({ preventScroll: true }); }
    }
    if (/^\d+$/.test(id || '')) return abrirPapel(id);
    if (folha.open) folha.close();
    return null;
  }
  function sairDaTela() { if (location.hash) destino = location.hash; casa = null; tela = 'entrar'; history.replaceState(null, '', endereco); if (folha.open) folha.close(); telaDeEntrar('entrar'); }
  function chegar(r) {
    casa = r; raiz.style.setProperty('--deles', r.cor);
    if (exemplo) return;
    if (!daUrl && !memoria.ler('lingua') && r.idioma) falar(r.idioma);
    entrada.numero = r.telefone; entrada.com_senha = r.tem_senha; entrada.esqueceu = false;
    memoria.por('numero', r.telefone); memoria.por('senha', r.tem_senha ? '1' : null);
  }
  function mostrarFalha(motivo) {
    const f = `<div class="vazio">${caixa(motivo)}<button type="button" class="botao leve baixo" data-faz="tentar">${h(t.tentar)}</button></div>`;
    if (casa) casca(f); else app.innerHTML = '<main class="miolo">' + f + '</main>';
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ENTRAR · numero, codigo e senha
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★ QUEM CHEGA PELA PRIMEIRA VEZ NESTE APARELHO VE O CODIGO PRIMEIRO; quem ja entrou por
  //   aqui, e tem senha, ve a senha. Um campo a menos para cada um
  const entrada = { numero: memoria.ler('numero') || '', com_senha: memoria.ler('senha') === '1', esqueceu: false, pode_mandar_em: 0 };
  function moldura(dentro, pe) {
    const [antes, endereco_, nome] = pe || [t.entrar.nova, '?criar', t.entrar.criar], p = pe === false ? '' : `<p class="porta-pe">${h(antes)} <a class="elo" href="${h(endereco_)}">${h(nome)}</a></p>`;
    app.innerHTML = `<div class="porta"><div class="porta-lado"><header class="porta-topo">${marca}${ajudaELinguas()}</header>${dentro}${p}</div><div class="vitrine" aria-hidden="true">${['demo-invoice', 'demo-deck', 'demo-signed'].map((x) => `<img src="${SIGN}/${x}/card.jpg" alt="" width="1200" height="630" loading="lazy">`).join('')}</div></div>`;
  }
  const olho = (id, nome, tipo) => `<label class="campo" for="${id}"><span>${h(nome)}</span><span class="com-olho"><input class="entrada" id="${id}" type="password" autocomplete="${tipo}" maxlength="200" required><button type="button" data-olho="${id}">${h(t.senha.ver)}</button></span></label>`;
  // o teclado do celular so sobe sozinho quando ha o que consertar
  const focar = (id, sempre) => { const x = el(id); if (x && (sempre || matchMedia('(pointer:fine)').matches)) x.focus(); };
  // ★★★★ NUMERO SEM CONTA NAO RECEBE CODIGO, e a tela nao pode dizer se ele tem ou nao. Entao o caminho
  //   de quem e novo fica a vista nas duas telas, junto do que ela esta tentando
  const primeiraVez = (texto, botao) => `<div class="porta-pe junto"><p>${h(texto)}</p><a class="botao leve largo" href="?criar&amp;lang=${lingua}">${h(botao)}</a></div>`;
  function telaDeEntrar(motivo) {
    const c = entrada.com_senha, e = t.entrar;
    aberto = () => { guardarNumero(); telaDeEntrar(); };
    moldura(`<form data-faz="${c ? 'entrar' : 'pedir'}" novalidate><h1 tabindex="-1">${h(e.titulo)}</h1><p class="sub">${h(e.sub)}</p>${caixa(motivo)}
<label class="campo" for="numero"><span>${h(c ? e.numero_ou_email : e.numero)}</span><input class="entrada" id="numero" ${c ? 'type="text" inputmode="email" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="200"' : 'type="tel" inputmode="tel" autocomplete="tel" maxlength="30"'} placeholder="(407) 555-0101" value="${h(entrada.numero)}" required><span class="dica">${h(e.fora)}</span></label>
${c ? olho('senha', e.senha, 'current-password') : ''}<button class="botao largo" type="submit">${h(c ? e.entrar : e.pedir)}</button>
<button type="button" class="elo" data-faz="${c ? 'esqueceu' : 'com-senha'}">${h(c ? e.esqueci : e.tenho)}</button>${primeiraVez(e.nova, e.criar)}${noApp ? `<p class="porta-pe">${h(t.entrar.procura)} <a class="elo" href="${SIGN}/pro/">${h(t.entrar.procurar)}</a></p>` : ''}</form>`, false);
    if (motivo !== 'entrar') focar(c && entrada.numero && !['numero', 'email', 'sem_conta', 'entra_pelo_numero'].includes(motivo) ? 'senha' : 'numero', !!motivo);
  }
  const guardarNumero = () => { const n = el('numero'); if (n) entrada.numero = n.value.trim(); };
  function telaDoCodigo(motivo) {
    const c = t.codigo;
    aberto = () => telaDoCodigo();
    moldura(`<form data-faz="conferir" novalidate><h1 tabindex="-1">${h(c.titulo)}</h1><p class="sub">${por(c['sub_' + entrada.por] || c.sub, { numero: entrada.numero })}</p>${caixa(motivo)}
<label class="campo" for="codigo"><span>${h(c.campo)}</span><input class="entrada codigo" id="codigo" type="text" inputmode="numeric" autocomplete="one-time-code" required></label>
<button class="botao largo" type="submit">${h(t.entrar.entrar)}</button><button type="button" class="elo" id="de-novo" data-faz="pedir">${h(c.de_novo)}</button><button type="button" class="elo" data-faz="trocar">${h(c.trocar)}</button>${entrada.por === 'endereco' ? '' : primeiraVez(c.sem_conta, c.criar)}${daAjuda('elo', t.ajuda.codigo_nome, t.ajuda.codigo)}</form>`, false);
    contar(); focar('codigo', true);
  }
  function contar() {
    const b = el('de-novo'), s = Math.ceil((entrada.pode_mandar_em - Date.now()) / 1000);
    if (!b) return;
    b.disabled = s > 0; b.textContent = s > 0 ? por(t.codigo.espera, { s }) : t.codigo.de_novo;
    clearTimeout(contar.relogio); if (s > 0) contar.relogio = setTimeout(contar, 1000);
  }
  function telaDaSenha(motivo) {
    const s = t.senha;
    aberto = () => telaDaSenha();
    moldura(`<form data-faz="criar-senha" novalidate><h1 tabindex="-1">${h(s.criar)}</h1><p class="sub">${h(s.criar_sub)}</p>${caixa(motivo)}<input type="text" autocomplete="username" value="${h(entrada.numero)}" hidden>
${olho('nova', s.nova, 'new-password')}<p class="dica">${h(s.minimo)}</p><button class="botao largo" type="submit">${h(s.guardar)}</button><button type="button" class="elo" data-faz="depois">${h(s.depois)}</button></form>`);
    focar('nova', true);
  }
  async function ocupar(botao, f) { if (botao) botao.disabled = true; try { return await f(); } finally { if (botao && botao.isConnected) botao.disabled = false; } }
  async function entrou() {
    const r = await pedir('inicio');
    if (!r.ok) return mostrarFalha(r.motivo);
    chegar(r); tela = null;
    if (destino) { history.replaceState(null, '', endereco + destino); destino = ''; }
    return abrirTela();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CRIAR A CONTA · quem chega do site
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★★ A PESSOA CONFIRMA O NUMERO MANDANDO A MENSAGEM QUE JA ESTA PRONTA, e nao digita numero
  //   nem codigo. O link que entra sozinho vai na resposta, so para quem escreveu.
  //
  // ★★★★ O BOTAO E UM LINK DE VERDADE, com o endereco do WhatsApp dentro. Aberto por codigo ele e
  //   barrado dentro do Instagram e do Facebook, que e de onde muita gente chega.
  const [planoPedido, cicloPedido] = String(pede.get('criar') || '').split('-');
  const cria = { codigo: null, nome: '', empresa: '', email: '', final: '', plano: !noApp && ['plus', 'pro'].includes(planoPedido) ? planoPedido : 'gratis', ciclo: cicloPedido === 'mensal' ? 'mensal' : 'anual', escolhendo: !planoPedido };
  const noPc = () => matchMedia('(hover:hover) and (pointer:fine)').matches, comMensagem = () => (noPc() ? cria.curtos[lingua] : zap(cria.whatsapp, cria.mensagens[lingua]));
  const girando = (texto) => `<div class="vazio"><p class="girando" role="status">${h(texto)}</p></div>`;
  async function criarConta() {
    if (!cria.codigo) {
      let de = ''; try { de = new URL(document.referrer).pathname; } catch (e) { /* veio direto */ }
      const r = await pedir('criar', { plano: cria.plano, ciclo: cria.ciclo, idioma: lingua, de });
      if (!r.ok) return mostrarFalha(r.motivo);
      Object.assign(cria, r);
      // sem a cobranca ligada nao ha o que escolher: a conta comeca com tudo liberado
      if (!cria.ligado) cria.plano = 'gratis';
    }
    return telaDeCriar();
  }
  const precoDe = (p) => redondo(cria.precos.find((x) => x.plano === p && x.ciclo === cria.ciclo).centavos);
  // ★★★ quem ja escolheu no site ve so o que escolheu, e troca se quiser: os dois campos e o botao
  //   ficam na primeira tela do celular
  const linhaDe = (p) => `<b>${h(t.inicio.planos[p])}</b><span class="quanto">${p === 'gratis' ? '$0' : precoDe(p) + ' <small>' + h(t.criar.por[cria.ciclo]) + '</small>'}</span><small class="tem">${h(p === 'plus' ? t.criar.tem.plus[cria.ciclo] : t.criar.tem[p])}</small>`;
  const opcoes = () => ['gratis', 'plus', 'pro'].map((p) => `<label class="opcao"><input type="radio" name="plano" value="${p}"${p === cria.plano ? ' checked' : ''}>${linhaDe(p)}</label>`).join('');
  const escolher_ = () => `<fieldset class="opcoes"><legend class="fora-da-vista">${h(t.criar.escolha)}</legend><div class="chave" role="group" aria-label="${h(t.plano.cobranca)}">${['anual', 'mensal'].map((x) => `<button type="button" data-cria-ciclo="${x}" aria-pressed="${x === cria.ciclo}">${h(t.plano[x])}</button>`).join('')}</div><div id="opcoes">${opcoes()}</div></fieldset>`;
  const aRenovar = () => (cria.plano === 'gratis' ? '' : por(t.criar.renova[cria.ciclo], { valor: precoDe(cria.plano) }));
  // ★★★★ quem cria a conta concorda com os Termos, entao eles ficam a um toque, junto do botao. Abrem
  //   em outra aba, para nao apagar o que ja foi escrito
  const aceita = () => { const c = t.criar, elo = (q) => `<a class="elo" href="/app/${c.aceita_paginas[q]}/" target="_blank" rel="noopener">${h(c.aceita_nomes[q])}</a>`; return h(c.aceita).replace(/\{(\w+)\}/g, (_, q) => elo(q)); };
  const guardarCriar = () => { for (const k of ['nome', 'empresa', 'email']) { const x = el('cria-' + k); if (x) cria[k] = x.value.trim(); } };
  function telaDeCriar(motivo) {
    const c = t.criar, marcado = (k) => (motivo === k ? ' aria-invalid="true" aria-describedby="cria-errado"' : ''), errado = (k, fala) => (motivo === k ? `<span class="errado" id="cria-errado" role="alert">${h(fala)}</span>` : '');
    tela = 'criar'; aberto = () => { guardarCriar(); telaDeCriar(); };
    moldura(`<form class="criar" data-faz="enter-no-criar" novalidate><h1 tabindex="-1">${h(c.titulo)}</h1><p class="sub">${h(c.sub)}</p>
${!cria.ligado || noApp ? '' : cria.escolhendo ? escolher_() : `<div class="opcao escolhida">${linhaDe(cria.plano)}<button type="button" class="elo" data-faz="trocar-plano">${h(c.trocar)}</button></div>`}
<label class="campo${motivo === 'nome' ? ' ruim' : ''}" for="cria-nome"><span>${h(c.nome)}</span><input class="entrada" id="cria-nome" autocomplete="name" maxlength="80" value="${h(cria.nome)}" required${marcado('nome')}><span class="dica">${h(c.nome_dica)}</span>${errado('nome', erroDe('nome'))}</label>
<label class="campo" for="cria-empresa"><span>${h(c.empresa)}</span><input class="entrada" id="cria-empresa" autocomplete="organization" maxlength="120" value="${h(cria.empresa)}"><span class="dica">${h(c.empresa_dica)}</span></label>
${cria.por_email ? `<label class="campo${motivo === 'email' ? ' ruim' : ''}" for="cria-email"><span>${h(c.email)}</span><input class="entrada" id="cria-email" type="email" autocomplete="email" maxlength="120" value="${h(cria.email)}"${marcado('email')}><span class="dica">${h(c.email_dica)}</span>${errado('email', t.erro.campo.aviso_email)}</label>
` : ''}<div><a class="botao largo" id="confirmar" href="${h(comMensagem())}" target="_blank" rel="noopener" data-confirmar>${icone('zap')}${h(c.confirmar)}</a><p class="dica">${h(c.como)}</p></div>
<p class="dica" id="renova">${aRenovar()}</p><p class="dica" id="aceita">${aceita()}</p></form>`, [c.ja_tem, location.pathname, t.entrar.entrar]);
    if (motivo) focar('cria-' + motivo, true);
  }
  // devolve se o WhatsApp abre ja neste toque: no computador aparece antes o quadro para a camera
  function confirmar() {
    guardarCriar();
    if (!/\p{L}{2}/u.test(cria.nome)) { telaDeCriar('nome'); return false; }
    if (cria.email && !/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(cria.email)) { telaDeCriar('email'); return false; }
    // sai junto com o toque, e nao segura o WhatsApp de abrir
    fetch(API + '/central/criar/' + cria.codigo, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nome: cria.nome, empresa: cria.empresa, email: cria.email, plano: cria.plano, ciclo: cria.ciclo, idioma: lingua }) }).catch(() => {});
    setTimeout(telaDeEnviar, noPc() ? 0 : 600);
    return !noPc();
  }
  function telaDeEnviar() {
    const c = t.criar, pc = noPc();
    tela = 'enviar'; aberto = () => telaDeEnviar(); cria.desde = cria.desde || Date.now();
    moldura(`<div class="passo"><h1 tabindex="-1">${h(c.envie)}</h1><p class="sub">${h(pc ? c.quadro : c.envie_sub)}</p>${pc ? `<img class="quadro" src="${API}/central/criar/${cria.codigo}/quadro.svg?lang=${lingua}" alt="${h(c.quadro_nome)}" width="232" height="232">` : ''}
<a class="botao largo" href="${h(comMensagem())}" target="_blank" rel="noopener">${icone('zap')}${h(pc ? c.neste : c.abrir)}</a><p class="girando" id="esperando" role="status">${h(c.esperando)}</p><p class="dica" id="demorou"${cria.demorou ? '' : ' hidden'}>${h(c.demorou)} <a class="elo" href="${h(zap(cria.whatsapp, cria.a_mostra[lingua]))}" target="_blank" rel="noopener">${h(c.a_mostra)}</a></p><button type="button" class="elo" data-faz="mudar-dados">${h(c.mudar)}</button></div>`, [c.ja_tem, location.pathname, t.entrar.entrar]);
    espreitar();
  }
  // ★★★ no celular a pagina fica parada atras do WhatsApp: volta a perguntar assim que reaparece
  let espreita = 0;
  async function espreitar() {
    clearTimeout(espreita);
    if (!el('esperando') || document.hidden) return;
    const r = await pedir('criar/' + cria.codigo);
    if (!el('esperando')) return;
    if (r.ok && r.chegou) { cria.final = r.final; telaDoCodigoDoSite(); return; }
    // ★★★ enviou e nada chegou: o aparelho pode ter perdido o codigo escondido, e aqui ele vai a mostra
    if (Date.now() - cria.desde > 40000) { cria.demorou = true; el('demorou').hidden = false; }
    clearTimeout(espreita); espreita = setTimeout(espreitar, 2500);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) espreitar(); });
  function telaDoCodigoDoSite(motivo) {
    const c = t.criar;
    tela = 'codigo-do-site'; aberto = () => telaDoCodigoDoSite();
    moldura(`<form data-faz="conferir-do-site" novalidate><h1 tabindex="-1">${h(c.chegou)}</h1><p class="sub">${por(c.chegou_sub, { final: cria.final })}</p>${caixa(motivo)}
<label class="campo" for="codigo"><span>${h(t.codigo.campo)}</span><input class="entrada codigo" id="codigo" type="text" inputmode="numeric" autocomplete="one-time-code" required></label>
<button class="botao largo" type="submit">${h(c.seguir)}</button><a class="elo" href="${h(comMensagem())}" target="_blank" rel="noopener">${h(c.de_novo)}</a></form>`, [c.ja_tem, location.pathname, t.entrar.entrar]);
    focar('codigo', true);
  }
  function telaDoFim(numero, dia) {
    const x = t.negocio.fim;
    tela = 'fim'; aberto = () => telaDoFim(numero, dia);
    moldura(`<div class="passo"><h1 tabindex="-1">${h(x.feito)}</h1><p class="sub">${por(x.feito_sub, { data: longa(dia, { day: 'numeric', month: 'long', year: 'numeric' }) })}</p>${numero ? `<a class="botao largo" href="${zap(numero)}" target="_blank" rel="noopener">${icone('zap')}${h(t.criar.abrir)}</a>` : ''}</div>`, false);
    app.querySelector('h1').focus();
  }
  // ja dentro: a pagina de pagar do plano que ela escolheu, ou o inicio
  async function seguir() {
    const r = await pedir('inicio');
    if (!r.ok) return mostrarFalha(r.motivo);
    chegar(r); tela = null; endereco = location.pathname;
    if (cria.plano === 'gratis') { history.replaceState(null, '', endereco + location.hash); return abrirTela(); }
    // quem voltar da pagina de pagar cai nos planos, e nao aqui de novo
    history.replaceState(null, '', endereco + '#plano'); ciclo = cria.ciclo;
    moldarLink(girando(t.criar.pagina));
    const p = await pedir('plano/assinar', { plano: cria.plano, ciclo: cria.ciclo, idioma: lingua });
    if (p.ok) return location.assign(p.url);
    await abrirTela(); return falhou(p);
  }

  // o sistema pode mandar para outro lugar: quem decide e ele, e nao esta pagina
  const seguirPara = (onde) => { memoria.por('numero', entrada.numero); memoria.por('senha', '1'); location.replace(onde); };
  const FAZ = {
    'enter-no-criar': () => { const b = el('confirmar'); if (b) b.click(); }, 'mudar-dados': () => telaDeCriar(), 'trocar-plano': () => { guardarCriar(); cria.escolhendo = true; telaDeCriar(); const x = app.querySelector('[name=plano]:checked'); if (x) x.focus(); },
    'conferir-do-site': async () => { const r = await pedir('criar/' + cria.codigo + '/conferir', { codigo: el('codigo').value }); return r.ok ? seguir() : telaDoCodigoDoSite(r.motivo); },
    tentar: () => (casa ? aberto() : comecar()),
    pedir: async () => {
      guardarNumero();
      const r = await pedir('codigo', { telefone: entrada.numero });
      if (!r.ok) return el('codigo') && r.motivo !== 'sem_conta' ? telaDoCodigo(r.motivo) : telaDeEntrar(r.motivo);
      entrada.pode_mandar_em = Date.now() + 60000; entrada.por = r.por;
      return telaDoCodigo();
    },
    esqueceu: () => { entrada.esqueceu = true; return FAZ.pedir(); },
    'com-senha': () => { guardarNumero(); entrada.com_senha = true; telaDeEntrar(); },
    trocar: () => telaDeEntrar(),
    entrar: async () => {
      guardarNumero();
      const r = await pedir('entrar', { telefone: entrada.numero, senha: el('senha').value });
      if (!r.ok) return telaDeEntrar(r.motivo);
      return r.ir ? seguirPara(r.ir) : entrou();
    },
    // quem chegou pelo "esqueceu a senha" passa pela senha nova, mesmo ja tendo uma
    conferir: async () => { const r = await pedir('conferir', { telefone: entrada.numero, codigo: el('codigo').value }); return !r.ok ? telaDoCodigo(r.motivo) : r.ir ? seguirPara(r.ir) : r.criar_senha || entrada.esqueceu ? telaDaSenha() : entrou(); },
    'criar-senha': async () => { const r = await pedir('senha', { senha: el('nova').value }); if (!r.ok) return telaDaSenha(r.motivo); await entrou(); return recado(t.senha.guardada); },
    depois: () => entrou(),
    sair: async () => { if (!exemplo) { const r = await pedir('sair', {}); if (!r.ok) return falhou(r); } tela = null; pendente = {}; return location.replace(location.pathname); },
    'trocar-senha': () => folhaDaSenha(),
    'mudar-senha': async () => {
      const a = el('atual'), r = await pedir('senha', { senha: el('nova').value, atual: a ? a.value : undefined });
      if (!r.ok) return r.motivo === 'exemplo' ? falhou(r) : folhaDaSenha(r.motivo);
      casa.tem_senha = casa.velho = entrada.com_senha = true; memoria.por('senha', '1'); folha.close(); recado(t.senha.guardada);
      return tela === 'inicio' || tela === 'perfil' ? aberto() : null;
    },
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // DENTRO
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★ SAIR FICA A DOIS TOQUES DE QUALQUER TELA: este botao, e o primeiro botao do perfil
  const botaoDoPerfil = () => `<a class="eu" href="#perfil" data-aba="perfil" aria-label="${h(t.perfil.titulo)}"${tela === 'perfil' ? ' aria-current="page"' : ''}><i>${icone('perfil')}</i><span><b>${h(casa.nome || t.perfil.titulo)}</b><small>${h(t.perfil.abrir)}</small></span></a>`;
  function casca(dentro) {
    const aba = (n) => `<a href="#${n === 'inicio' ? '' : n}" data-aba="${n}"${tela === n ? ' aria-current="page"' : ''}>${icone(n)}<span>${Array.isArray(t.abas[n]) ? h(t.abas[n][0]) + '<i>' + h(t.abas[n][1]) + '</i>' : h(t.abas[n])}</span></a>`;
    app.innerHTML = (exemplo ? '<p class="faixa-exemplo">' + h(t.exemplo.faixa) + '</p>' : '') + `<div class="casca"><div class="lado">${marca}<nav class="abas" aria-label="${h(t.central)}">${ABAS.map(aba).join('')}</nav>${ajudaELinguas()}${botaoDoPerfil()}</div><main class="miolo" id="miolo">${dentro}</main></div>`;
  }
  const VERDE = ['aceito', 'assinado', 'aprovado', 'paga'], ATRASO = ['vencido', 'vencida', 'disse'];
  const tom = (s) => (VERDE.includes(s) ? ' certo' : ATRASO.includes(s) ? ' atraso' : '');
  const qual = (d) => h(t.tipo[d.tipo]) + ' ' + h(d.numero), vai = (d) => `#${tela}/${d.id}`;
  // assinado, pago ou pago em parte, o desenho muda: o endereco muda junto, para nao vir o guardado
  const foto = (d) => `<img src="${SIGN}/${h(d.codigo)}/card.jpg?${VERDE.concat('vencido').includes(d.situacao) ? d.situacao : ''}${d.valor_centavos}" alt="" width="1200" height="630">`;
  function linha(d) {
    return `<li><a class="papel" href="${vai(d)}"><i class="folhinha" aria-hidden="true"></i><span class="nome"><b>${h(d.cliente)}</b><small>${qual(d)}, ${h(dia(d.data))}</small></span><span class="servico">${h(d.titulo)}</span><span class="quanto"><b>${dolares(d.valor_centavos)}${d.por ? ' <em>' + h(t.por[d.por]) + '</em>' : ''}</b><small class="sit${tom(d.situacao)}">${h(t.situacao[d.situacao])}</small></span></a></li>`;
  }

  // ── os numeros: do orcamento ao dinheiro, em que preco mais fecha, e o ano ─
  // ★★★ a mesma escala nas quatro barras, e so o que entrou na cor da empresa. Cada barra ja tem
  //   o nome e o valor ao lado: elas so mostram a proporcao
  const curto = (c) => dolares(c).replace(/\.00$/, ''), aFaixa = (f) => por(!f.de ? t.numeros.ate : !f.ate ? t.numeros.acima : t.numeros.entre, { a: curto(f.de || 0), b: curto(f.ate || 0) });
  const medida = (nome, valor, parte, todo, forte) => `<li><span>${nome}</span><b>${valor}</b><progress${forte ? ' class="forte"' : ''} value="${parte}" max="${todo || 1}" aria-hidden="true"></progress></li>`;
  let anoDoRelatorio = null;
  function osNumeros(n) {
    const x = t.numeros, f = n.funil, p = n.preco, anos = n.anos || [];
    if (!f && !anos.length) return '';
    if (!anos.includes(anoDoRelatorio)) anoDoRelatorio = anos[0];
    const caminho = f ? `<div><h3>${h(x.meses)}</h3><ul class="medidas">${['enviados', 'fechados', 'cobrados', 'recebidos'].map((k) => medida(quantos(x[k], f[k].n), curto(f[k].centavos), f[k].centavos, f.enviados.centavos, k === 'recebidos')).join('')}</ul></div>` : '';
    const preco = p ? `<div><h3>${p.fecha_tudo ? h(x.fecha_tudo) : p.melhor === null ? h(x.cada_preco) : por(x.melhor, { faixa: aFaixa(p.faixas[p.melhor]) })}</h3>${p.fecha_tudo ? '<p>' + por(x.pode_subir, { a: p.fechou, b: p.n }) + '</p>' : ''}<ul class="medidas">${p.faixas.map((y, i) => medida(h(maiuscula(aFaixa(y))), por(x.de, { a: y.fechou, b: y.n }), y.fechou, y.n, i === p.melhor)).join('')}</ul></div>` : '';
    const ano = anos.length ? `<div class="do-ano"><p><b>${por(x.relatorio, { ano: anoDoRelatorio })}</b>${h(x.relatorio_sub)}</p><div>${anos.length > 1 ? `<div class="chave" role="group" aria-label="${h(x.ano)}">${anos.slice(0, 3).map((a) => `<button type="button" data-ano="${a}" aria-pressed="${a === anoDoRelatorio}">${a}</button>`).join('')}</div>` : ''}<div>${[['pdf', 'PDF'], ['csv', x.planilha]].map(([k, nome]) => `<button type="button" class="botao leve baixo" data-relatorio="${k}" aria-label="${h(x.baixar + ' ' + nome)}">${icone('baixar')}<span>${h(nome)}</span></button>`).join('')}</div></div></div>` : '';
    return `<div class="secao"><h2>${h(f ? x.titulo : x.so_o_ano)}</h2></div><div class="numeros${caminho && preco ? '' : ' so-um'}">${caminho}${preco}${ano}</div>`;
  }
  const maiuscula = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  // ── inicio ─────────────────────────────────────────────────────────────────
  // ★★★ o ultimo papel aparece como o cliente recebe, com a marca de quem fez
  async function inicio() {
    const r = casa.velho ? await pedir('inicio') : casa, i = t.inicio;
    if (tela !== 'inicio') return;
    aberto = () => inicio();
    if (!r.ok) { mostrarFalha(r.motivo); return; }
    casa = r;
    const u = r.uso, falta = !r.tem_senha ? 'senha' : r.falta[0] || (!noApp && u.ligado && r.plano === 'gratis' && r.documentos.length ? 'plano' : null), f = falta && i.falta[falta], d = r.documentos[0], outros = d && d.codigo ? r.documentos.slice(1) : r.documentos;
    // o que ha para receber vem primeiro: e o que ela mais quer saber
    const n = r.numeros, dinheiro = r.a_receber.centavos || n.entrou.este_mes || n.entrou.mes_passado ? `<div class="receber"><dt>${h(i.a_receber)}</dt><dd><a href="#documentos" data-ver="invoice">${dolares(r.a_receber.centavos)}</a>${r.a_receber.vencidas ? `<small class="sit atraso">${quantos(i.vencidas, r.a_receber.vencidas)}</small>` : ''}</dd></div><div><dt>${h(i.recebido)}</dt><dd>${dolares(n.entrou.este_mes)}</dd></div>` : '';
    const uso = `<dl class="uso">${dinheiro}<div><dt>${h(i.plano)}</dt><dd><a href="#plano" data-aba="plano">${h(i.planos[r.plano])}</a></dd></div><div><dt>${h(u.teto === null ? i.neste_mes : i.neste_periodo)}</dt><dd>${u.teto === null ? quantos(i.documentos, r.neste_mes) : por(i.de_teto, u)}</dd></div></dl>`;
    const recusado = u.estado === 'atrasado' ? '<div class="recusado">' + caixa('recusado') + (noApp ? '' : '<a class="botao leve baixo" href="#plano" data-aba="plano">' + h(t.plano.trocar_cartao) + '</a>') + '</div>' : '';
    const convite = f ? `<div class="convite"><p><b>${h(f[0])}</b>${h(f[1])}</p>${falta === 'senha' ? `<button class="botao leve baixo" type="button" data-faz="trocar-senha">${h(f[2])}</button>` : falta === 'plano' ? `<a class="botao leve baixo" href="#plano" data-aba="plano">${h(f[2])}</a>` : `<a class="botao leve baixo" href="#${falta === 'email' ? 'perfil' : 'negocio'}" data-leva="${falta}">${h(f[2])}</a>`}</div>` : '';
    casca(`<div class="titulo"><h1 tabindex="-1">${r.nome ? por(i.ola, { nome: r.nome }) : h(i.ola_sem)}</h1><span class="ativo">${h(i.ativo)}</span></div>${recusado}
<div class="topo${d && d.codigo ? '' : ' so-uso'}">${d && d.codigo ? `<a class="ultimo" href="${vai(d)}">${foto(d)}<span><b>${h(d.cliente)}</b><small>${qual(d)}, ${h(dia(d.data))}</small></span><small class="sit${tom(d.situacao)}">${h(t.situacao[d.situacao])}</small></a>` : ''}<div>${uso}${convite}</div></div>
${osNumeros(n)}${outros.length ? `<div class="secao"><h2>${h(i.recentes)}</h2><a class="elo" href="#documentos" data-aba="documentos">${h(i.todos)}</a></div><ul class="papeis">${outros.map(linha).join('')}</ul>` : ''}${d ? '' : `<div class="vazio"><h2>${h(i.vazio)}</h2><p>${h(i.vazio_sub)}</p>${r.whatsapp ? `<a class="botao" href="${zap(r.whatsapp)}" target="_blank" rel="noopener">${icone('zap')}${h(i.abrir)}</a>` : ''}</div>`}`);
    r.velho = true;
  }

  // ── documentos ─────────────────────────────────────────────────────────────
  const lista = { busca: '', tipo: '', itens: [], mais: false, vez: 0 };
  function documentos() {
    const d = t.documentos;
    aberto = () => documentos();
    casca(`<h1 tabindex="-1">${h(t.abas.documentos)}</h1><div class="busca">${icone('lupa')}<input class="entrada" id="busca" type="search" enterkeyhint="search" autocomplete="off" maxlength="60" placeholder="${h(d.busca)}" aria-label="${h(d.busca)}" value="${h(lista.busca)}"></div>
<div class="filtros">${['', 'estimate', 'contrato', 'invoice', 'adendo'].map((x) => `<button type="button" data-tipo="${x}" aria-pressed="${x === lista.tipo}">${h(t.tipos[x || 'todos'])}</button>`).join('')}</div><div id="lista" aria-live="polite"></div>`);
    if (lista.itens.length) desenharLista();
    return procurar();
  }
  async function procurar(seguir) {
    // so a ultima procura desenha: a resposta de uma letra atras pode chegar depois
    const vez = ++lista.vez, q = new URLSearchParams();
    if (lista.busca) q.set('busca', lista.busca);
    if (lista.tipo) q.set('tipo', lista.tipo);
    if (seguir) q.set('antes', lista.itens[lista.itens.length - 1].id);
    const r = await pedir('documentos?' + q);
    if (vez !== lista.vez || !el('lista')) return;
    if (!r.ok) { el('lista').innerHTML = `<div class="vazio">${caixa(r.motivo)}<button type="button" class="botao leve baixo" data-faz="tentar">${h(t.tentar)}</button></div>`; return; }
    lista.itens = seguir ? lista.itens.concat(r.documentos) : r.documentos; lista.mais = r.mais;
    desenharLista();
  }
  function desenharLista() {
    const d = t.documentos;
    if (!lista.itens.length) { el('lista').innerHTML = `<div class="vazio"><p>${h(lista.busca ? d.nada : lista.tipo ? d.nada_do_tipo : d.nada_ainda)}</p></div>`; return; }
    let mes = '', html = '';
    for (const x of lista.itens) {
      const m = x.data.slice(0, 7);
      if (m !== mes) { html += (mes ? '</ul>' : '') + `<h2 class="mes">${h(longa(m + '-15', { month: 'long', year: 'numeric' }))}</h2><ul class="papeis">`; mes = m; }
      html += linha(x);
    }
    el('lista').innerHTML = html + '</ul>' + (lista.mais ? `<button type="button" class="botao leve largo mais" data-mais>${h(d.mais)}</button>` : '');
  }

  // ── um papel ───────────────────────────────────────────────────────────────
  // ★★★ a capa e a imagem que o cliente recebe com o link, e abre a pagina dele. O `minha`
  //   avisa que quem esta olhando e quem fez, e nao o cliente
  let papelAberto = null;
  function passosDe(r) {
    const p = t.papel, pg = r.pagamento, feito = (texto, quando) => ['', texto, quando && momento(quando)], atraso = r.tipo === 'invoice' ? !!r.vence_em && r.vence_em < casa.hoje : ATRASO.includes(r.situacao), falta = (texto, nota) => [atraso ? 'atraso' : 'falta', texto, nota], l = [feito(h(p.criado), r.criado_em)];
    if (r.visto_em) l.push(feito(h(p.aberto), r.visto_em));
    else if (!r.assinada_em && !VERDE.includes(r.situacao)) l.push(['falta', h(p.nao_aberto)]);
    if (r.assinada_em) l.push(feito(por(p.assinado[r.tipo], { nome: r.assinou }), r.assinada_em));
    else if (r.situacao === 'aceito') l.push(feito(h(p.virou)));
    else if (r.tipo === 'invoice') {
      for (const x of pg.recebidos) l.push(['', por(p.pagou, { valor: dolares(x.valor_centavos) }) + (x.forma ? ', ' + h(p.forma[x.forma]) : ''), h(longa(x.dia))]);
      if (r.situacao === 'paga') { if (!pg.recebidos.length) l.push(feito(h(p.pago), r.pago_em)); } else if (r.situacao === 'trocada') l.push(['falta', h(p.trocada), '']);
      else {
        if (pg.disse_em) l.push(['atraso', h(p.disse) + (pg.disse_como ? ', ' + h(p.forma[pg.disse_como]) : ''), momento(pg.disse_em)]);
        l.push(falta(pg.recebidos.length ? por(p.faltam, { valor: dolares(pg.falta_centavos) }) : h(p.espera.invoice), pg.prometido_para ? por(p.prometeu, { data: longa(pg.prometido_para) }) : r.vence_em ? por(atraso ? p.venceu : p.vence, { data: longa(r.vence_em) }) : h(p.ao_receber)));
        if (pg.lembrar_em) l.push(['falta', h(p.lembrete), por(p.lembrete_em, { data: longa(pg.lembrar_em) })]);
      }
    }
    else l.push(falta(h(p.espera[r.tipo]), r.valido_ate ? por(atraso ? p.venceu : p.vale, { data: longa(r.valido_ate) }) : ''));
    return l.map(([classe, texto, nota]) => `<li${classe ? ' class="' + classe + '"' : ''}>${texto}${nota ? '<small>' + nota + '</small>' : ''}</li>`).join('');
  }
  async function abrirPapel(id) {
    const r = await pedir('documentos/' + id);
    if (!r.ok) { falhou(r); history.replaceState(null, '', endereco + (tela === 'inicio' ? '' : '#' + tela)); return; }
    mostrarPapel(r);
    folha.scrollTop = 0;
  }
  // ── o antes e o depois do servico. A que ja foi num papel fica com ele ─────
  const asFotos = (r) => (!r.fotos || !r.fotos.length ? '' : `<section class="fotos"><h3>${h(t.papel.fotos)}</h3><ul>${r.fotos.map((f) => { const nome = h(t.papel.momento[f.momento]), u = h(f.url || API + '/central/fotos/' + f.id + '.jpg'); return `<li><a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="${nome}" width="${f.l}" height="${f.a}" loading="lazy"></a><span>${nome}</span>${f.no_papel ? '' : `<button type="button" class="elo" data-tirar-foto="${f.id}">${h(t.papel.tirar)}</button>`}</li>`; }).join('')}</ul></section>`);
  // ★★★ na invoice aberta, o que mais se faz e anotar que o dinheiro entrou, ou cobrar. Na paga, e
  //   mandar o recibo, que e o mesmo link
  function mostrarPapel(r) {
    papelAberto = r;
    const pg = r.pagamento, cobra = !!pg && pg.falta_centavos > 0 && r.situacao !== 'trocada', paga = r.situacao === 'paga', lembra = cobra && pg.lembrete && pg.na_hora;
    const p = t.papel, mandar = r.texto || lembra ? `<button type="button" class="botao${cobra ? ' leve' : ''}" data-mandar="${lembra ? 'lembrete' : ''}">${icone('mandar')}${h(lembra ? p.mandar_lembrete : paga ? p.mandar_recibo : p.mandar)}</button>` : '', ajuste = r.texto && (casa.whatsapp ? h(p.ajuste).replace(/\[(.+)\]/, (_, x) => `<a class="elo" target="_blank" rel="noopener" href="${zap(casa.whatsapp, por(p.ajuste_texto, { numero: r.numero }))}">${x}</a>`) : h(p.ajuste.replace(/[[\]]/g, '')));
    folha.setAttribute('aria-labelledby', 'papel-nome');
    encher(`<div class="dentro"><button type="button" class="fechar" data-fechar aria-label="${h(p.fechar)}">${icone('fechar')}</button>${r.link ? `<a class="capa" href="${h(r.link)}?minha=${lingua}" target="_blank" rel="noopener" aria-label="${h(p.ver)}">${foto(r)}</a>` : ''}
<div class="quem"><h2 id="papel-nome" tabindex="-1" autofocus>${h(r.cliente)}</h2><p class="valor">${dolares(r.valor_centavos)}${r.por ? '<small>' + h(t.por[r.por]) + '</small>' : ''}</p><p class="sub">${qual(r)}${r.versao > 1 ? ', ' + por(t.documentos.versao, { n: r.versao }) : ''}<br>${h(r.titulo)}</p></div>
<ol class="passos" aria-label="${h(p.o_que)}">${passosDe(r)}</ol><div class="acoes">${cobra ? `<button type="button" class="botao" data-faz="recebi">${icone('certo')}${h(p.recebi)}</button>` : ''}${mandar}<button type="button" class="botao${mandar || cobra ? ' leve' : ''}" data-baixar>${icone('baixar')}<span>${h(p.baixar)}</span></button>${r.link ? `<button type="button" class="botao leve" data-copiar>${icone('copiar')}${h(p.copiar)}</button>` : ''}</div>${asFotos(r)}${pg && pg.recebidos.length ? `<p class="nota"><button type="button" class="elo" data-faz="desfazer-recebido">${h(p.desfazer)}</button></p>` : ajuste ? '<p class="nota">' + ajuste + '</p>' : ''}</div>`);
    if (!folha.open) folha.showModal();
  }
  // ── "ja recebi" ────────────────────────────────────────────────────────────
  const FORMAS = ['zelle', 'cheque', 'dinheiro', 'venmo', 'cashapp', 'cartao', 'transferencia'];
  function folhaDoRecebido(motivo) {
    const r = papelAberto, p = t.papel, falta = r.pagamento.falta_centavos, tinha = el('r-valor') && { valor: el('r-valor').value, dia: el('r-dia').value, forma: (folha.querySelector('[name=forma]:checked') || {}).value }, v = tinha || { valor: dolares(falta).slice(1), dia: casa.hoje, forma: r.pagamento.disse_como };
    folha.setAttribute('aria-labelledby', 'recebi-nome');
    encher(`<form class="dentro" data-faz="guardar-recebido" novalidate><button type="button" class="fechar" data-fechar aria-label="${h(p.fechar)}">${icone('fechar')}</button><div><h2 id="recebi-nome" tabindex="-1" autofocus>${h(p.quanto)}</h2><p class="sub">${por(p.de_quem, { nome: r.cliente, numero: r.numero, valor: dolares(falta) })}</p></div>${caixa(motivo)}
<label class="campo"><span>${h(p.valor)}</span><input class="entrada" id="r-valor" inputmode="decimal" autocomplete="off" maxlength="16" value="${h(v.valor)}"></label>
<fieldset class="formas"><legend class="rotulo">${h(p.como)}</legend>${FORMAS.map((f) => `<label><input type="radio" name="forma" value="${f}"${v.forma === f ? ' checked' : ''}><span>${h(p.forma[f])}</span></label>`).join('')}</fieldset>
<label class="campo"><span>${h(p.dia)}</span><input class="entrada" id="r-dia" type="date" max="${casa.hoje}" value="${h(v.dia)}"></label>
<div class="acoes"><button class="botao" type="submit">${h(p.anotar)}</button><button type="button" class="botao leve" data-faz="voltar-ao-papel">${h(p.voltar)}</button></div></form>`);
    if (motivo && el('r-' + motivo)) el('r-' + motivo).focus();
  }
  async function anotarRecebido(corpo, dito) {
    const r = await pedir('documentos/' + papelAberto.id + '/recebi', corpo);
    if (!r.ok) return ['valor', 'dia'].includes(r.motivo) && el('r-valor') ? folhaDoRecebido(r.motivo) : falhou(r);
    // a lista e o inicio, que ficam por baixo da folha, mostram a situacao nova
    mostrarPapel(r); casa.velho = true; recado(dito);
    return aberto();
  }
  Object.assign(FAZ, {
    recebi: () => { folhaDoRecebido(); folha.scrollTop = 0; }, 'voltar-ao-papel': () => mostrarPapel(papelAberto),
    'guardar-recebido': () => anotarRecebido({ valor: el('r-valor').value, dia: el('r-dia').value, forma: (folha.querySelector('[name=forma]:checked') || {}).value }, t.papel.anotado),
    'desfazer-recebido': () => anotarRecebido({ desfazer: true }, t.papel.desfeito),
  });
  async function copiar(texto, dito) {
    try { await navigator.clipboard.writeText(texto); recado(dito); } catch (e) {
      const c = document.createElement('textarea'); c.value = texto; folha.appendChild(c); c.select();
      const deu = document.execCommand('copy'); c.remove(); recado(deu ? dito : erroDe('outro'), !deu);
    }
  }
  const baixar = (botao) => (papelAberto.pdf ? window.open(papelAberto.pdf, '_blank', 'noopener') : trazer(botao, 'documentos/' + papelAberto.id + '/pdf', 'Document-' + papelAberto.numero + '.pdf'));
  // o arquivo vem com a entrada dela, e fica no aparelho com o nome que o sistema deu
  async function trazer(botao, caminho, senao) {
    const dito = botao.querySelector('span'), antes = dito.textContent;
    dito.textContent = t.papel.baixando;
    try {
      const r = await fetch(API + '/central/' + caminho, { credentials: 'include' });
      if (r.status === 401) { sairDaTela(); return; }
      if (!r.ok) throw new Error(String(r.status));
      const nome = ((r.headers.get('content-disposition') || '').match(/filename="([^"]+)"/) || [])[1] || senao, bytes = await r.blob();
      // no aplicativo nao existe pasta de downloads: o PDF abre na folha de mandar, guardar e imprimir
      if (noApp && window.Capacitor) {
        const data = await new Promise((f, e) => { const l = new FileReader(); l.onload = () => f(l.result.split(',')[1]); l.onerror = e; l.readAsDataURL(bytes); });
        const { uri } = await nativo('Filesystem', 'writeFile', { path: nome, data, directory: 'CACHE' });
        dito.textContent = antes;
        await nativo('Share', 'share', { title: nome, files: [uri] }).catch((x) => { if (!desistiu(x)) throw x; });
        return;
      }
      const u = URL.createObjectURL(bytes), a = document.createElement('a');
      a.href = u; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000);
    } catch (e) { recado(erroDe(/^\d+$/.test(e.message) ? 'outro' : 'rede'), true); }
    dito.textContent = antes;
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // MEU NEGOCIO
  // ═══════════════════════════════════════════════════════════════════════════
  let meu = null, erros = {}, pendente = {};
  const EMPRESA = '#16181d';
  function amostraDe() {
    if (exemplo) return SIGN + '/demo-estimate/card.jpg';
    const m = mudancas(), q = new URLSearchParams({ v: String(meu.vez) });
    for (const k of ['nome', 'cor']) if (k in m) q.set(k, m[k]);
    return API + '/central/amostra.jpg?' + q;
  }
  // ★★★ as folhas pequenas sao fixas, e so a escolhida se desenha com a marca dela: doze desenhos a cada
  //   vez que alguem abre a tela seriam trabalho a toa para o servidor
  const osModelos = (r, n) => `<p class="dica">${h(n.modelo.dica)}</p><input type="hidden" id="c-modelo" data-campo="modelo" value="${h(r.campos.modelo)}"><div class="modelos" role="radiogroup" aria-label="${h(n.parte.modelo)}">${r.modelos.map((m) => `<label class="modelo"><input type="radio" name="modelo" value="${m}"${m === r.campos.modelo ? ' checked' : ''}><img src="modelos/${m}.jpg?v=1" alt="" width="300" height="388" loading="lazy"><b>${h(n.modelo.nomes[m][0])}</b><small>${h(n.modelo.nomes[m][1])}</small></label>`).join('')}</div><figure class="folha-modelo"><a id="modelo-grande" target="_blank" rel="noopener"><img id="folha-modelo" alt="" width="935" height="1210"></a><figcaption id="modelo-nome"></figcaption></figure>`;
  function trocarFolha() {
    const m = el('c-modelo').value, d = mudancas(), q = new URLSearchParams({ modelo: m }), a = el('folha-modelo');
    if (!exemplo) { q.set('v', String(meu.vez)); for (const k of ['nome', 'cor']) if (k in d) q.set(k, d[k]); }
    const u = API + '/central/' + (exemplo ? 'exemplo/' : '') + 'modelo.jpg?' + q;
    el('modelo-nome').textContent = t.negocio.modelo.folha.replace('{nome}', t.negocio.modelo.nomes[m][0]); a.alt = el('modelo-nome').textContent; el('modelo-grande').setAttribute('aria-label', t.negocio.modelo.abrir);
    if (a.src === u) return;
    if (a.src) a.classList.add('trocando');
    a.onload = a.onerror = () => a.classList.remove('trocando'); a.src = u; el('modelo-grande').href = u;
  }
  const campoDe = (c, p) => (k, o = {}) => `<label class="campo${o.classe ? ' ' + o.classe : ''}" for="c-${k}"><span>${h(t.negocio.campo[k])}</span><input class="entrada" id="c-${k}" data-campo="${k}" value="${h(c[k])}" placeholder="${h(o.dentro || p[k] || '')}" type="${o.tipo || 'text'}"${o.modo ? ` inputmode="${o.modo}"` : ''} autocomplete="${o.auto || 'off'}" maxlength="${o.teto || 160}">${t.negocio.dica[k] ? `<span class="dica">${h(t.negocio.dica[k])}</span>` : ''}</label>`;
  const barraDeGuardar = () => `<div class="guardar" hidden><span></span><button type="button" class="botao leve baixo" data-desfazer>${h(t.negocio.desfazer)}</button><button type="submit" class="botao baixo">${h(t.negocio.guardar)}</button></div>`;
  // o que estava escrito e ainda nao foi guardado volta para o lugar, na tela que tem o campo
  function devolverPendente() { for (const [k, v] of Object.entries(pendente)) if (el('c-' + k)) { escrever(k, v); delete pendente[k]; } }
  async function negocio(novo) {
    const r = novo || await pedir('negocio'), n = t.negocio;
    if (tela !== 'negocio') return;
    aberto = () => { guardarOQueFalta(); return negocio(meu); };
    if (!r.ok) { mostrarFalha(r.motivo); return; }
    meu = Object.assign(r, { vez: Date.now() }); erros = {};
    const c = r.campos, p = r.padrao;
    const campo = campoDe(c, p);
    const escolher = (k, opcoes, classe) => `<label class="campo ${classe}" for="c-${k}"><span>${h(n.campo[k])}</span><select class="entrada" id="c-${k}" data-campo="${k}">${opcoes.map(([v, x]) => `<option value="${h(v)}"${v === c[k] ? ' selected' : ''}>${h(x)}</option>`).join('')}</select></label>`;
    const parte = (nome, dentro) => `<fieldset class="parte"><h2>${h(n.parte[nome])}</h2><div class="campos">${dentro}</div></fieldset>`;
    const garantias = [['', n.sem]].concat(r.garantias.map((g) => [g, n.garantias[g]]), c.garantia && !r.garantias.includes(c.garantia) ? [[c.garantia, c.garantia]] : []);
    const logo = `<div class="logo-caixa${r.logo ? (r.logo_clara ? ' clara' : '') : ' vazia'}">${r.logo ? `<img src="${exemplo ? SIGN + '/demo/logo' : API + '/central/logo?v=' + r.logo}" alt="">` : h(n.sem)}</div>`;
    casca(`<h1 tabindex="-1">${h(n.titulo)}</h1><p class="sub">${h(n.sub)}</p><figure class="amostra"><img id="amostra" alt="" width="1200" height="630"><figcaption>${h(n.amostra)}</figcaption></figure><form id="pagina" class="parte" data-faz="guardar-pagina" novalidate></form><form id="videos" class="parte" data-faz="mandar-video" novalidate></form>
<form id="negocio" novalidate>${parte('topo', campo('nome', { auto: 'organization' }) + `<div><span class="rotulo">${h(n.campo.logo)}</span><div class="logo-campo">${logo}<button type="button" class="botao leve baixo" data-logo>${h(r.logo ? n.trocar_logo : n.escolher_logo)}</button>${r.logo ? `<button type="button" class="elo" data-tirar-logo>${h(n.tirar_logo)}</button>` : ''}<input type="file" id="arquivo" accept="image/png,image/jpeg,image/webp" hidden></div></div>
<div class="campo"><label class="rotulo" for="c-cor">${h(n.campo.cor)}</label><div class="cor-campo"><input type="color" id="c-cor" data-campo="cor" value="${h(c.cor || r.cor_da_logo || EMPRESA)}" data-escolhida="${c.cor ? '1' : ''}"><button type="button" class="elo" data-sem-cor${c.cor ? '' : ' hidden'}>${h(r.cor_da_logo ? n.cor_da_logo : n.tirar_cor)}</button></div><span class="dica">${h(n.dica.cor)}</span></div>`)}
${r.modelos ? parte('modelo', osModelos(r, n)) : ''}
${parte('contato', campo('telefone', { tipo: 'tel', auto: 'tel', classe: 'meio', teto: 40 }) + campo('email', { tipo: 'email', auto: 'email', classe: 'meio', teto: 120 }) + campo('endereco', { auto: 'street-address' }) + campo('cidade', { classe: 'terco', auto: 'address-level2', teto: 60 }) + escolher('estado', [['', '']].concat(r.estados.map((x) => [x, x])), 'terco curto') + campo('cep', { classe: 'terco curto', modo: 'numeric', auto: 'postal-code', teto: 12 }))}
${parte('contrato', campo('responsavel', { teto: 80 }) + campo('sinal_padrao', { modo: 'decimal', classe: 'meio', teto: 8 }) + escolher('garantia', garantias, 'meio') + escolher('seguro', [['', n.nao_dito], ['sim', n.seguro.sim], ['nao', n.seguro.nao]], 'meio') + campo('licenca', { classe: 'meio', teto: 60 }))}
${parte('paga', `<p class="dica">${h(n.dica.paga)}</p>` + campo('zelle', { teto: 120 }) + campo('cheque', { classe: 'meio', dentro: c.nome, teto: 80 }) + campo('venmo', { classe: 'meio', dentro: '@', teto: 40 }) + campo('cashapp', { classe: 'meio', dentro: '$', teto: 40 }) + campo('link_cartao', { classe: 'meio', dentro: 'https://', teto: 200 }) + `<label class="marcar" for="c-dinheiro"><input type="checkbox" id="c-dinheiro" data-campo="dinheiro"${c.dinheiro ? ' checked' : ''}>${h(n.campo.dinheiro)}</label>`)}
${parte('avaliar', campo('link_avaliacao', { modo: 'url', dentro: 'https://g.page/r/', teto: 480 }))}
<div class="parte"><h2>${h(t.perfil.conta)}</h2><div class="acesso"><p>${h(t.perfil.conta_dica)}</p><a class="botao leve baixo" href="#perfil" data-aba="perfil">${h(t.perfil.abrir)}</a></div></div>
${barraDeGuardar()}</form>`);
    pagina(); videos();
    devolverPendente();
    raiz.style.setProperty('--deles', r.cor_usada);
    conferirMudancas(); trocarAmostra(); if (r.modelos) trocarFolha();
  }
  const deTela = (x) => (x.type === 'checkbox' ? (x.checked ? 'sim' : '') : x.type === 'color' ? (x.dataset.escolhida ? x.value : '') : x.value.trim());
  function escrever(k, v) { const x = el('c-' + k); if (x.type === 'checkbox') x.checked = !!v; else if (x.type === 'color') { x.dataset.escolhida = v ? '1' : ''; x.value = v || meu.cor_da_logo || EMPRESA; } else x.value = v; if (k === 'modelo') { for (const o of app.querySelectorAll('.modelo input')) o.checked = o.value === v; trocarFolha(); } }
  function mudancas() { const m = {}; for (const x of app.querySelectorAll('[data-campo]')) { const v = deTela(x); if (v !== meu.campos[x.dataset.campo]) m[x.dataset.campo] = v; } return m; }
  const temFormulario = () => !!(meu && (el('negocio') || el('perfil')));
  function guardarOQueFalta() { if (temFormulario()) Object.assign(pendente, mudancas()); }
  function conferirMudancas() {
    const g = app.querySelector('.guardar'), n = Object.keys(mudancas()).length;
    g.hidden = !n; g.firstElementChild.textContent = quantos(t.negocio.mudou, n);
    if (el('c-cor')) app.querySelector('[data-sem-cor]').hidden = !el('c-cor').dataset.escolhida;
  }
  function marcarErros() {
    for (const x of app.querySelectorAll('[data-campo]')) {
      const c = x.closest('.campo'), k = x.dataset.campo, ja = c && c.querySelector('.errado');
      if (!c) continue;
      c.classList.toggle('ruim', !!erros[k]); if (ja) ja.remove();
      if (erros[k]) { const s = document.createElement('span'); s.className = 'errado'; s.id = 'e-' + k; s.textContent = t.erro.campo[k]; c.appendChild(s); x.setAttribute('aria-invalid', 'true'); x.setAttribute('aria-describedby', s.id); } else { x.removeAttribute('aria-invalid'); x.removeAttribute('aria-describedby'); }
    }
  }
  function trocarAmostra() {
    const a = el('amostra'), u = a && amostraDe();
    if (!a || a.src === u) return;
    if (a.src) a.classList.add('trocando');
    a.onload = a.onerror = () => a.classList.remove('trocando'); a.src = u;
  }
  async function guardarNegocio(botao) {
    const r = await ocupar(botao, () => pedir('negocio', mudancas()));
    if (!r.ok) { if (r.motivo !== 'campos') return falhou(r); erros = Object.fromEntries(r.erros.map((k) => [k, 1])); marcarErros(); recado(t.erro.campos, true); return el('c-' + r.erros[0]).focus(); }
    return redesenhar(r, t.negocio.guardado);
  }
  async function redesenhar(r, dito) { const y = scrollY; casa.velho = true; await (tela === 'perfil' ? perfil : negocio)(r); scrollTo(0, y); recado(dito); }
  // ★★★ a foto do celular tem dez vezes o que a logo precisa: encolhe aqui, antes de subir
  async function mandarLogo(arquivo) {
    let b = null;
    try {
      const i = await createImageBitmap(arquivo), k = Math.min(1, 1200 / Math.max(i.width, i.height)), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(i.width * k)); c.height = Math.max(1, Math.round(i.height * k)); c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      const virar = (tipo, q) => new Promise((ok) => { c.toBlob(ok, tipo, q); });
      b = await virar('image/png'); if (b && b.size > 3e6) b = await virar('image/jpeg', 0.92);
    } catch (e) { b = null; }
    return b ? depoisDaLogo(await pedir('logo', b), t.negocio.logo_guardada) : recado(erroDe('logo'), true);
  }
  function depoisDaLogo(r, dito) { if (!r.ok) return falhou(r); guardarOQueFalta(); return redesenhar(r, dito); }
  function folhaDaSenha(motivo) {
    const s = t.senha;
    folha.setAttribute('aria-labelledby', 'senha-nome');
    encher(`<form class="dentro" data-faz="mudar-senha" novalidate><button type="button" class="fechar" data-fechar aria-label="${h(t.papel.fechar)}">${icone('fechar')}</button><h2 id="senha-nome">${h(casa.tem_senha ? s.trocar : s.criar)}</h2>${caixa(motivo)}<input type="text" autocomplete="username" value="${h(casa.telefone)}" hidden>${casa.pede_atual ? olho('atual', s.atual, 'current-password') : ''}${olho('nova', s.nova, 'new-password')}<p class="dica">${h(s.minimo)}</p><button class="botao" type="submit">${h(s.guardar)}</button></form>`);
    if (!folha.open) folha.showModal();
    folha.querySelector('input:not([hidden])').focus();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // O PERFIL · quem entrou, a senha, a lingua, e a saida
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★ O BOTAO DE SAIR VEM PRIMEIRO, no cartao de cima, e aparece sem rolar a tela
  const letras = (nome) => nome.split(/\s+/).filter((x) => /^\p{L}/u.test(x)).slice(0, 2).map((x) => x[0].toUpperCase()).join('');
  async function perfil(novo) {
    const r = novo || await pedir('negocio'), n = t.negocio, x = t.perfil;
    if (tela !== 'perfil') return;
    aberto = () => { guardarOQueFalta(); return perfil(meu); };
    if (!r.ok) { mostrarFalha(r.motivo); return; }
    meu = Object.assign(r, { vez: Date.now() }); erros = {};
    const c = r.campos, campo = campoDe(c, r.padrao), nome = c.responsavel || r.padrao.responsavel || c.nome || casa.telefone, iniciais = letras(nome);
    casca(`<h1 tabindex="-1">${h(x.titulo)}</h1><section class="cartao-eu"><i class="retrato" aria-hidden="true">${iniciais ? h(iniciais) : icone('perfil')}</i><div><h2>${h(nome)}</h2><p class="sub">${[c.nome, casa.telefone].filter((y) => y && y !== nome).map(h).join('<br>')}</p></div><button type="button" class="botao leve" data-faz="sair">${icone('sair')}${h(x.sair)}</button></section>
<form id="perfil" novalidate><fieldset class="parte"><h2>${h(x.dados)}</h2><div class="campos">${campo('responsavel', { teto: 80, auto: 'name' })}${r.por_email ? campo('aviso_email', { tipo: 'email', auto: 'email', teto: 120 }) + `<label class="marcar" for="c-avisos"><input type="checkbox" id="c-avisos" data-campo="avisos"${c.avisos ? ' checked' : ''}>${h(n.campo.avisos)}</label>` : ''}</div></fieldset>
<div class="parte"><h2>${h(n.parte.acesso)}</h2><div class="acesso"><p>${h(n.numero)}<br><b>${h(casa.telefone)}</b></p><button type="button" class="botao leve baixo" data-faz="trocar-senha">${h(casa.tem_senha ? t.senha.trocar : t.senha.criar)}</button></div></div>
<div class="parte"><h2>${h(x.lingua)}</h2><div class="filtros da-lingua">${Object.keys(TEXTOS).map((l) => `<button type="button" data-lingua="${l}" lang="${l}" aria-pressed="${l === lingua}">${h(TEXTOS[l].nome)}</button>`).join('')}</div></div>
<div class="parte"><h2>${h(t.ajuda.nome)}</h2><div class="acesso"><p>${h(t.ajuda.dica)}</p>${daAjuda('botao leve baixo', t.ajuda.abrir)}</div></div>
<div class="parte"><h2>${h(n.fim.titulo)}</h2><div class="acesso"><p>${h(n.fim.dica)}</p><button type="button" class="botao leve baixo" data-faz="encerrar">${h(n.fim.titulo)}</button></div></div>
${barraDeGuardar()}</form>`);
    devolverPendente(); conferirMudancas();
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // A PAGINA PUBLICA · dentro de Meu negocio, e nao numa aba nova
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★★ NADA VEM MARCADO: quem liga a pagina, escolhe cada foto e diz que o dono do lugar deixou e a pessoa
  let vit = null;
  async function pagina(novo) {
    const r = novo || await pedir('vitrine'), x = t.vitrine, f = el('pagina');
    if (!f || tela !== 'negocio') return;
    if (!r.ok) { f.innerHTML = `<h2>${h(x.titulo)}</h2><div class="campos">${caixa(r.motivo)}</div>`; return; }
    vit = r;
    const foto = (id) => (exemplo ? SIGN + '/pro/demo/work/1-' + (id === 1 ? 'before' : 'after') + '.jpg' : API + '/central/fotos/' + id + '.jpg');
    const pares = r.pares.map((p, i) => `<label class="par"><input type="checkbox" name="par" value="${i}"${p.escolhido ? ' checked' : ''}><span class="par-fotos"><img src="${foto(p.antes)}" alt="${h(x.antes)}" loading="lazy"><img src="${foto(p.depois)}" alt="${h(x.depois)}" loading="lazy"></span><span>${h(p.titulo)}</span></label>`).join('');
    const pedidos = r.pedidos.map((p) => `<li><p><b>${h(p.nome)}</b> <small>${h(momento(p.criado_em))}, ZIP ${h(p.cep)}</small></p><p>${h(p.servico)}</p><p><a class="elo" href="tel:+${h(p.digitos)}">${h(p.telefone)}</a>${p.virou ? ` <small class="virou">${h(x.virou)}</small>` : ''}</p></li>`).join('');
    const avals = r.avaliacoes && r.avaliacoes.lista.map((a) => `<li><p><b>${h(a.nome)}</b> <small>${a.nota} ${h(x.de_5)}</small></p>${a.texto ? `<p>${h(a.texto)}</p>` : ''}</li>`).join('');
    f.innerHTML = `<h2>${h(x.titulo)}</h2><div class="campos"><p class="dica">${h(x.sub)}</p>${r.no_ar ? `<div class="no-ar"><span class="ativo">${h(x.no_ar)}</span><a class="elo" href="${h(r.link)}" target="_blank" rel="noopener">${h(r.link.replace('https://', ''))}</a><button type="button" class="botao leve baixo" data-faz="copiar-pagina">${icone('copiar')}${h(x.copiar)}</button></div>` : ''}
<fieldset class="oficios"><legend class="rotulo">${por(x.oficios, { n: r.teto_oficios })}</legend>${r.lista.map((o) => `<label><input type="checkbox" name="oficio" value="${o}"${r.oficios.includes(o) ? ' checked' : ''}><span>${h(x.oficio[o])}</span></label>`).join('')}</fieldset>
<label class="campo" for="v-area"><span>${h(x.area)}</span><input class="entrada" id="v-area" value="${h(r.area)}" placeholder="Orlando, Winter Park, Kissimmee" maxlength="160" autocomplete="off"><span class="dica">${h(x.area_dica)}</span></label>
${'na_busca' in r ? `<label class="marcar" for="v-busca"><input type="checkbox" id="v-busca"${r.na_busca ? ' checked' : ''}>${h(x.busca)}</label><p class="dica">${h(x.busca_dica)} <a class="elo" href="${SIGN}/pro/${r.na_busca && !exemplo ? '' : 'sample-search'}" target="_blank" rel="noopener">${h(x.busca_ver)}</a></p>` : ''}
<fieldset class="pares"><legend class="rotulo">${h(x.fotos)}</legend>${pares || `<p class="dica">${h(x.sem_fotos)}</p>`}${pares && r.com_video ? `<p class="dica">${h(x.video)}</p>` : ''}</fieldset>
${pares ? `<label class="marcar" for="v-sim"><input type="checkbox" id="v-sim">${h(x.sim)}</label>` : ''}<div id="v-erro"></div>
<div class="acoes"><button type="submit" class="botao baixo">${h(r.no_ar ? x.guardar : x.ligar)}</button>${r.no_ar ? `<button type="button" class="elo" data-faz="desligar-pagina">${h(x.desligar)}</button>` : `<a class="elo" href="${SIGN}/pro/demo" target="_blank" rel="noopener">${h(x.exemplo)}</a>`}</div>
${avals ? `<div class="pedidos avaliacoes"><h3>${h(x.avaliacoes)} <small>${r.avaliacoes.media.toLocaleString(LOCAL[lingua], { minimumFractionDigits: 1 })} ${h(x.de_5)} (${r.avaliacoes.quantas})</small></h3><p class="dica">${h(x.avaliacoes_dica)}</p><ul>${avals}</ul></div>` : ''}
${pedidos ? `<div class="pedidos"><h3>${h(x.pedidos)}</h3><ul>${pedidos}</ul></div>` : ''}</div>`;
  }
  async function guardarPagina(no_ar) {
    const f = el('pagina'), de = (nome) => [...f.querySelectorAll(`[name=${nome}]:checked`)].map((x) => x.value), sim = el('v-sim'), busca = el('v-busca');
    const r = await pedir('vitrine', { no_ar, oficios: de('oficio'), area: el('v-area').value.trim(), trabalhos: no_ar ? de('par').map((i) => [vit.pares[i].antes, vit.pares[i].depois]) : [], autorizado: !!(sim && sim.checked), na_busca: busca ? busca.checked : undefined });
    if (!r.ok) { if (r.motivo === 'exemplo') return falhou(r); el('v-erro').innerHTML = caixa(r.motivo); return el('v-erro').scrollIntoView({ block: 'center' }); }
    await pagina(r); return recado(no_ar ? t.vitrine.guardada : t.vitrine.desligada);
  }
  Object.assign(FAZ, { 'guardar-pagina': () => guardarPagina(true), 'desligar-pagina': () => guardarPagina(false), 'copiar-pagina': () => copiar(vit.link, t.vitrine.copiado) });

  // ═══════════════════════════════════════════════════════════════════════════
  // OS VIDEOS · logo abaixo da pagina publica, porque so publica quem tem ela no ar
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★ O ARQUIVO SOBE COM BARRA, por `XMLHttpRequest`: o `fetch` nao conta quanto ja foi, e um video no
  //   plano de dados do celular pode levar minutos
  let vid = null, subindo = null;
  async function videos(novo) {
    const r = novo || await pedir('videos'), x = t.videos, f = el('videos');
    if (!f || tela !== 'negocio' || subindo) return;
    if (!r.ok) { f.innerHTML = `<h2>${h(x.titulo)}</h2><div class="campos">${caixa(r.motivo)}</div>`; return; }
    const escrito = el('vd-legenda') && el('vd-legenda').value; vid = r;
    const lista = r.videos.map((v) => {
      const e = v.estado, ruim = e === 'falhou' || e === 'recusado', capa = exemplo ? `${SIGN}/reels/sample/${v.id}.jpg` : v.tem_capa && `${API}/central/videos/${v.id}.jpg`;
      return `<li><span class="vd-capa">${capa ? `<img src="${capa}" alt="" loading="lazy">` : icone('video')}</span><div><p><b class="vd-${e}">${h(x.estado[e])}</b> <small>${h(momento(v.criado_em))}</small></p>${v.legenda ? `<p class="vd-dita">${h(v.legenda)}</p>` : ''}${ruim || e === 'analise' ? `<p class="${ruim ? 'vd-porque' : 'dica'}">${h(x.motivo[v.motivo] || x.motivo.outro)}</p>` : e === 'fila' ? `<p class="dica">${h(x.fila)}</p>` : `<p class="dica">${por(v.vistas === 1 ? x.vista : x.vistas, { n: v.vistas })}, ${por(v.curtidas === 1 ? x.curtida : x.curtidas, { n: v.curtidas })}</p>`}
<p class="vd-acoes">${v.link ? `<a class="elo" href="${h(v.link)}" target="_blank" rel="noopener">${h(x.ver)}</a><button type="button" class="elo" data-faz="copiar-video" data-id="${v.id}">${h(x.copiar)}</button>` : ''}<button type="button" class="elo" data-faz="apagar-video" data-id="${v.id}">${h(x.apagar)}</button></p></div></li>`;
    }).join('');
    const verExemplo = `<a class="elo" href="${SIGN}/reels${exemplo || !r.aberto ? '/sample' : ''}" target="_blank" rel="noopener">${h(exemplo || !r.aberto ? x.exemplo : x.ver_todos)}</a>`;
    const mandar = !r.aberto ? `<p class="aviso">${h(x.fechado)}</p><div class="acoes">${verExemplo}</div>` : !r.pagina_no_ar ? `<p class="aviso">${h(x.sem_pagina)}</p><div class="acoes">${verExemplo}</div>` : `<div class="vd-novo"><input type="file" id="vd-arquivo" accept="video/*" hidden><button type="button" class="botao leve baixo" data-faz="escolher-video">${icone('video')}${h(x.escolher)}</button><p class="dica" id="vd-nome">${por(x.tamanho, { n: r.segundos })}</p></div>
<label class="campo" for="vd-legenda"><span>${h(x.legenda)}</span><textarea class="entrada" id="vd-legenda" rows="2" maxlength="300" placeholder="${h(x.legenda_dentro)}"></textarea><span class="dica">${h(x.legenda_dica)}</span></label>
<label class="campo" for="vd-oficio"><span>${h(x.oficio)}</span><select class="entrada" id="vd-oficio">${r.oficios.map((o) => `<option value="${o}">${h(t.vitrine.oficio[o])}</option>`).join('')}</select></label>
<label class="marcar" for="vd-sim"><input type="checkbox" id="vd-sim">${h(x.sim)}</label><div id="vd-erro"></div><div id="vd-indo" role="status" hidden><p></p><progress max="100" value="0"></progress></div>
<div class="acoes"><button type="submit" class="botao baixo">${h(x.publicar)}</button>${verExemplo}</div>`;
    f.innerHTML = `<h2>${h(x.titulo)}</h2><div class="campos"><p class="dica">${h(x.sub)}</p>${mandar}${lista ? `<div class="pedidos vd-lista"><h3>${h(x.seus)}${r.seguidores ? ` <small>${por(r.seguidores === 1 ? x.seguidor : x.seguidores, { n: r.seguidores })}</small>` : ''}</h3><ul>${lista}</ul></div>` : ''}</div>`;
    if (escrito && el('vd-legenda')) el('vd-legenda').value = escrito;
    // o que esta sendo preparado muda sozinho na tela, enquanto ela estiver aberta
    if (!exemplo && r.videos.some((v) => v.estado === 'fila')) daqui('videos', 6000, async () => { const f2 = el('videos'); if (!f2 || document.hidden || (el('vd-arquivo') && el('vd-arquivo').files.length)) return daqui('videos', 6000, () => videos()); return videos(); });
  }
  const erroDoVideo = (motivo) => { el('vd-erro').innerHTML = caixa(motivo); el('vd-erro').scrollIntoView({ block: 'center' }); };
  // quem escolhe ja descobre se nao serve, antes de gastar o plano de dados
  function escolheuVideo(a) {
    const x = t.videos, f = el('vd-arquivo'), diz = (texto) => { el('vd-nome').textContent = texto; }; el('vd-erro').innerHTML = '';
    if (a.size > 200 * 1048576) { f.value = ''; diz(x.nenhum); return erroDoVideo('video_grande'); }
    diz(a.name + ', ' + Math.max(1, Math.round(a.size / 1048576)) + ' MB');
  }
  const subir = (id, a, andou) => new Promise((ok) => {
    const p = new XMLHttpRequest(); subindo = p; p.open('POST', API + '/central/videos/' + id); p.withCredentials = true; p.setRequestHeader('Content-Type', 'application/octet-stream');
    p.upload.onprogress = (e) => { if (e.lengthComputable) andou(Math.floor(100 * e.loaded / e.total)); };
    p.onload = () => { let j = null; try { j = JSON.parse(p.responseText); } catch (e) { /* o proxy respondeu no lugar do sistema */ } ok(j && typeof j.ok === 'boolean' ? j : { ok: false, motivo: 'video' }); };
    p.onerror = p.onabort = () => ok({ ok: false, motivo: 'rede' }); p.send(a);
  });
  async function mandarVideo() {
    const x = t.videos, a = el('vd-arquivo') && el('vd-arquivo').files[0], f = el('videos');
    if (!f || subindo || !el('vd-sim')) return;
    if (exemplo) return falhou({ motivo: 'exemplo' });
    if (!a) return erroDoVideo('video_falta'); if (!el('vd-sim').checked) return erroDoVideo('video_sim');
    el('vd-erro').innerHTML = '';
    const r = await pedir('videos', { legenda: el('vd-legenda').value, oficio: el('vd-oficio').value, autorizado: true });
    if (!r.ok) return erroDoVideo(r.motivo);
    const indo = el('vd-indo'), diz = (n) => { indo.querySelector('p').textContent = n < 100 ? x.indo.replace('{n}', n) : x.quase; indo.querySelector('progress').value = n; };
    indo.hidden = false; diz(0); f.querySelectorAll('.acoes button,.vd-novo button,.campo .entrada,#vd-sim').forEach((b) => { b.disabled = true; });
    const s = await subir(r.id, a, diz); subindo = null;
    if (!s.ok) { if (el('videos') !== f) return falhou(s); indo.hidden = true; f.querySelectorAll(':disabled').forEach((b) => { b.disabled = false; }); return erroDoVideo(s.motivo); }
    if (el('vd-legenda')) el('vd-legenda').value = ''; await videos(); return recado(x.mandado);
  }
  Object.assign(FAZ, {
    'escolher-video': () => (exemplo ? falhou({ motivo: 'exemplo' }) : el('vd-arquivo').click()), 'mandar-video': mandarVideo,
    'copiar-video': (b) => copiar(vid.videos.find((v) => v.id === Number(b.dataset.id)).link, t.vitrine.copiado),
    'apagar-video': async (b) => {
      // o segundo toque confirma: apagado nao volta
      if (!b.dataset.certeza) { b.dataset.certeza = '1'; b.textContent = t.videos.apagar_certeza; b.classList.add('vd-porque'); return; }
      const r = await pedir('videos/' + b.dataset.id + '/apagar', {}); if (!r.ok) return falhou(r);
      await videos(r); return recado(t.videos.apagado);
    } });

  // ═══════════════════════════════════════════════════════════════════════════
  // PLANO E COBRANCA
  // ═══════════════════════════════════════════════════════════════════════════
  // ★★★★★ O CARTAO NUNCA PASSA POR ESTA PAGINA: pagar, trocar o cartao e ver fatura abrem a
  //   pagina da cobranca, e a pessoa volta para ca.
  //
  // ★★★ A escolha e a do site, com os mesmos textos e o mesmo desenho, na aba e no link que
  //   chega no WhatsApp
  let dele = null, ciclo = '', festa = '';
  const redondo = (c) => dolares(c).replace(/\.00$/, ''), nomeDe = (p, c) => t.inicio.planos[p] + (c ? ' ' + t.plano.ciclo[c] : '');
  const quando = (p) => new Date(p.ate).toLocaleDateString(LOCAL[lingua], Object.assign({ timeZone: p.fuso, day: 'numeric', month: 'long' }, p.ciclo === 'anual' ? { year: 'numeric' } : {}));
  const lista_ = (l) => '<ul>' + l.map((x) => '<li>' + icone('certo') + '<span>' + h(x) + '</span></li>').join('') + '</ul>';
  // ★★★ quem volta da pagina de pagar pode chegar antes do aviso dela: pergunta de novo ate o
  //   plano aparecer, por uns vinte segundos
  async function lerPlano(caminho) {
    let r = await pedir(caminho + (pagou || voltou ? '?conferir=1' : ''));
    for (let i = 0; pagou && r.ok && !r.assina && i < 12; i++) { await new Promise((f) => { setTimeout(f, 1500); }); r = await pedir(caminho + '?conferir=1'); }
    if (pagou && r.ok) festa = r.assina ? 'feito' : 'demora';
    if (pagou || voltou) { pagou = voltou = false; if (casa) casa.velho = true; }
    if (r.ok) { dele = r; if (!ciclo) ciclo = r.ciclo || 'anual'; }
    return r;
  }
  const conferindo = () => `<h1 tabindex="-1">${h(t.abas.plano.join(''))}</h1><div class="vazio"><p class="girando" role="status">${h(t.plano.conferindo)}</p></div>`;
  function comemorar(p) {
    // quem acabou de se cadastrar ainda nao mandou nada: em vez de falar do que ja saiu, o que se faz agora
    const x = t.plano, tipo = daAba.ler('espera'), novo = !!p.feitos && Object.values(p.feitos).every((n) => !n), numero = casa && casa.whatsapp;
    return festa === 'demora' ? `<p class="aviso" role="status">${h(x.demora)}</p>` : `<div class="festa" role="status"><span>${icone('certo')}</span><div><h2>${h(x.feito)}</h2><p>${por(novo ? x.feito_novo : x.feito_sub, { plano: nomeDe(p.plano) })}${x.a_caminho[tipo] ? ' ' + h(x.a_caminho[tipo]) : ''}</p>${novo && numero ? `<a class="botao baixo" href="${zap(numero)}" target="_blank" rel="noopener">${icone('zap')}${h(t.inicio.abrir)}</a>` : ''}</div></div>`;
  }
  function cartoes(p) {
    // em destaque, o passo seguinte de quem olha: o Plus para quem nao assina, e o Pro para quem ja
    const x = t.plano, ano = ciclo === 'anual', forte = p.assina ? 'pro' : 'plus';
    return ['plus', 'pro'].map((k) => {
      const preco = (c) => p.precos.find((y) => y.plano === k && y.ciclo === c), c = preco(ciclo), mes = preco('mensal'), nome = nomeDe(k), este = p.assina && p.plano === k && p.ciclo === ciclo, seu = este && !p.muda;
      return `<article class="plano${k === forte ? ' forte' : ''}">${k === forte && !p.assina ? '<span class="fita">' + h(x.recomendado) + '</span>' : ''}<h3>${h(nome)}${ano ? '<em>' + h(x.economia[k]) + '</em>' : ''}</h3>
<p class="preco"><b>${redondo(ano ? c.centavos / 12 : c.centavos)}</b><span>${h(x.por_mes)}</span>${ano ? '<s>' + redondo(mes.centavos) + '</s>' : ''}</p><p class="como">${ano ? por(x.num_so, { valor: redondo(c.centavos) }) : h(x.todo_mes)}</p>
${lista_(k === 'plus' ? [x.documentos[ciclo]].concat(x.tem.plus) : x.tem.pro)}${seu ? '<p class="seu">' + icone('certo') + h(x.seu) + '</p>' : `<button type="button" class="botao largo" data-pegar="${k}">${este ? h(x.voltar) : por(x.pegar, { plano: nome })}</button>${c.no_fim ? '<p class="como">' + por(x.no_fim, { data: quando(p) }) + '</p>' : ''}`}</article>`;
    }).join('');
  }
  const escolha = (p, titulo) => (p.precos.length && !noApp ? `<div class="escolha">${titulo ? '<h2>' + h(titulo) + '</h2>' : ''}<div class="chave" role="group" aria-label="${h(t.plano.cobranca)}">${['anual', 'mensal'].map((c) => `<button type="button" data-ciclo="${c}" aria-pressed="${c === ciclo}">${h(t.plano[c])}</button>`).join('')}</div></div><div class="planos" id="planos">${cartoes(p)}</div><p class="planos-pe">${t.plano.pe.map((x) => '<span>' + icone('certo') + h(x) + '</span>').join('')}</p>` : '');
  function meuPlano(p) {
    const x = t.plano, data = p.ate && quando(p), gratis = p.plano === 'gratis', cortesia = p.estado === 'cortesia';
    const linha = gratis ? h(p.ligado ? x.gratis : x.aberto) : cortesia ? (data ? por(x.cortesia_ate, { data }) : h(x.cortesia))
      : por(x.preco[p.ciclo], { valor: redondo(p.preco_centavos) }) + ' ' + (p.estado === 'acaba' ? por(x.vale, { data }) : p.estado === 'atrasado' ? '' : p.muda ? por(x.muda, { data, plano: nomeDe(...p.muda.split('_')) }) : por(x.renova, { data }));
    const uso = gratis ? (p.ligado ? '<ul class="quatro">' + Object.keys(p.feitos).map((k) => `<li${p.feitos[k] ? ' class="foi"' : ''}><i class="folhinha" aria-hidden="true"></i><span><b>${h(t.tipo[k])}</b><small>${h(p.feitos[k] ? x.usado : x.livre)}</small></span></li>`).join('') + '</ul>' : '')
      : `<div class="medidor"><p><b>${p.usados}</b> <span>${p.teto === null ? h(x.sem_limite) : por(x.neste, p)}</span></p>${p.teto === null ? '' : `<progress max="${p.teto}" value="${Math.min(p.usados, p.teto)}"></progress>`}</div>`;
    const acoes = !p.assina || noApp ? '' : '<div class="acoes-plano">' + (p.estado === 'atrasado' ? `<button type="button" class="botao baixo" data-faz="trocar-cartao">${h(x.trocar_cartao)}</button>` : '') + `<button type="button" class="botao leve baixo" data-faz="cuidar">${h(x.cuidar)}</button>`
      + (p.estado === 'acaba' ? `<button type="button" class="botao baixo" data-faz="voltar-plano">${h(x.voltar)}</button>` : `<button type="button" class="elo" data-faz="cancelar-plano">${h(x.cancelar)}</button>`) + '</div>';
    return `<section class="meu-plano"><div><h2>${h(nomeDe(p.plano, cortesia ? null : p.ciclo))}</h2><p class="sub">${linha}</p></div>${uso}${acoes}</section>`;
  }
  async function plano() {
    if (pagou) casca(conferindo());
    const r = await lerPlano('plano');
    if (tela !== 'plano') return;
    aberto = () => plano();
    if (!r.ok) mostrarFalha(r.motivo); else desenharPlano();
  }
  function desenharPlano() {
    const p = dele;
    aberto = () => desenharPlano();
    casca(`<h1 tabindex="-1">${h(t.abas.plano.join(''))}</h1>${festa ? comemorar(p) : ''}${p.estado === 'atrasado' ? '<div class="recusado">' + caixa('recusado') + '</div>' : ''}${meuPlano(p)}${escolha(p, p.assina ? t.plano.mudar : t.plano.escolher)}`);
  }
  // ── o link do WhatsApp: so a escolha, sem entrar ───────────────────────────
  async function telaDoLink() {
    if (pagou) moldarLink(conferindo());
    const r = await lerPlano('assinar/' + encodeURIComponent(doLink));
    aberto = () => telaDoLink();
    if (!r.ok) { moldarLink(`<h1 tabindex="-1">${h(t.plano.escolher)}</h1><div class="vazio">${caixa(r.motivo)}${r.motivo === 'link' ? '' : `<button type="button" class="botao leve baixo" data-faz="tentar-link">${h(t.tentar)}</button>`}</div>`); return; }
    // quem ja assina mexe no plano por dentro, onde tem de entrar
    if (r.assina && !festa) { location.replace(location.pathname + '#plano'); return; }
    if (!daUrl && !memoria.ler('lingua') && r.idioma) falar(r.idioma);
    desenharLink();
  }
  function desenharLink() {
    const p = dele, x = t.plano;
    aberto = () => desenharLink();
    moldarLink(festa === 'feito' ? `<div class="recebido">${comemorar(p)}${p.whatsapp ? `<a class="botao" href="${zap(p.whatsapp)}">${icone('zap')}${h(x.abrir)}</a>` : ''}<a class="elo" href="${location.pathname}">${h(x.central)}</a></div>`
      : `<h1 tabindex="-1">${h(x.escolher)}</h1>${p.nome ? '<p class="sub">' + h(p.nome) + '</p>' : ''}${festa ? comemorar(p) : p.esperando ? '<p class="pronto"><i class="folhinha" aria-hidden="true"></i>' + h(x.pronto[p.esperando.tipo]) + '</p>' : ''}${p.precos.length ? escolha(p) : '<p class="aviso">' + h(x.aberto) + '</p>'}`);
  }
  function moldarLink(dentro) { app.innerHTML = `<div class="avulsa"><header class="porta-topo">${marca}${ajudaELinguas()}</header><main class="miolo" id="miolo">${dentro}</main></div>`; }
  async function pegar(k) {
    const r = await pedir(doLink ? 'assinar/' + encodeURIComponent(doLink) : 'plano/assinar', { plano: k, ciclo, idioma: lingua });
    if (!r.ok) { if (r.motivo === 'ja_assina') { voltou = true; await (doLink ? telaDoLink() : plano()); } return falhou(r); }
    daAba.por('espera', dele.esperando && dele.esperando.tipo);
    return location.assign(r.url);
  }
  async function abrirCobranca(cartao) { const r = await pedir('plano/cuidar', { idioma: lingua, cartao }); return r.ok ? location.assign(r.url) : falhou(r); }
  async function mexerNoPlano(rota, dito) {
    const r = await pedir('plano/' + rota, {});
    if (folha.open) folha.close();
    if (!r.ok) return falhou(r);
    dele = r; festa = ''; casa.velho = true; desenharPlano(); return recado(dito);
  }
  Object.assign(FAZ, {
    'tentar-link': () => telaDoLink(), cuidar: () => abrirCobranca(false), 'trocar-cartao': () => abrirCobranca(true),
    'cancelar-plano': () => {
      const x = t.plano, v = { plano: nomeDe(dele.plano, dele.ciclo), data: quando(dele) };
      folha.setAttribute('aria-labelledby', 'cancelar-nome');
      encher(`<div class="dentro"><button type="button" class="fechar" data-fechar aria-label="${h(t.papel.fechar)}">${icone('fechar')}</button><h2 id="cancelar-nome" tabindex="-1" autofocus>${por(x.cancelar_titulo, v)}</h2><p>${por(x.cancelar_texto, v)}</p><div class="acoes"><button type="button" class="botao" data-faz="sim-cancelar">${h(x.cancelar)}</button><button type="button" class="botao leve" data-fechar>${h(x.voltar)}</button></div></div>`);
      folha.showModal();
    },
    // ★★★★ ENCERRAR A CONTA: diz o que para agora, o que se perde e ate quando da para voltar atras, e
    //   so entao pergunta
    encerrar: () => {
      const x = t.negocio.fim, paga = casa.plano !== 'gratis' && casa.uso.estado !== 'cortesia';
      folha.setAttribute('aria-labelledby', 'encerrar-nome');
      encher(`<div class="dentro"><button type="button" class="fechar" data-fechar aria-label="${h(t.papel.fechar)}">${icone('fechar')}</button><h2 id="encerrar-nome" tabindex="-1" autofocus>${h(x.pergunta)}</h2><p>${h(x.texto)}</p>${paga ? `<p>${por(x.plano, { plano: nomeDe(casa.plano, casa.ciclo) })}</p>` : ''}<p>${h(x.antes)}</p><div class="acoes"><button type="button" class="botao" data-faz="sim-encerrar">${h(x.titulo)}</button><button type="button" class="botao leve" data-fechar>${h(x.ficar)}</button></div></div>`);
      folha.showModal();
    },
    'sim-encerrar': async () => {
      const numero = casa.whatsapp, r = await pedir('encerrar', {});
      if (!r.ok) { folha.close(); return falhou(r); }
      folha.close(); casa = null; pendente = {}; history.replaceState(null, '', location.pathname); return telaDoFim(numero, r.apaga_em);
    },
    'sim-cancelar': () => mexerNoPlano('cancelar', t.plano.cancelado), 'voltar-plano': () => mexerNoPlano('voltar', t.plano.voltou),
  });

  // ═══════════════════════════════════════════════════════════════════════════
  // O QUE A PESSOA FAZ
  // ═══════════════════════════════════════════════════════════════════════════
  const LEVA = { nome: 'c-nome', endereco: 'c-endereco', pagamento: 'c-zelle', email: 'c-aviso_email' };
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('button,a');
    if (!a) { if (ev.target === folha) folha.close(); return; }
    const d = a.dataset;
    if (d.lingua) { falar(d.lingua); memoria.por('lingua', d.lingua); if (exemplo) carregarExemplo().then(() => aberto(), () => falhou({ motivo: 'rede' })); else aberto(); return; }
    if (d.olho) { const x = el(d.olho), ve = x.type === 'password'; x.type = ve ? 'text' : 'password'; a.textContent = ve ? t.senha.esconder : t.senha.ver; x.focus(); return; }
    if (d.ver) { ev.preventDefault(); Object.assign(lista, { tipo: d.ver, busca: '', itens: [] }); irPara('documentos'); return; }
    if (d.aba) { ev.preventDefault(); if (tela !== d.aba) irPara(d.aba); else scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (d.pegar) { ocupar(a, () => pegar(d.pegar)); return; }
    if (d.tirarFoto) { pedir('fotos/' + d.tirarFoto + '/tirar', {}).then(async (r) => { if (!r.ok) return falhou(r); await abrirPapel(papelAberto.id); return recado(t.papel.tirada); }); return; }
    if ('confirmar' in d) { if (!confirmar()) ev.preventDefault(); return; }
    if (d.criaCiclo) { cria.ciclo = d.criaCiclo; for (const b of a.parentElement.children) b.setAttribute('aria-pressed', String(b === a)); el('opcoes').innerHTML = opcoes(); el('renova').innerHTML = aRenovar(); return; }
    if (d.ciclo) { ciclo = d.ciclo; for (const b of a.parentElement.children) b.setAttribute('aria-pressed', String(b === a)); el('planos').innerHTML = cartoes(dele); return; }
    if (d.leva) { ev.preventDefault(); irPara(d.leva === 'email' ? 'perfil' : 'negocio').then(() => { const x = el(LEVA[d.leva]); if (x) { x.scrollIntoView({ block: 'center' }); x.focus({ preventScroll: true }); } }); return; }
    if (d.ano) { anoDoRelatorio = Number(d.ano); aberto(); return; }
    if (d.relatorio) { ocupar(a, () => trazer(a, (exemplo ? 'exemplo/relatorio' : 'relatorio/' + anoDoRelatorio) + '.' + d.relatorio, 'Income-Report-' + anoDoRelatorio + '.' + d.relatorio)); return; }
    if (d.tipo !== undefined) { lista.tipo = d.tipo; for (const b of a.parentElement.children) b.setAttribute('aria-pressed', String(b === a)); procurar(); return; }
    if ('fechar' in d) folha.close();
    else if ('mais' in d) ocupar(a, () => procurar(true));
    else if ('baixar' in d) ocupar(a, () => baixar(a));
    else if ('copiar' in d) copiar(papelAberto.link, t.papel.copiado);
    else if ('mandar' in d) { const texto = d.mandar ? papelAberto.pagamento.lembrete : papelAberto.texto; if (noApp && window.Capacitor) nativo('Share', 'share', { text: texto }).catch((x) => { if (!desistiu(x)) copiar(texto, t.papel.texto_copiado); }); else if (navigator.share) navigator.share({ text: texto }).catch(() => {}); else copiar(texto, t.papel.texto_copiado); } else if ('logo' in d) el('arquivo').click();
    else if ('tirarLogo' in d) ocupar(a, async () => depoisDaLogo(await pedir('logo/tirar', {}), t.negocio.guardado));
    else if ('semCor' in d) { escrever('cor', ''); conferirMudancas(); trocarAmostra(); if (el('c-modelo')) trocarFolha(); } else if ('desfazer' in d) { for (const x of app.querySelectorAll('[data-campo]')) escrever(x.dataset.campo, meu.campos[x.dataset.campo]); erros = {}; marcarErros(); conferirMudancas(); trocarAmostra(); } else if (d.faz && a.type !== 'submit') ocupar(a, () => FAZ[d.faz](d.id && a));
  });
  document.addEventListener('submit', (ev) => {
    ev.preventDefault();
    const botao = ev.submitter || ev.target.querySelector('[type=submit]');
    if (botao && botao.disabled) return;
    if (['negocio', 'perfil'].includes(ev.target.id)) guardarNegocio(botao); else ocupar(botao, FAZ[ev.target.dataset.faz]);
  });
  const relogio = {};
  const daqui = (nome, ms, f) => { clearTimeout(relogio[nome]); relogio[nome] = setTimeout(f, ms); };
  document.addEventListener('input', (ev) => {
    const x = ev.target, k = x.dataset.campo;
    if (x.id === 'busca') { lista.busca = x.value.trim(); daqui('busca', 250, () => procurar()); }
    if (x.id === 'codigo') { const so = x.value.replace(/\D/g, '').slice(0, 6); if (x.value !== so) x.value = so; if (so.length === 6) x.form.requestSubmit(); }
    if (!k) return;
    if (x.type === 'color') x.dataset.escolhida = '1';
    if (erros[k]) { delete erros[k]; marcarErros(); }
    conferirMudancas();
    // a cor e o nome novos aparecem no papel antes de guardar
    if (k === 'cor' || k === 'nome') daqui('amostra', 350, () => { if (el('amostra')) { trocarAmostra(); if (el('c-modelo')) trocarFolha(); } });
  });
  document.addEventListener('change', (ev) => { if (ev.target.name === 'modelo') { el('c-modelo').value = ev.target.value; conferirMudancas(); trocarFolha(); } if (ev.target.name === 'plano') { cria.plano = ev.target.value; el('renova').innerHTML = aRenovar(); } if (ev.target.id === 'vd-arquivo' && ev.target.files[0]) escolheuVideo(ev.target.files[0]); if (ev.target.id === 'arquivo' && ev.target.files[0]) { mandarLogo(ev.target.files[0]); ev.target.value = ''; } });
  // o que estava na folha sai da pagina junto, inclusive a senha digitada
  folha.addEventListener('close', () => { document.body.appendChild(el('recado')); if (!folha.open) folha.replaceChildren(); if (location.hash.includes('/')) history.replaceState(null, '', endereco + (tela === 'documentos' ? '#documentos' : '')); });
  addEventListener('popstate', () => abrirTela());
  // sair do site com o formulario pela metade
  addEventListener('beforeunload', (ev) => { if (!exemplo && (subindo || Object.keys(pendente).length || (tela && temFormulario() && Object.keys(mudancas()).length))) ev.preventDefault(); });

  async function carregarExemplo() {
    const r = await (await fetch(API + '/central/exemplo?idioma=' + lingua)).json();
    exemplo = r; meu = null; lista.itens = []; chegar(r.inicio);
  }
  async function comecar() {
    if (querExemplo) { try { await carregarExemplo(); } catch (e) { return mostrarFalha('rede'); } return abrirTela(); }
    let usado = false;
    if (chave) {
      moldarLink(girando(t.criar.entrando));
      const e = await pedir('chave', { chave });
      if (!e.ok && e.motivo !== 'link_usado') return mostrarFalha(e.motivo);
      chave = null; if (e.ok) return seguir();
      usado = true;
    }
    // vencida a chave, o link continua levando ao mesmo plano
    if (doLink) { if (querCriar) ciclo = cria.ciclo; return telaDoLink(); }
    const r = await pedir('porta');
    if (!r.ok) return mostrarFalha(r.motivo);
    if (r.ir && !querCriar && !usado && !location.hash) return location.replace(r.ir);
    porta = r;
    if (r.inicio) chegar(r.inicio);
    if (querCriar) return casa ? seguir() : criarConta();
    if (usado && !casa) { if (location.hash) { destino = location.hash; history.replaceState(null, '', endereco); } tela = 'entrar'; return telaDeEntrar('link_usado'); }
    return abrirTela();
  }
  comecar();
})();
