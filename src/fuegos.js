/*
 * Fuegos artificiales de la portada.
 *
 * Livianos a propósito: un solo canvas detrás del texto, pocas chispas, 30
 * cuadros por segundo como mucho. Arranca con una tanda y después queda un
 * fuego cada tanto. Se frenan solos cuando la portada no está a la vista o la
 * pestaña está escondida. Con "reducir movimiento" se dibuja una imagen fija.
 */
(function () {
  'use strict';
  var COLORES = ['#F2C14E', '#FFE9A8', '#FF8A6B', '#8FE0B0', '#FFFFFF'];
  var CUADRO = 1000 / 30;
  var MAX_CHISPAS = 300;
  var TANDA = 7000; // ms de fiesta seguida al entrar

  function azar(a, b) { return a + Math.random() * (b - a); }

  function iniciar(lienzo) {
    if (!lienzo || !lienzo.getContext || lienzo._fuegos) return;
    var ctx = lienzo.getContext('2d');
    if (!ctx) return;
    lienzo._fuegos = true;

    var quieto = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
    var ancho = 0, alto = 0;
    var cohetes = [], chispas = [];
    var pedido = 0, ultimo = 0, proximo = 0, transcurrido = 0;
    var aLaVista = true;

    function medir() {
      var r = lienzo.getBoundingClientRect();
      var esc = Math.min(window.devicePixelRatio || 1, 1.5);
      if (Math.round(r.width) === ancho && Math.round(r.height) === alto) return false;
      ancho = Math.round(r.width); alto = Math.round(r.height);
      lienzo.width = Math.max(1, Math.round(ancho * esc));
      lienzo.height = Math.max(1, Math.round(alto * esc));
      ctx.setTransform(esc, 0, 0, esc, 0, 0);
      ctx.lineCap = 'round';
      return true;
    }

    // En compu van a los costados del texto; en celular, a todo el ancho y arriba.
    function lugar() {
      if (ancho > 760) return (Math.random() < 0.5 ? azar(0.05, 0.18) : azar(0.82, 0.95)) * ancho;
      return azar(0.1, 0.9) * ancho;
    }
    function altura() { return ancho > 760 ? azar(0.14, 0.55) * alto : azar(0.05, 0.42) * alto; }

    function lanzar() {
      var hasta = altura();
      cohetes.push({ x: lugar(), y: alto + 8, hasta: hasta, v: (alto - hasta) / 26, color: COLORES[Math.floor(Math.random() * COLORES.length)] });
    }

    function explotar(x, y, color) {
      var n = ancho > 760 ? 60 : 36;
      if (chispas.length + n > MAX_CHISPAS) return;
      var fuerza = ancho > 760 ? azar(4.2, 6) : azar(2.8, 4);
      var segundo = COLORES[Math.floor(Math.random() * COLORES.length)];
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2 + azar(-0.05, 0.05);
        var v = fuerza * (i % 3 === 0 ? 0.55 : azar(0.88, 1));
        chispas.push({ x: x, y: y, estela: [], vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, baja: azar(0.018, 0.028), color: i % 3 === 0 ? segundo : color });
      }
    }

    function avanzar() {
      var i, c, p;
      for (i = cohetes.length - 1; i >= 0; i--) {
        c = cohetes[i];
        c.y -= c.v;
        if (c.y <= c.hasta) { cohetes.splice(i, 1); explotar(c.x, c.hasta, c.color); }
      }
      for (i = chispas.length - 1; i >= 0; i--) {
        p = chispas[i];
        p.estela.push(p.x, p.y);
        if (p.estela.length > 14) p.estela.splice(0, 2);
        p.vx *= 0.955; p.vy = p.vy * 0.955 + 0.055;
        p.x += p.vx; p.y += p.vy;
        p.vida -= p.baja;
        if (p.vida <= 0) chispas.splice(i, 1);
      }
    }

    function dibujar() {
      var i, c, p;
      ctx.clearRect(0, 0, ancho, alto);
      ctx.globalAlpha = 0.8;
      ctx.lineWidth = 2;
      for (i = 0; i < cohetes.length; i++) {
        c = cohetes[i];
        ctx.strokeStyle = c.color;
        ctx.beginPath(); ctx.moveTo(c.x, c.y); ctx.lineTo(c.x, c.y + 14); ctx.stroke();
      }
      for (i = 0; i < chispas.length; i++) {
        p = chispas[i];
        ctx.globalAlpha = Math.min(1, p.vida * 1.3);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 1 + p.vida * 1.4;
        ctx.beginPath(); ctx.moveTo(p.estela[0], p.estela[1]);
        for (var k = 2; k < p.estela.length; k += 2) ctx.lineTo(p.estela[k], p.estela[k + 1]);
        ctx.lineTo(p.x, p.y); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Imagen fija para quien pidió menos movimiento.
    function foto() {
      cohetes = []; chispas = [];
      var puntos = ancho > 760 ? [[0.13, 0.3], [0.88, 0.24], [0.8, 0.62]] : [[0.16, 0.1], [0.86, 0.16]];
      puntos.forEach(function (q, i) { explotar(q[0] * ancho, q[1] * alto, COLORES[i]); });
      for (var k = 0; k < 13; k++) avanzar();
      dibujar();
    }

    function cuadro(t) {
      pedido = 0;
      if (!lienzo.isConnected) { parar(); return; }
      pedido = requestAnimationFrame(cuadro);
      var paso = t - ultimo;
      if (paso < CUADRO - 2) return;
      ultimo = t;
      transcurrido += Math.min(paso, 100);
      if (transcurrido >= proximo) {
        lanzar();
        proximo = transcurrido + (transcurrido < TANDA ? azar(420, 800) : azar(2200, 3800));
      }
      avanzar();
      dibujar();
    }

    function parar() { if (pedido) cancelAnimationFrame(pedido); pedido = 0; }

    function revisar() {
      parar();
      if (!lienzo.isConnected) return;
      medir();
      if (quieto.matches) { foto(); return; }
      if (aLaVista && !document.hidden) { ultimo = performance.now(); pedido = requestAnimationFrame(cuadro); }
    }

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(function (es) {
        var v = es[es.length - 1].isIntersecting;
        if (v !== aLaVista) { aLaVista = v; revisar(); }
      }).observe(lienzo);
    }
    // El alto cambia cuando terminan de cargar las letras o se gira el celular.
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(function () { if (lienzo.isConnected && medir() && quieto.matches) foto(); }).observe(lienzo);
    }
    document.addEventListener('visibilitychange', revisar);
    if (quieto.addEventListener) quieto.addEventListener('change', revisar);
    revisar();
  }

  window.FuegosJM = { iniciar: iniciar };
})();
