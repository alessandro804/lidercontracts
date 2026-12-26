// A medicao de visitas (Google Analytics) do site, no mesmo desenho do respondiva.com.
//
// ESTE ARQUIVO E ESCRITO A MAO, e nao sai do gerador do site. Cada pagina o chama por
// /assets/medir.js: se o site for gerado de novo, a chamada tem de entrar no molde.
//
// NADA VAI PARA O GOOGLE ANTES DO SIM. Sem resposta, ou com "Recusar", o arquivo dele nem
//   e baixado.
// SO O CAMINHO DA PAGINA SAI DAQUI: do que vem depois do `?` passam apenas as marcas de
//   campanha. Nunca mandar nome, telefone, e-mail ou conteudo de documento num evento.
// Este arquivo nao entra em /app (a Central, os Termos e a Privacidade).
// O que ele guarda e manda esta escrito na Politica de Privacidade: mudou aqui, muda la
//   (front/legal/textos.js, no repositorio lidercontracts-backend).
'use strict';
(function () {
  const ID = 'G-G1P0DDHN5T';   // o fluxo de lidercontracts.com no Google Analytics, que e publico
  const CHAVE = 'lidercontracts_medicao', CAMPANHA = /^(utm_\w+|gclid|gbraid|wbraid)$/;
  if (location.hostname !== 'lidercontracts.com') return;

  const TEXTOS = {
    pt: { nome: 'Medição de visitas', pergunta: 'Podemos contar a sua visita com o Google Analytics? Isso mostra quais páginas ajudam mais.', privacidade: 'Ver a Política de Privacidade', link: '/app/privacidade/', sim: 'Aceitar', nao: 'Recusar' },
    es: { nome: 'Medición de visitas', pergunta: '¿Podemos contar tu visita con Google Analytics? Así vemos qué páginas ayudan más.', privacidade: 'Ver la Política de Privacidad', link: '/app/privacidad/', sim: 'Aceptar', nao: 'Rechazar' },
    en: { nome: 'Visit measurement', pergunta: 'May we count your visit with Google Analytics? It shows us which pages help the most.', privacidade: 'Read the Privacy Policy', link: '/app/privacy/', sim: 'Accept', nao: 'Decline' },
  };
  const T = TEXTOS[(document.documentElement.lang || 'pt').slice(0, 2)] || TEXTOS.pt;

  let resposta = null;   // vale nesta pagina mesmo no navegador que nao deixa guardar
  try { resposta = localStorage.getItem(CHAVE); } catch (e) { /* sem memoria: pergunta em cada pagina */ }
  const guardar = (v) => { resposta = v; try { localStorage.setItem(CHAVE, v); } catch (e) { /* idem */ } };

  const limpo = (endereco) => {
    const u = new URL(endereco), fica = [...u.searchParams].filter(([k]) => CAMPANHA.test(k));
    return u.origin + u.pathname + (fica.length ? '?' + new URLSearchParams(fica) : '');
  };

  let ligado = false;
  function gtag() { window.dataLayer.push(arguments); }
  function ligar() {
    window['ga-disable-' + ID] = false;
    if (ligado) return;
    ligado = true;
    window.dataLayer = window.dataLayer || [];
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    let veio = '';
    try { veio = document.referrer && limpo(document.referrer); } catch (e) { /* sem origem */ }
    // POR `set`, E ANTES DO `config`: so no `config`, o Google ignora o endereco limpo e manda o de verdade
    gtag('set', { page_location: limpo(location.href), page_referrer: veio });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false, cookie_expires: 34128000 });
    const x = document.createElement('script');
    x.async = true; x.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(x);
  }
  function desligar() {
    window['ga-disable-' + ID] = true;
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter((n) => /^_ga/.test(n))
      .forEach((n) => ['', ';domain=' + location.hostname].forEach((d) => { document.cookie = n + '=;path=/;max-age=0' + d; }));
  }
  const evento = (nome) => { if (ligado && resposta === 'sim') gtag('event', nome, { transport_type: 'beacon' }); };

  // a pergunta: dois botoes iguais, porque recusar tem de ser tao facil quanto aceitar
  const ESTILO = `
.medir{position:fixed;z-index:80;right:16px;bottom:16px;width:400px;padding:20px;background:var(--papel-3);border:1px solid var(--linha);border-radius:var(--raio);box-shadow:var(--sombra-3);font-size:14px;line-height:1.5;color:var(--ink-2)}
.medir a{color:var(--ink);text-decoration:underline;text-underline-offset:3px}
.medir div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.medir .btn{min-height:44px}
.medir :focus-visible,.medir-mudar:focus-visible{outline:2.5px solid var(--ink);outline-offset:3px}
/* no celular, a folha encosta embaixo e cobre inteira a barra de botao do site */
@media(max-width:760px){.medir{left:0;right:0;bottom:0;width:auto;padding-bottom:calc(20px + env(safe-area-inset-bottom));border-width:1px 0 0;border-radius:var(--raio) var(--raio) 0 0}}
@media print{.medir{display:none}}`;
  let caixa = null;
  function perguntar() {
    if (caixa) caixa.remove();
    const p = document.createElement('p'), a = document.createElement('a'), linha = document.createElement('div');
    a.href = T.link; a.textContent = T.privacidade;
    p.append(T.pergunta + ' ', a);
    const botao = (texto, valor, acao) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn btn-linha btn-p'; b.textContent = texto;
      b.addEventListener('click', () => { guardar(valor); acao(); caixa.remove(); caixa = null; });
      return b;
    };
    linha.append(botao(T.nao, 'nao', desligar), botao(T.sim, 'sim', ligar));
    caixa = document.createElement('section');
    caixa.className = 'medir'; caixa.setAttribute('aria-label', T.nome);
    caixa.append(p, linha);
    // logo depois do topo: quem usa teclado ou leitor de tela chega nela cedo
    document.getElementById('topo').after(caixa);
  }

  const estilo = document.createElement('style');
  estilo.textContent = ESTILO;
  document.head.append(estilo);

  // o jeito de mudar de ideia, no rodape, ao lado da Privacidade
  const mudar = document.createElement('button');
  mudar.type = 'button'; mudar.className = 'medir-mudar'; mudar.textContent = T.nome;
  mudar.addEventListener('click', () => { perguntar(); caixa.querySelector('button').focus(); });
  document.querySelector('.rodape-links').append(' ', mudar);

  if (resposta === 'sim') ligar();
  else if (resposta !== 'nao') perguntar();

  document.addEventListener('click', (e) => {
    const l = e.target.closest('a');
    if (!l) return;
    if (l.pathname === '/app/' && l.search.startsWith('?criar')) evento('clicou_criar_conta');
    else if (l.hostname === 'wa.me') evento('clicou_whatsapp');
  });
})();
