// A AJUDA · a busca, a imagem grande, copiar o link, e a onda da entrada. Sem biblioteca.
(function () {
  'use strict';
  var d = document, corpo = d.body, el = function (i) { return d.getElementById(i); };
  var plano = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var h = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  // dentro do aplicativo nao aparece plano nem preco (regra das lojas): saem o assinar, o guia dos
  // planos e os links para ele, tambem na busca
  var noApp = /LiderContractsApp/.test(navigator.userAgent), PLANOS = /\/(conta-e-plano\/planos|account-and-plan\/plans|cuenta-y-plan\/planes)\//;
  if (noApp) {
    if (PLANOS.test(location.pathname)) { location.replace(location.pathname.replace(/[^/]+\/[^/]+\/$/, '')); return; }
    d.documentElement.classList.add('no-app');
    [].forEach.call(d.querySelectorAll('a[href]'), function (a) { if (!PLANOS.test(a.getAttribute('href'))) return; if (a.closest('p') && !a.closest('nav')) a.replaceWith(a.textContent); else (a.closest('li') || a).remove(); });
  }

  // ── a busca ──
  var campo = el('procura'), lista = el('achados'), indice = null, pedindo = null, marcado = -1, pulso = 0;
  function carregar() {
    return pedindo || (pedindo = fetch(corpo.getAttribute('data-busca')).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (l) {
      indice = l.filter(function (x) { return !noApp || !PLANOS.test(x.u); }).map(function (x) { return { x: x, t: plano(x.t), d: plano(x.d + ' ' + x.a), k: plano(x.k), h: plano(x.h), c: plano(x.c) }; });
    }).catch(function () { pedindo = null; }));
  }
  // "pagar", "pagou" e "pagamento" comecam igual: a palavra comprida perde o fim. Artigo e preposicao nao contam
  var VAZIAS = /^(a|o|as|os|de|do|da|e|em|no|na|um|uma|para|por|que|como|eu|meu|minha|the|to|my|i|is|how|do|of|an|in|on|el|la|los|las|mi|un|una|para|y|en|del)$/;
  function procurar(q) {
    var todas = plano(q).split(/[^a-z0-9]+/).filter(Boolean), p = todas.filter(function (x) { return !VAZIAS.test(x); });
    if (!p.length) p = todas;
    p = p.map(function (x) { return x.length > 6 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x; });
    // palavra que esta em quase todo guia (cliente, whatsapp) decide menos que a rara
    var pesos = p.map(function (w) { var re = new RegExp('(^|[^a-z0-9])' + w), n = indice.filter(function (g) { return re.test(g.t + ' ' + g.k + ' ' + g.h + ' ' + g.d); }).length; return Math.log(1 + indice.length / (1 + n)); });
    return indice.map(function (g) {
      var n = 0, certas = 0;
      p.forEach(function (w, i) { var re = new RegExp('(^|[^a-z0-9])' + w), v = (re.test(g.t) ? 12 : 0) + (re.test(g.k) ? 9 : 0) + (re.test(g.h) ? 5 : 0) + (re.test(g.d) ? 4 : 0) + (re.test(g.c) ? 1 : 0); if (v) certas++; n += v * pesos[i]; });
      return { g: g, n: certas === p.length ? n + 20 : certas * 2 >= p.length ? n : 0 };
    }).filter(function (r) { return r.n; }).sort(function (a, b) { return b.n - a.n; }).slice(0, 7).map(function (r) { return r.g.x; });
  }
  function marcar(i) {
    var a = lista.querySelectorAll('a'); if (!a.length) return;
    marcado = (i + a.length) % a.length;
    a.forEach(function (x, k) { x.setAttribute('aria-selected', k === marcado); if (k === marcado) { x.scrollIntoView({ block: 'nearest' }); campo.setAttribute('aria-activedescendant', x.id); } });
  }
  function abrir(sim) { lista.hidden = !sim; campo.setAttribute('aria-expanded', !!sim); if (!sim) { marcado = -1; campo.removeAttribute('aria-activedescendant'); } }
  function mostrar() {
    var q = campo.value.trim(); if (!q) return abrir(false);
    carregar().then(function () {
      if (!indice || campo.value.trim() !== q) return;
      var r = procurar(q); marcado = -1;
      lista.innerHTML = r.length ? r.map(function (x, i) { return '<a role="option" id="ach' + i + '" href="' + x.u + '"><b>' + h(x.t) + '</b><span>' + h(x.d) + '</span></a>'; }).join('') : '<p>' + h(corpo.getAttribute('data-nada')) + '</p>';
      abrir(true);
    });
  }
  if (campo) {
    campo.addEventListener('focus', function () { carregar(); if (campo.value) mostrar(); });
    campo.addEventListener('input', function () { pulso = 1; mostrar(); });
    campo.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); marcar(marcado + 1); } else if (e.key === 'ArrowUp') { e.preventDefault(); marcar(marcado < 0 ? -1 : marcado - 1); }
      else if (e.key === 'Escape') abrir(false);
      else if (e.key === 'Enter') { var a = lista.querySelectorAll('a')[Math.max(0, marcado)]; if (a && !lista.hidden) location.href = a.href; }
    });
    d.addEventListener('click', function (e) { if (!e.target.closest('.aj-busca')) abrir(false); });
    // a barra "/" leva para a busca, como nas centrais de ajuda
    d.addEventListener('keydown', function (e) { if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(d.activeElement.tagName)) { e.preventDefault(); campo.focus(); } });
  }

  // ── no computador o menu fica aberto, no celular fecha ──
  var menu = d.querySelector('.menu-cel');
  if (menu) { var largo = matchMedia('(min-width:821px)'), acerta = function () { menu.open = largo.matches; }; acerta(); largo.addEventListener('change', acerta); }

  // ── copiar o link ──
  var copiar = el('copiar');
  if (copiar) copiar.addEventListener('click', function () {
    var s = copiar.querySelector('span'), antes = s.textContent;
    navigator.clipboard.writeText(location.href.split(/[?#]/)[0]).then(function () { s.textContent = corpo.getAttribute('data-copiado'); setTimeout(function () { s.textContent = antes; }, 1800); }, function () {});
  });

  // ── a imagem grande ──
  var janela = null;
  d.querySelectorAll('.zoom').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!janela) {
        janela = d.createElement('dialog'); janela.className = 'aj-janela'; corpo.appendChild(janela);
        janela.addEventListener('click', function () { janela.close(); });
      }
      var i = b.querySelector('img');
      janela.innerHTML = '<img src="' + i.getAttribute('src') + '" alt="' + h(i.alt) + '"><button type="button" aria-label="' + h(corpo.getAttribute('data-fechar')) + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>';
      janela.showModal();
    });
  });

  // ── em que parte da pagina a pessoa esta ──
  var elos = d.querySelectorAll('.indice nav a');
  if (elos.length && window.IntersectionObserver) {
    var o = new IntersectionObserver(function (l) { l.forEach(function (x) { if (x.isIntersecting) elos.forEach(function (a) { a.classList.toggle('aqui', a.hash === '#' + x.target.id); }); }); }, { rootMargin: '-90px 0px -65% 0px' });
    d.querySelectorAll('.texto h2').forEach(function (x) { o.observe(x); });
  }

  // ── a onda da voz, em pontos: responde ao mouse e ao que se digita ──
  var tela = el('onda');
  if (tela) {
    var c = tela.getContext('2d'), L = 0, A = 0, parado = matchMedia('(prefers-reduced-motion:reduce)').matches, visto = true, rato = -1, quadro = 0;
    var medir = function () { var r = Math.min(devicePixelRatio || 1, 2); L = tela.clientWidth; A = tela.clientHeight; tela.width = L * r; tela.height = A * r; c.setTransform(r, 0, 0, r, 0, 0); };
    var pintar = function (ms) {
      var t = ms / 1000, passo = L < 700 ? 15 : 21, meio = A * .56, entra = parado ? 1 : Math.min(1, t / 1.6);
      c.clearRect(0, 0, L, A);
      for (var x = passo / 2; x < L; x += passo) {
        var borda = Math.sin(Math.PI * x / L), voz = Math.abs(Math.sin(x * .012 + t * .7) * Math.sin(x * .0047 - t * .43 + 1) + .32 * Math.sin(x * .031 + t * 1.3));
        var perto = rato < 0 ? 0 : Math.exp(-Math.pow((x - rato) / 110, 2)), alto = (18 + voz * A * .36) * (.35 + .65 * borda) * (1 + perto * .45 + pulso * .5) * entra;
        for (var y = 0; y < alto; y += 9) {
          var some = 1 - y / alto, centro = Math.min(1, Math.abs(x - L / 2) / Math.min(380, L * .42));
          c.fillStyle = y < alto * .45 ? 'rgba(255,58,62,' + (.13 + .5 * centro) * some + ')' : 'rgba(255,255,255,' + (.06 + .24 * centro) * some + ')';
          c.beginPath(); c.arc(x, meio - y, 1.5, 0, 7); c.arc(x, meio + y, 1.5, 0, 7); c.fill();
        }
      }
      pulso *= .94;
    };
    var girar = function (ms) { quadro = 0; pintar(ms); if (!parado && visto) quadro = requestAnimationFrame(girar); };
    medir(); quadro = requestAnimationFrame(girar);
    addEventListener('resize', function () { medir(); if (parado) pintar(0); });
    tela.parentNode.addEventListener('pointermove', function (e) { rato = e.clientX; }); tela.parentNode.addEventListener('pointerleave', function () { rato = -1; });
    if (window.IntersectionObserver) new IntersectionObserver(function (l) { visto = l[0].isIntersecting; if (visto && !quadro && !parado) quadro = requestAnimationFrame(girar); }).observe(tela);
  }
})();
