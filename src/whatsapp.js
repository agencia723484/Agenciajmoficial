/*
 * Botón flotante de WhatsApp: acompaña al bajar y se puede mover.
 *
 * Se arrastra con el dedo o el mouse; al soltarlo queda pegado al costado más
 * cercano, a la altura elegida, y el navegador recuerda el lugar. Con teclado
 * se mueve con las flechas. Nunca queda fuera de la pantalla ni encima de la
 * barra del carrito.
 */
(function () {
  'use strict';
  var boton = document.getElementById('wa-flota');
  if (!boton) return;
  var CLAVE = 'agenciajm-whatsapp';
  var MARGEN = 12;
  var UMBRAL = 8; // menos que esto es un toque, no un arrastre
  var lugar = { lado: 'der', alto: 1 }; // alto: 0 arriba, 1 abajo
  var agarre = null, movido = false;

  try {
    var g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g && (g.lado === 'izq' || g.lado === 'der') && g.alto >= 0 && g.alto <= 1) {
      lugar = { lado: g.lado, alto: g.alto };
      boton.classList.add('wa-conocido');
    }
  } catch (e) {}

  // El cartelito "Arrastrame" se muestra una sola vez.
  try { if (localStorage.getItem(CLAVE + '-visto')) boton.classList.add('wa-conocido'); } catch (e) {}
  boton.addEventListener('animationend', function () {
    boton.classList.add('wa-conocido');
    try { localStorage.setItem(CLAVE + '-visto', '1'); } catch (e) {}
  });

  function limites() {
    var barra = document.querySelector('.barra-carrito');
    var piso = window.innerHeight;
    var r = barra && barra.getBoundingClientRect();
    if (r && r.height) piso = Math.min(piso, r.top);
    return {
      x: document.documentElement.clientWidth - boton.offsetWidth - MARGEN,
      y: Math.max(MARGEN, piso - boton.offsetHeight - MARGEN)
    };
  }
  function entre(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function poner(x, y) {
    boton.style.right = 'auto';
    boton.style.bottom = 'auto';
    boton.style.left = Math.round(x) + 'px';
    boton.style.top = Math.round(y) + 'px';
  }

  function ubicar() {
    if (agarre) return;
    var l = limites();
    boton.classList.toggle('wa-izq', lugar.lado === 'izq');
    poner(lugar.lado === 'izq' ? MARGEN : l.x, MARGEN + lugar.alto * (l.y - MARGEN));
  }

  function guardar() {
    boton.classList.add('wa-conocido'); // ya sabe que se mueve: no hace falta el cartelito
    try { localStorage.setItem(CLAVE, JSON.stringify(lugar)); } catch (e) {}
  }

  boton.addEventListener('pointerdown', function (e) {
    if (e.button || !e.isPrimary) return;
    var r = boton.getBoundingClientRect();
    movido = false;
    agarre = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top };
  });
  window.addEventListener('pointermove', function (e) {
    if (!agarre || e.pointerId !== agarre.id) return;
    if (!movido) {
      if (Math.abs(e.clientX - agarre.x) + Math.abs(e.clientY - agarre.y) < UMBRAL) return;
      movido = true;
      boton.classList.add('wa-arrastrando');
      try { boton.setPointerCapture(e.pointerId); } catch (err) {}
    }
    var l = limites();
    poner(entre(e.clientX - agarre.dx, MARGEN, l.x), entre(e.clientY - agarre.dy, MARGEN, l.y));
  });
  function soltar(e) {
    if (!agarre || e.pointerId !== agarre.id) return;
    agarre = null;
    boton.classList.remove('wa-arrastrando');
    if (!movido) return;
    var r = boton.getBoundingClientRect(), l = limites();
    lugar = {
      lado: r.left + r.width / 2 < document.documentElement.clientWidth / 2 ? 'izq' : 'der',
      alto: l.y > MARGEN ? entre((r.top - MARGEN) / (l.y - MARGEN), 0, 1) : 1
    };
    guardar();
    ubicar();
  }
  window.addEventListener('pointerup', soltar);
  window.addEventListener('pointercancel', soltar);
  // Después de arrastrar no se abre WhatsApp; con un toque, sí.
  boton.addEventListener('click', function (e) {
    if (movido) { e.preventDefault(); movido = false; }
  });
  boton.addEventListener('dragstart', function (e) { e.preventDefault(); });

  boton.addEventListener('keydown', function (e) {
    movido = false;
    if (e.key === 'ArrowLeft') lugar.lado = 'izq';
    else if (e.key === 'ArrowRight') lugar.lado = 'der';
    else if (e.key === 'ArrowUp') lugar.alto = entre(lugar.alto - 0.1, 0, 1);
    else if (e.key === 'ArrowDown') lugar.alto = entre(lugar.alto + 0.1, 0, 1);
    else return;
    e.preventDefault();
    guardar();
    ubicar();
  });

  window.addEventListener('resize', ubicar);
  // La barra del carrito aparece y desaparece: se reacomoda para no taparla.
  if (typeof MutationObserver !== 'undefined') {
    var habia = !!document.querySelector('.barra-carrito');
    new MutationObserver(function () {
      var hay = !!document.querySelector('.barra-carrito');
      if (hay !== habia) { habia = hay; ubicar(); }
    }).observe(document.getElementById('app'), { childList: true, subtree: true });
  }
  ubicar();
})();
