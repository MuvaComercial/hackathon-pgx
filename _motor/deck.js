/* Motor de apresentação MUVA, offline (abre por file://, sem servidor e sem internet).
   Lê window.DECK de conteudo.js e monta as lâminas. Não editar por deck. */
(function () {
  'use strict';
  var W = 1920, H = 1080;
  var D = window.DECK;
  var palco = document.getElementById('palco');
  var caixa = document.getElementById('slides');
  var els = [], atual = -1, buffer = '', bufT = null, janelaP = null, somLigado = false;
  var t0 = null, tPausa = 0, tRodando = false;

  function erro(msg) {
    var e = document.createElement('div'); e.id = 'erro';
    e.innerHTML = '<b>Erro no conteudo.js</b>\n\n' + esc(String(msg)) + '\n\nConfira vírgulas, aspas e colchetes perto do ponto indicado.';
    document.body.appendChild(e);
  }
  window.addEventListener('error', function (ev) { if (!els.length) erro(ev.message + (ev.lineno ? '  (linha ' + ev.lineno + ')' : '')); });
  if (!D || !D.slides || !D.slides.length) { erro('window.DECK não encontrado ou sem lâminas (slides: [...]).'); return; }

  /* ---------- texto ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  // marcação simples: **negrito**  ==vermelho==  quebra de linha com \n
  function tx(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/\n/g, '<br>');
  }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var rvN = 0;
  function rv(e) { rvN++; e.classList.add('rv', 'd' + Math.min(rvN, 8)); return e; }
  function linhas(t) { return Array.isArray(t) ? t : String(t || '').split('|'); }

  /* ---------- mídia ---------- */
  var VID = /\.(mp4|webm|mov|m4v|ogv)$/i;
  function midia(src, o) {
    o = o || {};
    var f = el('figure', 'mid' + (o.ajuste === 'conter' ? ' conter' : ''));
    f.style.margin = '0';
    if (!src) {
      f.appendChild(el('div', 'vazio', 'mídia a definir' + (o.legenda ? '<br>' + esc(o.legenda) : '')));
      return f;
    }
    if (VID.test(src)) {
      var v = document.createElement('video');
      v.setAttribute('playsinline', ''); v.muted = true; v.loop = o.loop !== false; v.preload = 'metadata';
      v.src = src; if (o.poster) v.poster = o.poster;
      v.dataset.som = o.som ? '1' : '';
      v.addEventListener('error', function () { f.appendChild(el('div', 'vazio', 'não abriu: ' + esc(src) + '<br>converta para MP4 H.264')); });
      f.appendChild(v);
      if (o.som) f.appendChild(el('div', 'som', 'M = SOM'));
    } else {
      var i = document.createElement('img'); i.src = src; i.alt = o.legenda || ''; i.decoding = 'async';
      i.addEventListener('error', function () { f.appendChild(el('div', 'vazio', 'arquivo não encontrado<br>' + esc(src))); });
      f.appendChild(i);
    }
    if (o.legenda) f.appendChild(el('figcaption', '', tx(o.legenda)));
    return f;
  }
  function m(x) { return typeof x === 'string' ? { src: x } : (x || {}); }

  /* ---------- topo ---------- */
  function topo(s) {
    var t = el('div', 'topo');
    t.innerHTML = '<img class="br" src="assets/brand/muva_logo_full_white.svg" alt=""><img class="pr" src="assets/brand/muva_symbol_red.svg" alt="">' +
      '<span>' + esc(s.secao || '') + '</span><span class="ev">' + esc(D.evento || '') + '</span>';
    return t;
  }

  /* ---------- tipos de lâmina ---------- */
  var T = {};
  T.capa = function (s, e) {
    if (s.midia) { var fu = el('div', 'fundo'); fu.appendChild(midia(s.midia, { som: false })); e.appendChild(fu); }
    e.appendChild(el('div', 'diag'));
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    var h = el('h1');
    linhas(s.titulo).forEach(function (l) { h.appendChild(el('span', 'ln', '<span>' + tx(l) + '</span>')); });
    e.appendChild(h);
    if (s.subtitulo) e.appendChild(rv(el('p', 'lead', tx(s.subtitulo))));
    if (s.chips) { var c = rv(el('div', 'chips')); s.chips.forEach(function (x, i) { c.appendChild(el('span', 'chip' + (i === 0 ? ' r' : ''), esc(x))); }); e.appendChild(c); }
  };
  T.secao = function (s, e) {
    e.appendChild(rv(el('div', 'num', esc(s.numero || ''))));
    e.appendChild(rv(el('h2', '', linhas(s.titulo).map(tx).join('<br>'))));
    if (s.texto) e.appendChild(rv(el('p', 'lead', tx(s.texto))));
  };
  function lista(it) { var u = el('ul', 'itens'); (it || []).forEach(function (x) { u.appendChild(rv(el('li', '', tx(x)))); }); return u; }
  T.texto = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    e.appendChild(rv(el('h2', '', linhas(s.titulo).map(tx).join('<br>'))));
    if (s.texto && s.itens) {
      var c = el('div', 'cols'); c.style.marginTop = '50px';
      c.appendChild(rv(el('p', 'lead', tx(s.texto)))); c.appendChild(lista(s.itens)); e.appendChild(c);
    } else {
      if (s.texto) e.appendChild(rv(el('p', 'lead', tx(s.texto))));
      if (s.itens) e.appendChild(lista(s.itens));
    }
  };
  T.midia = function (s, e) {
    e.appendChild(midia(s.midia, { ajuste: s.ajuste, som: s.som, poster: s.poster, legenda: null }));
    if (s.titulo || s.legenda) {
      e.classList.add('comrotulo');
      var r = el('div', 'rotulo');
      if (s.titulo) r.appendChild(rv(el('h3', '', tx(s.titulo))));
      if (s.legenda) r.appendChild(rv(el('div', 'leg', tx(s.legenda))));
      e.appendChild(r);
    }
  };
  T.midia_texto = function (s, e) {
    if (s.lado === 'dir') e.classList.add('dir');
    if (s.midias && s.midias.length) {
      var du = el('div', 'duo');
      s.midias.slice(0, 2).forEach(function (x) { x = m(x); du.appendChild(midia(x.src, { ajuste: x.ajuste || s.ajuste, som: x.som, legenda: x.legenda })); });
      e.appendChild(rv(du));
    } else e.appendChild(rv(midia(s.midia, { ajuste: s.ajuste, som: s.som, poster: s.poster, legenda: s.legenda })));
    var t = el('div', 'tx');
    if (s.kicker) t.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    t.appendChild(rv(el('h3', '', linhas(s.titulo).map(tx).join('<br>'))));
    if (s.texto) t.appendChild(rv(el('p', 'lead', tx(s.texto))));
    if (s.itens) t.appendChild(lista(s.itens));
    e.appendChild(t);
  };
  T.galeria = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    if (s.titulo) e.appendChild(rv(el('h3', '', tx(s.titulo))));
    var ms = (s.midias || []).slice(0, 9), g = el('div', 'gal n' + Math.max(ms.length, 1));
    ms.forEach(function (x) { x = m(x); g.appendChild(rv(midia(x.src, { ajuste: x.ajuste || s.ajuste, legenda: x.legenda }))); });
    e.appendChild(g);
  };
  T.comparar = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    if (s.titulo) e.appendChild(rv(el('h3', '', tx(s.titulo))));
    var a = m(s.antes), b = m(s.depois);
    function com(x, rot, cls) { var f = midia(x.src, { ajuste: x.ajuste || s.ajuste }); if (cls) f.classList.add(cls); f.appendChild(el('div', 'tag', esc(rot))); return f; }
    if (s.modo === 'cortina') {
      var c = rv(el('div', 'cortina'));
      c.appendChild(com(a, a.rotulo || 'antes', 'a')); c.appendChild(com(b, b.rotulo || 'depois', 'b')); c.appendChild(el('div', 'linha'));
      function mov(ev) { var r = c.getBoundingClientRect(); var x = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); c.style.setProperty('--x', (x * 100).toFixed(2) + '%'); }
      c.addEventListener('pointermove', mov); c.addEventListener('click', function (ev) { ev.stopPropagation(); });
      e.appendChild(c);
    } else {
      var p = el('div', 'par'); p.appendChild(rv(com(a, a.rotulo || 'antes'))); p.appendChild(rv(com(b, b.rotulo || 'depois'))); e.appendChild(p);
    }
  };
  T.numeros = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    if (s.titulo) e.appendChild(rv(el('h2', '', linhas(s.titulo).map(tx).join('<br>'))));
    var ns = s.numeros || [], g = el('div', 'nums'); g.style.gridTemplateColumns = 'repeat(' + Math.max(ns.length, 1) + ', 1fr)';
    ns.forEach(function (n) {
      var d = rv(el('div'));
      d.innerHTML = '<div class="v">' + esc(n.v).replace(/([%x+×]|US\$|R\$)/g, '<i>$1</i>') + '</div><div class="l">' + tx(n.l) + '</div>';
      g.appendChild(d);
    });
    e.appendChild(g);
    if (s.fonte) e.appendChild(rv(el('div', 'fonte', 'fonte: ' + tx(s.fonte))));
  };
  T.citacao = function (s, e) {
    var q = rv(el('blockquote', '', '“' + tx(s.citacao || s.texto) + '”'));
    if (s.autor) q.appendChild(el('cite', '', esc(s.autor)));
    e.appendChild(q);
  };
  T.processo = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    if (s.titulo) e.appendChild(rv(el('h2', '', linhas(s.titulo).map(tx).join('<br>'))));
    var et = s.etapas || [], g = el('div', 'etapas'); g.style.gridTemplateColumns = 'repeat(' + Math.max(et.length, 1) + ', 1fr)';
    et.forEach(function (x, i) {
      var d = rv(el('div'));
      d.innerHTML = '<span class="n">' + String(i + 1).padStart(2, '0') + '</span><h3>' + tx(x.titulo) + '</h3><p>' + tx(x.texto || '') + '</p>';
      g.appendChild(d);
    });
    e.appendChild(g);
  };
  T.codigo = function (s, e) {
    if (s.kicker) e.appendChild(rv(el('div', 'kicker', tx(s.kicker))));
    if (s.titulo) e.appendChild(rv(el('h3', '', tx(s.titulo))));
    var t = rv(el('div', 'term'));
    t.innerHTML = '<div class="bar"><i></i><i></i><i></i><span>' + esc(s.arquivo || 'terminal') + '</span></div>';
    var pre = el('pre');
    pre.innerHTML = String(s.codigo || '').split('\n').map(function (l) {
      var x = esc(l);
      if (/^\s*(#|\/\/)/.test(l)) return '<span class="c">' + x + '</span>';
      return x.replace(/^(\s*)(\$|&gt;)/, '$1<span class="k">$2</span>');
    }).join('\n');
    t.appendChild(pre); e.appendChild(t);
    if (s.legenda) e.appendChild(rv(el('div', 'leg rodape', tx(s.legenda))));
  };
  T.fim = function (s, e) {
    e.appendChild(rv(el('img', 'logo'))).src = 'assets/brand/muva_logo_full_white.svg';
    e.appendChild(rv(el('h2', '', linhas(s.titulo || 'Obrigado').map(tx).join('<br>'))));
    if (s.linhas) { var l = el('div', 'linhas'); s.linhas.forEach(function (x) { l.appendChild(rv(el('div', '', tx(x)))); }); e.appendChild(l); }
  };

  /* ---------- tipos no padrão da palestra VOA (fundo claro, destaque ciano): quem · premios ---------- */
  function aoEntrar(e, fn) {
    if (!window.MutationObserver) return;
    var on = false;
    new MutationObserver(function () { var a = e.classList.contains('atual'); if (a && !on) fn(); on = a; })
      .observe(e, { attributes: true, attributeFilter: ['class'] });
  }
  function contar(sp, ate, dur) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { sp.textContent = String(ate); return; }
    var t0 = null, vez = (sp._vez = (sp._vez || 0) + 1);
    sp.textContent = '0';
    function f(t) {
      if (sp._vez !== vez) return;
      if (t0 == null) t0 = t;
      var k = Math.min(1, (t - t0) / dur); k = 1 - Math.pow(1 - k, 3);
      sp.textContent = String(Math.round(ate * k));
      if (k < 1) requestAnimationFrame(f);
    }
    setTimeout(function () { if (sp._vez === vez) requestAnimationFrame(f); }, 450);
    setTimeout(function () { if (sp._vez === vez) { sp._vez++; sp.textContent = String(ate); } }, dur + 1200);
  }
  function retrato(src, cls) {
    var r = el('div', 'v-retrato ' + cls);
    if (src) { var i = document.createElement('img'); i.src = src; i.alt = ''; r.appendChild(i); }
    r.appendChild(el('i'));
    return r;
  }
  function tituloVoa(t) {
    var ls = linhas(t), h = el('div', 'v-titulo');
    ls.forEach(function (l, i) { h.appendChild(el('div', i === 0 ? 'l1' : 'l2', tx(l))); });
    return h;
  }
  T.quem = function (s, e) {
    e.classList.add('semtopo', 'voa');
    e.appendChild(rv(retrato(s.foto, 'g')));
    e.appendChild(rv(tituloVoa(s.titulo)));
    if (s.texto) e.appendChild(rv(el('p', 'v-bio', tx(s.texto))));
    var alvos = [];
    (s.numeros || []).slice(0, 3).forEach(function (n, i) {
      var c = rv(el('div', 'v-num' + (i === 0 ? ' ink' : '')));
      c.style.left = (96 + i * 584) + 'px';
      var m = /^(\D*)(\d+)(.*)$/.exec(String(n.v == null ? '' : n.v));
      c.appendChild(el('div', 'r', tx(n.rotulo || '')));
      var v = el('div', 'v');
      if (m) { v.appendChild(document.createTextNode(m[1])); var sp = el('span', '', m[2]); v.appendChild(sp); v.appendChild(document.createTextNode(m[3])); alvos.push([sp, parseInt(m[2], 10)]); }
      else v.textContent = String(n.v || '');
      c.appendChild(v);
      c.appendChild(el('div', 'l', tx(n.l || '')));
      if (i === 0) { var a = el('img', 'seta'); a.src = 'assets/voa/voa_arrow_ne_cyan.svg'; a.alt = ''; c.appendChild(a); }
      e.appendChild(c);
    });
    aoEntrar(e, function () { alvos.forEach(function (a, i) { setTimeout(function () { contar(a[0], a[1], 1400); }, i * 150); }); });
  };
  T.premios = function (s, e) {
    e.classList.add('semtopo', 'voa');
    e.appendChild(rv(tituloVoa(s.titulo)));
    if (s.foto) e.appendChild(rv(retrato(s.foto, 'p')));
    var fx = rv(el('div', 'v-faixa'));
    if (s.faixa) { var fi = document.createElement('img'); fi.src = s.faixa; fi.alt = ''; fx.appendChild(fi); }
    e.appendChild(fx);
    (s.premios || []).slice(0, 7).forEach(function (p, i) {
      var c = rv(el('div', 'v-card' + (i === 0 ? ' ink' : '')));
      c.style.left = (96 + i * 248.857) + 'px';
      c.appendChild(el('div', 'r', tx(p.rotulo || '')));
      c.appendChild(el('div', 'n', tx(p.nome || '')));
      e.appendChild(c);
    });
    var cx = rv(el('div', 'v-marcas'));
    if (s.rotulo_marcas) cx.appendChild(el('div', 'r', tx(s.rotulo_marcas)));
    var ms = s.marcas || [], meio = Math.ceil(ms.length / 2);
    [ms.slice(0, meio), ms.slice(meio)].forEach(function (lista, n) {
      var fa = el('div', 'fila f' + n), tr = el('div', 'trilho');
      lista.concat(lista).forEach(function (src) { var i = document.createElement('img'); i.src = src; i.alt = ''; tr.appendChild(i); });
      fa.appendChild(tr); cx.appendChild(fa);
    });
    e.appendChild(cx);
  };

  /* ---------- montar ---------- */
  document.title = D.titulo || 'Apresentação';
  if (D.cor) document.documentElement.style.setProperty('--acc', D.cor);
  D.slides.forEach(function (s, i) {
    rvN = 0;
    var tipo = T[s.tipo] ? s.tipo : 'texto';
    var e = el('section', 'slide s-' + tipo);
    if (s.fundo === 'claro') e.classList.add('claro');
    if (s.fundo === 'tinta') e.classList.add('tinta');
    if (s.cor) e.style.setProperty('--acc', s.cor);
    if (s.semtopo || tipo === 'capa' || tipo === 'midia' || tipo === 'fim') e.classList.add('semtopo');
    e.appendChild(topo(s));
    try { T[tipo](s, e); } catch (x) { e.appendChild(el('div', 'vazio', 'erro na lâmina ' + (i + 1) + ': ' + esc(x.message))); }
    e.dataset.n = i;
    caixa.appendChild(e); els.push(e);
  });

  /* ---------- escala ---------- */
  function escala() {
    var k = Math.min(innerWidth / W, innerHeight / H);
    palco.style.transformOrigin = '50% 50%';
    palco.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }
  addEventListener('resize', escala); escala();

  /* ---------- navegação ---------- */
  function vids(e) { return Array.prototype.slice.call(e.querySelectorAll('video')); }
  function go(n) {
    n = Math.max(0, Math.min(els.length - 1, n | 0));
    if (n === atual) return;
    if (atual >= 0) { els[atual].classList.remove('atual'); vids(els[atual]).forEach(function (v) { v.pause(); }); }
    atual = n;
    var e = els[n]; e.classList.add('atual');
    vids(e).forEach(function (v) {
      try { v.currentTime = 0; } catch (x) {}
      v.muted = !(somLigado && v.dataset.som);
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    // pré-carrega a próxima
    if (els[n + 1]) vids(els[n + 1]).forEach(function (v) { v.preload = 'auto'; });
    try { history.replaceState(null, '', '#' + (n + 1)); } catch (x) {}
    document.querySelector('#barra i').style.width = ((n + 1) / els.length * 100) + '%';
    document.getElementById('contador').textContent = (n + 1) + ' / ' + els.length;
    notas(); enviar();
  }
  function notas() {
    var b = document.getElementById('notas'), s = D.slides[atual];
    b.innerHTML = '<b class="t">Notas · ' + (atual + 1) + '</b>' + (s.notas ? tx(s.notas) : '<i>sem notas</i>');
  }
  function alterna(id) { var b = document.getElementById(id); b.hidden = !b.hidden; return !b.hidden; }

  addEventListener('keydown', function (ev) {
    var k = ev.key;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    if (!document.getElementById('grade').hidden && k !== 'g' && k !== 'G' && k !== 'Escape') return;
    if (/^[0-9]$/.test(k)) { buffer += k; clearTimeout(bufT); bufT = setTimeout(function () { buffer = ''; }, 1500); return; }
    if (k === 'Enter' && buffer) { go(parseInt(buffer, 10) - 1); buffer = ''; return; }
    switch (k) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'ArrowDown': ev.preventDefault(); go(atual + 1); break;
      case 'ArrowLeft': case 'PageUp': case 'ArrowUp': case 'Backspace': ev.preventDefault(); go(atual - 1); break;
      case 'Home': go(0); break;
      case 'End': go(els.length - 1); break;
      case 'f': case 'F': if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {}); else document.exitFullscreen(); break;
      case 'n': case 'N': alterna('notas'); break;
      case 'b': case 'B': case '.': alterna('preto'); break;
      case 't': case 'T': relogio(); break;
      case 'g': case 'G': grade(); break;
      case 'p': case 'P': apresentador(); break;
      case 'm': case 'M': somLigado = !somLigado; vids(els[atual]).forEach(function (v) { if (v.dataset.som) v.muted = !somLigado; }); break;
      case '?': case 'h': case 'H': alterna('ajuda'); break;
      case 'Escape': ['grade', 'ajuda', 'preto'].forEach(function (i) { document.getElementById(i).hidden = true; }); break;
    }
  });
  palco.addEventListener('click', function (ev) {
    if (ev.target.closest('.cortina, video[controls]')) return;
    go(atual + (ev.clientX < innerWidth * 0.3 ? -1 : 1));
  });
  var tx0 = null;
  addEventListener('touchstart', function (ev) { tx0 = ev.touches[0].clientX; }, { passive: true });
  addEventListener('touchend', function (ev) { if (tx0 == null) return; var d = ev.changedTouches[0].clientX - tx0; if (Math.abs(d) > 50) go(atual + (d < 0 ? 1 : -1)); tx0 = null; });
  var cT = null;
  addEventListener('mousemove', function () { document.body.classList.remove('semcursor'); clearTimeout(cT); cT = setTimeout(function () { document.body.classList.add('semcursor'); }, 2000); });

  /* ---------- cronômetro ---------- */
  function fmt(ms) { var s = Math.floor(ms / 1000); return String(Math.floor(s / 3600)).padStart(1, '0') + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function decorrido() { return tRodando ? tPausa + (Date.now() - t0) : tPausa; }
  function relogio() {
    var r = document.getElementById('relogio');
    if (r.hidden) { r.hidden = false; if (!tRodando && tPausa === 0) { t0 = Date.now(); tRodando = true; } }
    else if (tRodando) { tPausa = decorrido(); tRodando = false; r.style.opacity = .5; }
    else { r.hidden = true; r.style.opacity = 1; tPausa = 0; }
  }
  setInterval(function () { document.getElementById('relogio').textContent = fmt(decorrido()); enviarT(); }, 500);

  /* ---------- grade ---------- */
  var gradeFeita = false;
  function grade() {
    var g = document.getElementById('grade'), gw = g.querySelector('.gw');
    if (!gradeFeita) {
      els.forEach(function (e, i) {
        var mi = el('div', 'mini'), inn = el('div', 'in'), c = e.cloneNode(true);
        c.classList.add('atual');
        Array.prototype.forEach.call(c.querySelectorAll('video'), function (v) { var p = el('div', 'vazio', '▶ vídeo'); v.parentNode.replaceChild(p, v); });
        inn.appendChild(c); mi.appendChild(inn); mi.appendChild(el('b', '', String(i + 1)));
        mi.addEventListener('click', function () { g.hidden = true; go(i); });
        gw.appendChild(mi);
      });
      gradeFeita = true;
    }
    g.hidden = !g.hidden;
    if (!g.hidden) {
      Array.prototype.forEach.call(gw.children, function (mi, i) {
        mi.classList.toggle('atual', i === atual);
        mi.querySelector('.in').style.transform = 'scale(' + (mi.clientWidth / W) + ')';
      });
      var a = gw.children[atual]; if (a) a.scrollIntoView({ block: 'center' });
    }
  }

  /* ---------- janela do apresentador (postMessage: funciona em file://) ---------- */
  function apresentador() {
    if (janelaP && !janelaP.closed) { janelaP.focus(); return; }
    janelaP = window.open('_motor/apresentador.html', 'apresentador', 'width=1280,height=760');
    setTimeout(enviar, 600); setTimeout(enviar, 1500);
  }
  function limpo(e) { if (!e) return ''; var c = e.cloneNode(true); c.classList.add('atual'); Array.prototype.forEach.call(c.querySelectorAll('video'), function (v) { v.removeAttribute('autoplay'); v.muted = true; }); return c.outerHTML; }
  function enviar() {
    if (!janelaP || janelaP.closed) return;
    var s = D.slides[atual], p = D.slides[atual + 1];
    janelaP.postMessage({ deck: 1, n: atual, total: els.length, notas: s.notas ? tx(s.notas) : '', titulo: D.titulo || '',
      agora: limpo(els[atual]), prox: limpo(els[atual + 1]), proxNome: p ? (p.titulo ? linhas(p.titulo).join(' ') : p.tipo) : 'fim' }, '*');
  }
  function enviarT() { if (janelaP && !janelaP.closed) janelaP.postMessage({ deck: 1, relogio: fmt(decorrido()) }, '*'); }
  addEventListener('message', function (ev) {
    var d = ev.data || {};
    if (d.cmd === 'prox') go(atual + 1);
    else if (d.cmd === 'ant') go(atual - 1);
    else if (d.cmd === 'ir') go(d.n);
    else if (d.cmd === 'relogio') relogio();
    else if (d.cmd === 'pronto') enviar();
  });

  /* ---------- início ---------- */
  var h = parseInt((location.hash || '').slice(1), 10);
  go(isNaN(h) ? 0 : h - 1);
  window.__deck = { go: go, total: els.length, atual: function () { return atual; } };
})();
