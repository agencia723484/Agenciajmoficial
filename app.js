/* Lógica de la página (copiada tal cual del diseño) + carga de resultados. */
// AVISO DEL COMPROBANTE: el texto se cambia SOLO acá y se actualiza en todos los lugares de la página y en el mensaje de WhatsApp.
const AVISO_COMPROBANTE = {
principal: 'Sin comprobante, tu jugada NO se carga.',
apoyo: 'Enviá tu comprobante apenas te confirmemos el monto.'
};
// ===== GUIRNALDAS NAVIDEÑAS (inicio) =====
// Para sacarlas después de las fiestas: poner GUIRNALDAS = false (o borrar los bloques marcados "GUIRNALDAS").
const GUIRNALDAS = true;
const GUIR_VALORES = (function () {
// Azar con semilla fija: la tira sale siempre igual (curvas y colores irregulares pero estables).
let s = 20261225;
const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const n1 = (v) => Math.round(v * 10) / 10;
// Paleta cálida clásica: predomina el blanco cálido / ámbar.
const COLORES = [
{ k: 'calido', claro: '#FFF8E6', medio: '#FFDC96', borde: '#D9A040', luz: '#FFD98A' },
{ k: 'ambar', claro: '#FFE9BC', medio: '#F2B552', borde: '#B9701C', luz: '#FFC163' },
{ k: 'rojo', claro: '#FFC9B8', medio: '#CF4B3C', borde: '#7E1D17', luz: '#FF7A5C' },
{ k: 'verde', claro: '#D3F0CF', medio: '#3F9A5A', borde: '#1C5530', luz: '#7EE09A' },
{ k: 'azul', claro: '#D5E3FF', medio: '#4F7FC9', borde: '#233F78', luz: '#8FB4FF' },
{ k: 'dorado', claro: '#FFF2C2', medio: '#DDB04A', borde: '#9C6E17', luz: '#FFD766' }
];
const PESOS = ['calido', 'calido', 'calido', 'ambar', 'ambar', 'rojo', 'verde', 'azul', 'dorado'];
const col = (k) => COLORES.find((c) => c.k === k);
const elegirColor = () => col(PESOS[Math.floor(r() * PESOS.length)]);
const elegirGrupo = () => { const v = r(); return v < 0.07 ? 4 : [0, 1, 2, 3, 5][Math.floor(r() * 5)]; };
const foco = (x, y, ang) => { const c = elegirColor(); return { tf: 'translate(' + n1(x) + ' ' + n1(y) + ') rotate(' + n1(ang) + ')', vidrio: 'url(#guir-v-' + c.k + ')', halo: 'url(#guir-h-' + c.k + ')', g: elegirGrupo() }; };
const agrupar = (focos) => [0, 1, 2, 3, 4, 5].map((g) => ({ clase: 'guir-g' + g, focos: focos.filter((f) => f.g === g) })).filter((x) => x.focos.length);
// Tira de arriba: tramos que cuelgan por su peso, de largo y caída distintos.
let x0 = -30, y0 = 4 + r() * 3, cable = 'M' + n1(x0) + ' ' + n1(y0);
const focos = [];
while (x0 < 2430) {
const x1 = x0 + 150 + r() * 60, y1 = 4 + r() * 3, caida = 14 + r() * 9;
const cx = (x0 + x1) / 2 + (r() - 0.5) * 14, cy = (y0 + y1) / 2 + 2 * caida;
cable += ' Q' + n1(cx) + ' ' + n1(cy) + ' ' + n1(x1) + ' ' + n1(y1);
[0.2, 0.5, 0.8].forEach((tb) => {
const t = tb + (r() - 0.5) * 0.09, u = 1 - t;
const px = u * u * x0 + 2 * u * t * cx + t * t * x1, py = u * u * y0 + 2 * u * t * cy + t * t * y1;
const dx = 2 * u * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
focos.push(foco(px, py + 0.5, Math.atan2(dy, dx) * 180 / Math.PI * 0.4 + (r() - 0.5) * 12));
});
x0 = x1; y0 = y1;
}
// Tiras de los costados (solo compu grande): bajan por el marco y se comban hacia adentro.
const lado = () => {
let yA = 0, c = 'M6 0';
const fs = [];
while (yA < 320) {
const yB = yA + 58 + r() * 22, comba = 7 + r() * 4, ccx = 6 + 2 * comba, ccy = (yA + yB) / 2;
c += ' Q' + n1(ccx) + ' ' + n1(ccy) + ' 6 ' + n1(yB);
[0.34, 0.72].forEach((tb) => {
const t = tb + (r() - 0.5) * 0.08, u = 1 - t;
const px = u * u * 6 + 2 * u * t * ccx + t * t * 6, py = u * u * yA + 2 * u * t * ccy + t * t * yB;
fs.push(foco(px, py, (r() - 0.5) * 16));
});
yA = yB;
}
return { cable: c, focos: fs };
};
const izq = lado(), der = lado();
return {
guirnaldas: GUIRNALDAS,
guirColores: COLORES.map((c) => ({ idV: 'guir-v-' + c.k, idH: 'guir-h-' + c.k, claro: c.claro, medio: c.medio, borde: c.borde, luz: c.luz })),
guirCable: cable,
guirFocos: focos,
guirGrupos: agrupar(focos),
guirLadoCable: izq.cable,
guirLadoFocos: izq.focos,
guirLadoGrupos: agrupar(izq.focos),
guirLadoCable2: der.cable,
guirLadoFocos2: der.focos,
guirLadoGrupos2: agrupar(der.focos)
};
})();
// ===== GUIRNALDAS NAVIDEÑAS (fin) =====
class Component extends DCLogic {
roll() {
return String(Math.floor(Math.random() * 100)).padStart(2, '0');
}
revelarPalpito() {
if (this.state && this.state.palFase === 'girando') { return; }
(this._palTimers || []).forEach((t) => clearTimeout(t));
this._palTimers = [];
const final = this.roll();
this.setState({ palFase: 'girando', palGiro: this.roll() });
let espera = 0;
for (let i = 1; i <= 14; i++) {
espera += 60 + i * 8;
this._palTimers.push(setTimeout(() => this.setState({ palGiro: this.roll() }), espera));
}
this._palTimers.push(setTimeout(() => this.setState({ palFase: 'listo', palpito: final }), espera + 250));
}
componentDidMount() {
this._reloj = setInterval(() => this.forceUpdate(), 30000);
// Carrito: se recupera del navegador (no se guarda en ningún servidor).
try {
const guardado = JSON.parse(localStorage.getItem('agenciajm-carrito') || '[]');
if (Array.isArray(guardado) && guardado.length) {
this.setState({ carrito: guardado.filter((x) => x && typeof x.juego === 'string' && typeof x.nombre === 'string' && isFinite(x.total)).slice(0, 30) });
}
} catch (e) {}
// En celular, la barra del carrito se esconde cuando el carrito ya está a la vista.
this._obsTimer = setTimeout(() => {
const el = document.getElementById('carrito');
if (el && typeof IntersectionObserver !== 'undefined') {
this._obsCarrito = new IntersectionObserver((es) => {
const v = es.some((x) => x.isIntersecting);
if (v !== !!(this.state && this.state.carritoEnVista)) { this.setState({ carritoEnVista: v }); }
});
this._obsCarrito.observe(el);
}
}, 0);
}
componentWillUnmount() {
clearInterval(this._reloj);
clearTimeout(this._obsTimer);
if (this._obsCarrito) { this._obsCarrito.disconnect(); }
(this._palTimers || []).forEach((t) => clearTimeout(t));
}
extractos() {
// Extractos oficiales de la Quiniela de la Provincia: fecha (AAAA-MM-DD) → sorteo → 20 números en orden.
// EXTRACTOS-INICIO
return {"2026-11-18": {"Previa": ["9189", "9296", "3233", "8456", "9418", "1177", "2421", "3266", "3486", "1596", "0425", "4620", "5544", "9294", "0721", "3036", "1966", "4689", "9314", "5921"]}, "2026-11-19": {"Previa": ["9112", "3598", "7577", "4714", "9794", "3806", "9269", "1771", "8762", "2136", "1023", "4100", "8257", "5158", "4855", "8561", "9633", "2038", "3757", "5231"]}};
// EXTRACTOS-FIN
}
renderVals() {
const palFase = (this.state && this.state.palFase) || 'oculto';
const palpito = (this.state && this.state.palpito) || '';
const historiaAbierta = !!(this.state && this.state.historia);
const suenosAbierta = !!(this.state && this.state.suenos);
const formasAbierta = !!(this.state && this.state.formas);
const primaryColor = this.props.primary ?? '#1F5135';
const juegoAbierto = (this.state && this.state.juego) || null;
// Esta semana el Quini 6 es el sorteo extraordinario de Navidad (Tradicional + Revancha + Siempre Sale).
const q6SemanaNavidad = Date.now() < new Date('2026-12-20T21:00:00-03:00').getTime();
const juegos = [
{ id: 'quiniela', nombre: 'Quiniela', alt: 'Logo de Quiniela Provincia', logo: 'img/quiniela.png', precio: 'Mínimo $100', desc: 'Elegís un número de una a cuatro cifras y en qué ubicación lo jugás. No tiene tope, y el premio lo cobrás acá, sea el monto que sea.' },
{ id: 'quinielaplus', nombre: 'Quiniela Plus', alt: 'Logo de Quiniela Plus', logo: 'img/quiniela-plus.png', precio: '$1.000', desc: 'Elegís 8 números del 00 al 99 y con la misma jugada participás en Plus, Súper Plus y Chance Plus. Tiene premio con 5, 6, 7 y 8 aciertos. Sale con la Nocturna.' },
{ id: 'quini6', nombre: 'Quini 6', alt: 'Logo de Quini 6', logo: 'img/quini6.png', precio: q6SemanaNavidad ? '$8.000' : '$4.000', desc: q6SemanaNavidad ? 'Elegís 6 números del 00 al 45. Esta semana se juega el sorteo extraordinario de Navidad (domingo 20/12): Tradicional $2.000 + Revancha $1.000 + Siempre Sale $5.000 = $8.000.' : 'Elegís 6 números del 00 al 45 y participás en cuatro modalidades. Sortea miércoles y domingos.' },
{ id: 'telekino', nombre: 'Telekino', alt: 'Logo de Telekino', logo: 'img/telekino.png', precio: '$4.000', desc: 'Elegís hasta 3 números del 1 al 25 y el resto sale al azar, o lo jugás todo al azar. Sortea los domingos.' },
{ id: 'loto', nombre: 'Loto Plus', alt: 'Logo de Loto Plus', logo: 'img/loto-plus.png', precio: '$4.000', desc: 'Elegís 6 números y además se sortea un Número Plus: si lo acertás, triplica el monto de tu premio. Sortea miércoles y sábados.' },
{ id: 'loto5', nombre: 'Loto 5', alt: 'Logo de Loto 5 Plus', logo: 'img/loto5.png', precio: '$1.200', desc: 'Elegís 5 números del 0 al 36 y salen con ruleta. Sortea los sábados.' },
{ id: 'brinco', nombre: 'Brinco', alt: 'Logo de Brinco', logo: 'img/brinco.png', precio: '$1.500', desc: 'Elegís 6 números del 00 al 39. Sortea los domingos a las 21 hs.' }
].map((j) => {
const abierto = juegoAbierto === j.id;
return Object.assign({}, j, {
abierto: abierto,
tieneLogo: !!j.logo,
sinLogo: !j.logo,
borde: abierto ? primaryColor : '#FFFFFF',
accion: abierto ? 'Cerrar' : 'Ver cómo se juega',
toggle: () => this.setState({ juego: abierto ? null : j.id })
});
});
const suenos = ['Los huevos','El agua','El niño','San Cono','La cama','El gato','El perro','El revólver','El incendio','El arroyo','El cañón','El minero','El soldado','La yeta','El borracho','La niña bonita','El anillo','La desgracia','La sangre','El pescado','La fiesta','La mujer','El loco','El cocinero','El caballo','La gallina','La misa','El peine','Los cerros','San Pedro','Santa Rosa','La luz','El dinero','Cristo','La cabeza','El pajarito','La castaña','El dentista','Las piedras','La lluvia','El cura','El cuchillo','Las zapatillas','El balcón','La cárcel','El vino','Los tomates','El muerto','El muerto que habla','La carne','El pan','El serrucho','Madre e hijo','El barco','La vaca','La música','La caída','El jorobado','El ahogado','Las plantas','La Virgen','La escopeta','La inundación','El casamiento','El llanto','El cazador','Las lombrices','La mordida','Los sobrinos','Los vicios','El muerto sueño','Excremento','La sorpresa','El hospital','Personas negras','Los besos','Las llamas','Las piernas de mujer','La ramera','El ladrón','La bocha','Las flores','La pelea','El mal tiempo','La iglesia','La linterna','El humo','Los piojos','El Papa','La rata','El miedo','El excusado','El médico','El enamorado','El cementerio','Los anteojos','El marido','La mesa','La lavandera','Los hermanos'];
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const busqueda = (this.state && this.state.q) || '';
const q = norm(busqueda);
const suenosLista = suenos.map((t, i) => ({ num: String(i).padStart(2, '0'), texto: t })).filter((it) => !q || it.num.indexOf(q) !== -1 || norm(it.texto).indexOf(q) !== -1);
const st = this.state || {};
const fmt = (n) => '$' + Number(n).toLocaleString('es-AR');
const dos = (n) => String(n).padStart(2, '0');
const chip = (on) => ({ on: on, bg: on ? primaryColor : '#FFFFFF', fg: on ? '#FFFFFF' : '#17211B', borde: on ? primaryColor : '#9AA59E' });
// ===== SORTEOS DE NAVIDAD (inicio) =====
// Se dejan de ofrecer solos: el aviso se ve hasta la hora del sorteo y por la web las jugadas se toman hasta media hora antes (igual que la Quiniela).
const ahoraNav = Date.now();
const CIERRE_PREVIO = 30 * 60000;
const Q6NAV_SORTEO = new Date('2026-12-20T21:00:00-03:00').getTime();
const GORDO_SORTEO = new Date('2026-12-23T21:00:00-03:00').getTime();
const q6navVigente = ahoraNav < Q6NAV_SORTEO;
const q6navAbierto = ahoraNav < Q6NAV_SORTEO - CIERRE_PREVIO;
const gordoVigente = ahoraNav < GORDO_SORTEO;
const gordoAbierto = ahoraNav < GORDO_SORTEO - CIERRE_PREVIO;
const faltanPara = (fecha) => {
const d = Math.ceil((new Date(fecha + 'T00:00:00-03:00').getTime() - ahoraNav) / 86400000);
return d > 1 ? ('Faltan ' + d + ' días') : (d === 1 ? 'Falta 1 día' : '¡Es hoy a las 21!');
};
// Quini 6 de Navidad: Tradicional $2.000 + Revancha $1.000 + Siempre Sale $5.000 = $8.000 (la jugada completa, marcada de entrada).
// Como en el Quini 6 de siempre, Siempre Sale va con Revancha: sacar la Revancha saca también Siempre Sale.
const Q6NAV_PRECIOS = { tradicional: 2000, revancha: 1000, siempreSale: 5000 };
const q6Rev = st.q6Rev !== false;
const q6Sale = q6Rev && st.q6Sale !== false;
const q6navPrecio = Q6NAV_PRECIOS.tradicional + (q6Rev ? Q6NAV_PRECIOS.revancha : 0) + (q6Sale ? Q6NAV_PRECIOS.siempreSale : 0);
const q6navModalidades = ['Tradicional ' + fmt(Q6NAV_PRECIOS.tradicional)].concat(q6Rev ? ['Revancha ' + fmt(Q6NAV_PRECIOS.revancha)] : [], q6Sale ? ['Siempre Sale ' + fmt(Q6NAV_PRECIOS.siempreSale)] : []).join(' + ');
// Gordo de Navidad: billete entero (10 fracciones) o fracciones sueltas, del mismo número.
const GORDO_PRECIOS = { entero: 80000, fraccion: 8000 };
const GORDO_MAX = { entero: 5, fraccion: 9 };
const gTipo = st.gTipo === 'entero' || st.gTipo === 'fraccion' ? st.gTipo : null;
const gCant = Math.min(Math.max(parseInt(st.gCant, 10) || 1, 1), gTipo ? GORDO_MAX[gTipo] : 9);
const gNum = typeof st.gNum === 'string' ? st.gNum.replace(/\D/g, '').slice(0, 5) : '';
const gordoTipoTxt = (t, n) => t === 'entero' ? (n === 1 ? '1 billete entero' : n + ' billetes enteros') : (n === 1 ? '1 fracción (décimo)' : n + ' fracciones (décimos)');
const gordoNumTxt = gNum.length === 5 ? ('Número: ' + gNum) : (gNum ? ('Que termine en ' + gNum) : 'Número: el que tengan disponible');
const gordoTipos = ['entero', 'fraccion'].map((t) => Object.assign({
titulo: t === 'entero' ? 'Billete entero' : 'Fracción',
sub: t === 'entero' ? 'Las 10 fracciones de un número' : 'Un décimo del billete',
precio: fmt(GORDO_PRECIOS[t])
}, chip(gTipo === t), {
subColor: gTipo === t ? '#FFF4D6' : '#4A5650',
precioColor: gTipo === t ? '#F2C14E' : '#A3101A',
pick: () => this.setState({ gTipo: t, gCant: Math.min(gCant, GORDO_MAX[t]) })
}));
// ===== SORTEOS DE NAVIDAD (fin) =====
const modo = st.modo === 'gordo' && !gordoAbierto ? 'quiniela' : (st.modo || 'quiniela');
const modos = [{ id: 'quiniela', label: 'Quiniela' }, { id: 'otros', label: 'Quini 6, Loto y otros' }].concat(gordoAbierto ? [{ id: 'gordo', label: 'Gordo de Navidad' }] : []).map((m) => Object.assign({}, m, chip(modo === m.id), {
bg: modo === m.id ? primaryColor : '#FFFFFF', fg: modo === m.id ? '#FFFFFF' : primaryColor,
pick: () => this.setState({ modo: m.id })
}));
const ubicTxt = { '1': 'a la cabeza', '5': 'a los 5', '10': 'a los 10', '20': 'a los 20' };
const lineasSt = st.lineas || [{ id: 1, num: '', ubic: '1', imp: '' }];
const setLinea = (id, campo, valor) => this.setState({ lineas: lineasSt.map((l) => l.id === id ? Object.assign({}, l, { [campo]: valor }) : l) });
// Redoblona: manda la primera ubicación. La segunda va a los 5, 10 o 20 y nunca es menor que la primera.
const ubic2Min = (u) => String(Math.max(5, parseInt(u, 10) || 1));
const ubic2De = (l) => (parseInt(l.ubic2, 10) || 0) >= parseInt(ubic2Min(l.ubic), 10) ? l.ubic2 : ubic2Min(l.ubic);
const setCampos = (id, cambios) => this.setState({ lineas: lineasSt.map((x) => x.id === id ? Object.assign({}, x, cambios) : x) });
const lineas = lineasSt.map((l) => {
const imp = parseInt(l.imp, 10) || 0;
const redo = !!l.redo;
const num2 = l.num2 || '';
const ubic2 = ubic2De(l);
const errRedo = redo && ((l.num && l.num.length !== 2) || (num2 && num2.length !== 2)) ? 'En la redoblona van números de 2 cifras (del 00 al 99).' : '';
const error = errRedo || ((l.num && l.imp && imp < 100) ? 'El mínimo es $100.' : '');
const numOk = redo ? (/^\d{2}$/.test(l.num) && /^\d{2}$/.test(num2)) : /^\d{1,4}$/.test(l.num);
return Object.assign({}, l, {
redo: redo,
num2: num2,
valida: numOk && imp >= 100,
impNum: imp,
txt: redo ? (l.num + ' ' + ubicTxt[l.ubic] + ' + ' + num2 + ' ' + ubicTxt[ubic2] + ' (redoblona)') : (l.num + ' ' + ubicTxt[l.ubic]),
error: error,
tieneError: !!error,
puedeQuitar: lineasSt.length > 1,
toggleRedo: () => setCampos(l.id, { redo: !redo, ubic2: ubic2 }),
setNum2: (e) => setLinea(l.id, 'num2', e.target.value.replace(/\D/g, '').slice(0, 2)),
ubic2Chips: ['5', '10', '20'].map((u) => parseInt(u, 10) < parseInt(ubic2Min(l.ubic), 10) ? { label: 'A los ' + u, on: false, off: true, cursor: 'not-allowed', bg: '#ECEEE7', fg: '#4A5650', borde: '#DDE2DA', toggle: () => {} } : Object.assign({ label: 'A los ' + u, off: false, cursor: 'pointer' }, chip(u === ubic2), {
toggle: () => setLinea(l.id, 'ubic2', u)
})),
setNum: (e) => setLinea(l.id, 'num', e.target.value.replace(/\D/g, '').slice(0, 4)),
setUbic: (e) => { const u = e.target.value; setCampos(l.id, { ubic: u, ubic2: ubic2De({ ubic: u, ubic2: l.ubic2 }) }); },
// Importe: solo números, hasta 5 cifras (99.999). Se guarda sin puntos y se muestra con punto de miles.
setImp: (e) => setLinea(l.id, 'imp', e.target.value.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 5)),
impVer: l.imp ? Number(l.imp).toLocaleString('es-AR') : '',
quitar: () => this.setState({ lineas: lineasSt.filter((x) => x.id !== l.id) })
});
});
const nuevaLinea = (num) => ({ id: Date.now() + Math.random(), num: num || '', ubic: '1', imp: '' });
const partes = {};
new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date()).forEach((x) => { partes[x.type] = x.value; });
const hoyKey = partes.year + '-' + partes.month + '-' + partes.day;
const minAhora = (parseInt(partes.hour, 10) % 24) * 60 + parseInt(partes.minute, 10);
const diaSemana = (k) => new Date(k + 'T12:00:00Z').getUTCDay();
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaLarga = (k) => { const d = diaSemana(k); const p = k.split('-'); const t = DIAS[d] + ' ' + parseInt(p[2], 10) + ' de ' + MESES[parseInt(p[1], 10) - 1]; return t.charAt(0).toUpperCase() + t.slice(1); };
const fechaCorta = (k) => { const p = k.split('-'); return DIAS[diaSemana(k)] + ' ' + parseInt(p[2], 10) + '/' + parseInt(p[1], 10); };
// Días sin sorteos de Quiniela: domingos y estos feriados.
const SIN_SORTEOS = ['2026-12-25', '2027-01-01'];
const haySorteos = (k) => diaSemana(k) !== 0 && SIN_SORTEOS.indexOf(k) === -1;
const sumarDia = (k, n) => { const d = new Date(k + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const hoySortea = haySorteos(hoyKey);
let proxKey = sumarDia(hoyKey, 1);
while (!haySorteos(proxKey)) { proxKey = sumarDia(proxKey, 1); }
const chipOff = (label) => ({ label: label, on: false, off: true, cursor: 'not-allowed', bg: '#ECEEE7', fg: '#4A5650', borde: '#DDE2DA', toggle: () => {} });
// Cierre por la web: media hora antes de cada sorteo (en la agencia es 15 minutos antes). Minutos desde las 00:00.
const CIERRES = { 'La Previa': 585, 'Primera': 690, 'Matutina': 870, 'Vespertina': 1050, 'Nocturna': 1230 };
const sorteosNom = ['La Previa', 'Primera', 'Matutina', 'Vespertina', 'Nocturna'];
// Un sorteo se puede pedir si es de hoy y no cerró, o si es de un día que viene con sorteos.
const abiertoEn = (k, n) => k > hoyKey ? haySorteos(k) : (k === hoyKey && hoySortea && minAhora < CIERRES[n]);
const hoyAbiertos = sorteosNom.filter((n) => abiertoEn(hoyKey, n));
// Día de la jugada: hoy, o el próximo día con sorteos (de noche, o si hoy ya cerró todo, queda solo el próximo).
const diaQ = st.diaQ === 'prox' || !hoyAbiertos.length ? 'prox' : 'hoy';
const diaKey = diaQ === 'prox' ? proxKey : hoyKey;
const proxEsManana = proxKey === sumarDia(hoyKey, 1);
const diaTexto = (k) => k === hoyKey ? ('hoy, ' + fechaCorta(k)) : (k === sumarDia(hoyKey, 1) ? ('mañana, ' + fechaCorta(k)) : fechaCorta(k));
const diasChips = [
!hoyAbiertos.length ? chipOff('Hoy · ' + (hoySortea ? 'ya cerró' : 'no hay sorteos')) : Object.assign({ label: 'Hoy · ' + fechaCorta(hoyKey), off: false, cursor: 'pointer' }, chip(diaQ === 'hoy'), { toggle: () => this.setState({ diaQ: 'hoy' }) }),
Object.assign({ label: (proxEsManana ? 'Mañana · ' : '') + fechaCorta(proxKey), off: false, cursor: 'pointer' }, chip(diaQ === 'prox'), { toggle: () => this.setState({ diaQ: 'prox' }) })
];
const sorteoAbierto = (n) => abiertoEn(diaKey, n);
const sorteosAbiertos = sorteosNom.filter(sorteoAbierto);
const sorteosSel = (st.sorteos || []).filter(sorteoAbierto);
const sorteosChips = sorteosNom.map((n) => !sorteoAbierto(n) ? chipOff(n + ' · cerró') : Object.assign({ label: n, off: false, cursor: 'pointer' }, chip(sorteosSel.indexOf(n) !== -1), {
toggle: () => this.setState({ sorteos: sorteosSel.indexOf(n) !== -1 ? sorteosSel.filter((x) => x !== n) : sorteosNom.filter((x) => x === n || sorteosSel.indexOf(x) !== -1) })
}));
// Quinielas que no sortean en todos los turnos.
const SOLO_EN = { 'Montevideo': ['Matutina', 'Nocturna'] };
const juegaEn = (q, s) => !SOLO_EN[q] || SOLO_EN[q].indexOf(s) !== -1;
const baseSorteos = sorteosSel.length ? sorteosSel : sorteosAbiertos;
const quinielaDisponible = (q) => !baseSorteos.length || baseSorteos.some((s) => juegaEn(q, s));
const quinielasNom = ['Provincia', 'Ciudad', 'Córdoba', 'Santa Fe', 'Entre Ríos', 'Montevideo'];
const quinielasSel = (st.quinielas || ['Provincia']).filter(quinielaDisponible);
const quinielasChips = quinielasNom.map((n) => !quinielaDisponible(n) ? chipOff(n + ' · no sortea') : Object.assign({ label: n, off: false, cursor: 'pointer' }, chip(quinielasSel.indexOf(n) !== -1), {
toggle: () => this.setState({ quinielas: quinielasSel.indexOf(n) !== -1 ? quinielasSel.filter((x) => x !== n) : quinielasNom.filter((x) => x === n || quinielasSel.indexOf(x) !== -1) })
}));
const jugadas = sorteosSel.map((s) => ({ s: s, qs: quinielasSel.filter((q) => juegaEn(q, s)) }));
const sorteoVacio = jugadas.find((x) => !x.qs.length);
const jugadasOk = jugadas.filter((x) => x.qs.length);
const precioDe = (id) => { const j = juegos.find((x) => x.id === id); return j ? (parseInt(String(j.precio).replace(/\D/g, ''), 10) || 0) : 0; };
const otros = (q6navAbierto ? [{ id: 'quini6nav', nombre: 'Quini 6 de Navidad', cant: 6, min: 0, max: 45, repite: 'seis-00-45', navidad: true }] : []).concat([
// repite: los juegos con la misma marca usan la misma cantidad y rango de números, y se pueden "repetir" entre sí.
{ id: 'quini6', nombre: 'Quini 6', cant: 6, min: 0, max: 45, repite: 'seis-00-45', oculto: q6navVigente },
{ id: 'loto', nombre: 'Loto Plus', cant: 6, min: 0, max: 45, plus: true, repite: 'seis-00-45' },
{ id: 'telekino', nombre: 'Telekino', cant: 15, elige: 3, min: 1, max: 25 },
{ id: 'brinco', nombre: 'Brinco', cant: 6, min: 0, max: 39 },
{ id: 'loto5', nombre: 'Loto 5', cant: 5, min: 0, max: 36 },
{ id: 'quinielaplus', nombre: 'Quiniela Plus', cant: 8, min: 0, max: 99 }
]).filter((o) => !o.oculto);
const otroId = st.otro || otros[0].id;
const otro = otros.find((o) => o.id === otroId) || otros[0];
const esQ6Nav = !!otro.navidad;
const otroPrecio = esQ6Nav ? q6navPrecio : precioDe(otro.id);
const sel = (st.sel || []).filter((n) => n >= otro.min && n <= otro.max);
const limiteSel = otro.elige || otro.cant;
const tkAzar = !!otro.elige && !!st.tkAzar && !sel.length;
// Loto Plus: además de los 6 números, un Número Plus del 0 al 9.
const plusSel = otro.plus && typeof st.plus === 'number' && st.plus >= 0 && st.plus <= 9 ? st.plus : null;
const plusChips = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => Object.assign({ label: String(n) }, chip(plusSel === n), {
toggle: () => this.setState({ plus: plusSel === n ? null : n })
}));
// Repetir los mismos números en otro juego de números (Quini 6, Loto Plus, Loto 5, Brinco, Quiniela Plus, Telekino).
// Se copian los que entran en el rango del destino, hasta la cantidad que pide; el resto lo completa la persona.
// Los extras propios del destino (Número Plus del Loto) los elige la persona o al azar.
const repetirEn = (o, numeros, subir) => {
if (!o || !Array.isArray(numeros) || !numeros.length) { return []; }
if (!(o.elige ? numeros.length <= o.elige : numeros.length === o.cant)) { return []; }
const nums = numeros.slice().sort((a, b) => a - b);
return otros.filter((x) => x.id !== o.id && nums.some((n) => n >= x.min && n <= x.max)).map((x) => ({
label: 'Repetir en ' + x.nombre,
ir: () => {
const enRango = nums.filter((n) => n >= x.min && n <= x.max);
const fuera = nums.length - enRango.length;
const limite = x.elige || x.cant;
const copiados = enRango.slice(0, limite);
const avisos = [];
// Si la jugada que está armada en pantalla ya está completa y no se agregó, se guarda sola en el carrito
// antes de cambiar de juego, así "Repetir en…" no la borra.
if (!subir && modo === 'otros' && !faltaItem && (sel.length || tkAzar)) {
agregarAlCarrito();
avisos.push('Tu jugada de ' + otro.nombre + ' quedó guardada en el carrito.');
}
if (fuera) { avisos.push((fuera === 1 ? '1 número no existe' : fuera + ' números no existen') + ' en ' + x.nombre + ' (va del ' + dos(x.min) + ' al ' + dos(x.max) + ') y no se ' + (fuera === 1 ? 'copió' : 'copiaron') + '.'); }
if (enRango.length > limite) { avisos.push('Se copiaron ' + limite + ' de tus ' + nums.length + ' números. Podés cambiarlos antes de agregar.'); }
// "completar" y "plus" se muestran solo mientras falten; los avisos fijos quedan.
const completar = (!x.elige && copiados.length < x.cant) ? ('Se copiaron tus ' + copiados.length + ' números; ' + x.nombre + ' lleva ' + x.cant + ': completá los que faltan o tocá «Completar al azar».') : '';
const plusTxt = x.plus ? 'El Número Plus lo elegís vos (o «Extra al azar»).' : '';
this.setState({ modo: 'otros', otro: x.id, sel: copiados, tkAzar: false, plus: null, agregado: false, avisoRepetir: { fijos: avisos.join(' '), completar: completar, plus: plusTxt } });
const el = subir ? document.getElementById('jugada') : null;
if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}
}));
};
const plusAzar = () => this.setState({ plus: Math.floor(Math.random() * 10) });
const otrosChips = otros.map((o) => Object.assign({ label: o.nombre }, chip(o.id === otro.id), {
pick: () => this.setState({ otro: o.id, sel: [], tkAzar: false, plus: null, avisoRepetir: '' })
}));
const bolillas = [];
for (let n = otro.min; n <= otro.max; n++) {
const on = sel.indexOf(n) !== -1;
bolillas.push(Object.assign({ label: dos(n) }, chip(on), {
toggle: () => {
if (on) { this.setState({ sel: sel.filter((x) => x !== n) }); }
else if (sel.length < limiteSel) { this.setState({ sel: sel.concat([n]), tkAzar: false }); }
}
}));
}
const alAzar = () => {
if (otro.elige) { this.setState({ sel: [], tkAzar: true }); return; }
const lista = sel.slice();
while (lista.length < otro.cant) {
const n = otro.min + Math.floor(Math.random() * (otro.max - otro.min + 1));
if (lista.indexOf(n) === -1) { lista.push(n); }
}
this.setState({ sel: lista, plus: otro.plus ? (plusSel !== null ? plusSel : Math.floor(Math.random() * 10)) : null });
};
const selOrden = sel.slice().sort((a, b) => a - b);
const esQuiniela = modo === 'quiniela';
const esGordo = modo === 'gordo';
const validas = lineas.filter((l) => l.valida);
const nombre = st.nombre || '';
const mayor = !!st.mayor;
let resumen, detalle, total, falta, boletaJuego, msg, numerosTxtOtro = '', detalleItem = '';
if (esGordo) {
boletaJuego = 'Gordo de Navidad';
total = gTipo ? GORDO_PRECIOS[gTipo] * gCant : 0;
resumen = gTipo ? [{ izq: gordoTipoTxt(gTipo, gCant), der: fmt(total) }] : [];
detalle = gTipo ? (gordoNumTxt + '\nSorteo: miércoles 23/12 a las 21 hs') : '';
detalleItem = gTipo ? (gordoTipoTxt(gTipo, gCant) + ' del mismo número\n' + gordoNumTxt + (gNum ? ' (si no está, que me ofrezcan otro)' : '') + '\nSorteo extraordinario: miércoles 23/12 a las 21 hs') : '';
falta = gTipo ? '' : 'Elegí billete entero o fracción.';
} else if (esQuiniela) {
boletaJuego = 'Quiniela';
// Cada número se juega una vez por cada par sorteo + quiniela que realmente sortea.
const mult = jugadasOk.reduce((a, x) => a + x.qs.length, 0);
total = validas.reduce((a, l) => a + l.impNum, 0) * mult;
resumen = validas.map((l) => ({ izq: l.txt, der: fmt(l.impNum) }));
const porSorteo = jugadasOk.map((x) => x.s + ': ' + x.qs.join(', ')).join('\n');
detalle = 'Para ' + diaTexto(diaKey) + '\n' + (jugadasOk.length ? (porSorteo + (mult > 1 && validas.length ? '\nCada jugada va en ' + mult + ' loterías (una por quiniela y sorteo).' : '')) : ((sorteosSel.length ? '' : 'Sin sorteo elegido\n') + (quinielasSel.length ? '' : 'Sin quiniela elegida')));
falta = !sorteosAbiertos.length ? 'No hay sorteos abiertos para ese día.' : (!validas.length ? 'Cargá al menos un número con su importe.' : (!quinielasSel.length ? 'Elegí al menos una quiniela.' : (!sorteosSel.length ? 'Elegí al menos un sorteo.' : (sorteoVacio ? ('En ' + sorteoVacio.s + ' no sortea ninguna de las quinielas que elegiste. Sacá ese sorteo o sumá otra quiniela.') : ''))));
} else {
boletaJuego = otro.nombre;
// Telekino: hasta 3 números elegidos (el resto lo completa la terminal) o todo al azar.
const numerosOk = otro.elige ? (sel.length > 0 || tkAzar) : sel.length === otro.cant;
const otroCompleto = numerosOk && (!otro.plus || plusSel !== null);
const numerosTxt = (tkAzar ? 'al azar' : (selOrden.map(dos).join(' - ') + (otro.elige ? ' (el resto, al azar)' : ''))) + (otro.plus && plusSel !== null ? ' · Número Plus: ' + plusSel : '');
numerosTxtOtro = numerosTxt;
total = otroCompleto ? otroPrecio : 0;
if (esQ6Nav) {
// El desglose de precios se ve siempre, así se entiende cuánto suma cada modalidad.
resumen = [{ izq: 'Tradicional', der: fmt(Q6NAV_PRECIOS.tradicional) }].concat(q6Rev ? [{ izq: 'Revancha', der: fmt(Q6NAV_PRECIOS.revancha) }] : [], q6Sale ? [{ izq: 'Siempre Sale', der: fmt(Q6NAV_PRECIOS.siempreSale) }] : []);
detalle = (sel.length ? 'Números: ' + numerosTxt + '\n' : '') + 'Sorteo extraordinario 3436: domingo 20/12 a las 21 hs';
detalleItem = 'Números: ' + numerosTxt + '\n' + q6navModalidades + '\nSorteo extraordinario 3436: domingo 20/12 a las 21 hs';
} else {
resumen = (sel.length || tkAzar) ? [{ izq: otro.nombre, der: otroPrecio ? fmt(otroPrecio) : 'Consultá' }] : [];
detalle = (sel.length || tkAzar) ? 'Números: ' + numerosTxt : '';
}
falta = otro.elige ? (numerosOk ? '' : 'Elegí hasta ' + otro.elige + ' números o tocá "Jugar al azar".') : (sel.length < otro.cant ? ('Te ' + (otro.cant - sel.length === 1 ? 'falta 1 número' : 'faltan ' + (otro.cant - sel.length) + ' números') + '.') : '');
if (!falta && otro.plus && plusSel === null) { falta = 'Elegí el Número Plus (del 0 al 9).'; }
}
// Aviso de "Repetir en…": la instrucción de completar desaparece apenas la jugada está completa.
const avR = (modo === 'otros' && st.avisoRepetir && typeof st.avisoRepetir === 'object') ? st.avisoRepetir : null;
const numerosCompletos = otro.elige ? (sel.length > 0 || tkAzar) : sel.length === otro.cant;
const avisoRepetirTxt = avR ? [avR.fijos, numerosCompletos ? '' : avR.completar, plusSel === null ? avR.plus : ''].filter((t) => t).join(' ') : '';
// ===== CARRITO: varias jugadas en un solo envío =====
const faltaItem = falta;
const carrito = Array.isArray(st.carrito) ? st.carrito : [];
const guardarCarrito = (c, extra) => {
this.setState(Object.assign({ carrito: c }, extra || {}));
try { localStorage.setItem('agenciajm-carrito', JSON.stringify(c)); } catch (e) {}
};
const ORDEN_JUEGO = ['quini6nav', 'gordo', 'quiniela', 'quini6', 'loto', 'telekino', 'brinco', 'loto5', 'quinielaplus'];
const agregarAlCarrito = () => {
if (faltaItem) { return; }
const id = Date.now() + '-' + Math.floor(Math.random() * 1e6);
const item = esGordo
? { id: id, juego: 'gordo', nombre: 'Gordo de Navidad', detalle: detalleItem, total: total, raw: { modo: 'gordo', gTipo: gTipo, gCant: gCant, gNum: gNum } }
: (esQuiniela
? { id: id, juego: 'quiniela', nombre: 'Quiniela', fecha: diaKey, lineas: validas.map((l) => ({ txt: l.txt, imp: l.impNum })), jugadas: jugadasOk.map((x) => ({ s: x.s, qs: x.qs.slice() })), total: total, raw: { modo: 'quiniela', lineas: lineasSt, quinielas: quinielasSel, sorteos: sorteosSel } }
: { id: id, juego: otro.id, nombre: otro.nombre, numeros: numerosTxtOtro, detalle: detalleItem || undefined, total: total, raw: { modo: 'otros', otro: otro.id, sel: sel.slice(), tkAzar: tkAzar, plus: plusSel, q6Sale: esQ6Nav ? q6Sale : undefined, q6Rev: esQ6Nav ? q6Rev : undefined } });
const limpio = esGordo ? { gNum: '', gCant: 1 } : (esQuiniela ? { lineas: [nuevaLinea()] } : { sel: [], tkAzar: false, plus: null });
guardarCarrito(carrito.concat([item]), Object.assign(limpio, { agregado: true, avisoRepetir: '' }));
};
const carritoItems = carrito.map((it, i) => ({ it: it, i: i })).sort((a, b) => (ORDEN_JUEGO.indexOf(a.it.juego) - ORDEN_JUEGO.indexOf(b.it.juego)) || (a.i - b.i)).map((x) => {
const it = x.it;
let detalleIt = '', error = '';
if (it.juego === 'quiniela') {
const js = Array.isArray(it.jugadas) ? it.jugadas : [];
const mult = js.reduce((a, j) => a + (j.qs || []).length, 0);
const fechaIt = typeof it.fecha === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(it.fecha) ? it.fecha : hoyKey;
detalleIt = 'Para ' + diaTexto(fechaIt) + '\n' + (it.lineas || []).map((l) => '• ' + l.txt + ' — ' + fmt(l.imp)).join('\n') + '\n' + js.map((j) => j.s + ': ' + (j.qs || []).join(', ')).join('\n') + (mult > 1 ? '\nCada jugada va en ' + mult + ' loterías (una por quiniela y sorteo).' : '');
const cerrado = js.find((j) => !abiertoEn(fechaIt, j.s));
if (fechaIt < hoyKey) { error = 'Esta jugada era para el ' + fechaCorta(fechaIt) + ' y ya pasó. Quitala o editala.'; }
else if (!haySorteos(fechaIt)) { error = 'El ' + fechaCorta(fechaIt) + ' no hay sorteos de Quiniela. Quitá esta jugada o editala.'; }
else if (cerrado) { error = 'El sorteo ' + cerrado.s + ' ya cerró. Quitá esta jugada o editala.'; }
} else {
detalleIt = typeof it.detalle === 'string' && it.detalle ? it.detalle : 'Números: ' + it.numeros;
if (it.juego === 'quini6nav' && !q6navAbierto) { error = 'El Quini 6 de Navidad ya cerró. Quitá esta jugada.'; }
if (it.juego === 'gordo' && !gordoAbierto) { error = 'El Gordo de Navidad ya cerró. Quitá esta jugada.'; }
}
return {
repetir: it.raw ? repetirEn(otros.find((o) => o.id === it.juego), it.raw.sel, true) : [],
titulo: it.nombre,
subtotalTexto: fmt(it.total),
total: Number(it.total) || 0,
detalle: detalleIt,
error: error,
tieneError: !!error,
borde: error ? '#9B1C1C' : '#E3D3A4',
bloque: String(it.nombre).toUpperCase() + '\n' + detalleIt + '\nSubtotal: ' + fmt(it.total),
quitarAria: 'Quitar ' + it.nombre + ' del carrito',
editarAria: 'Editar ' + it.nombre,
quitar: () => guardarCarrito(carrito.filter((c) => c.id !== it.id)),
editar: () => {
guardarCarrito(carrito.filter((c) => c.id !== it.id), Object.assign({}, it.raw || {}, { agregado: false }, it.juego === 'quiniela' ? { diaQ: it.fecha && it.fecha > hoyKey ? 'prox' : 'hoy' } : {}));
const el = document.getElementById('jugada');
if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}
};
});
const carritoTotal = carritoItems.reduce((a, x) => a + x.total, 0);
falta = !carritoItems.length ? 'Agregá al menos una jugada a tu carrito.' : (carritoItems.some((x) => x.tieneError) ? 'Hay una jugada con un sorteo cerrado: quitala o editala.' : '');
let faltaCampo = !carritoItems.length ? 'carrito' : (falta ? 'cerrado' : '');
if (!falta && !nombre.trim()) { falta = 'Poné tu nombre así identificamos tu jugada.'; faltaCampo = 'nombre'; }
const celular = st.celular || '';
const celDig = celular.replace(/\D/g, '').replace(/^0/, '');
if (!falta && !celDig) { falta = 'Poné tu celular así te mandamos la foto del ticket.'; faltaCampo = 'celular'; }
if (!falta && celDig.length !== 10) { falta = 'Revisá el celular: código de área y número, sin 0 ni 15 (10 números).'; faltaCampo = 'celular'; }
if (!falta && !mayor) { falta = 'Confirmá que sos mayor de 18 años.'; faltaCampo = 'mayor'; }
// Botón de WhatsApp siempre verde: si falta algo, al tocarlo lleva al primer dato que falta y lo marca en rojo.
const marcado = st.marcarFalta && st.marcarFalta === faltaCampo ? faltaCampo : '';
const irAlFaltante = () => {
this.setState({ marcarFalta: faltaCampo, avisoVacio: faltaCampo === 'carrito' });
const destino = { carrito: 'jugada', cerrado: 'carrito', nombre: 'jm-nombre', celular: 'jm-celular', mayor: 'jm-mayor' }[faltaCampo];
setTimeout(() => {
const el = destino ? document.getElementById(destino) : null;
if (!el) { return; }
el.scrollIntoView({ block: faltaCampo === 'carrito' || faltaCampo === 'cerrado' ? 'start' : 'center' });
if (el.focus && /^jm-/.test(destino)) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
}, 30);
};
msg = 'Hola! Quiero hacer esta jugada:\n\n' + carritoItems.map((x) => x.bloque).join('\n\n') + '\n\nTOTAL: ' + fmt(carritoTotal) + '\nNombre: ' + nombre.trim() + '\nCelular: ' + celDig + '\nEspero que me confirmen el total para transferir.' + '\n\nIMPORTANTE: ' + AVISO_COMPROBANTE.principal + '\n' + AVISO_COMPROBANTE.apoyo;
// ===== CARRITO (fin) =====
const ext = this.extractos();
const cab = (typeof this.cabezas === 'function' ? this.cabezas() : null) || {};
const OTRAS_LOTERIAS = ['Ciudad', 'Santa Fe', 'Córdoba', 'Entre Ríos', 'Montevideo'];
const anteriorKey = Object.keys(ext).filter((k) => k < hoyKey).sort().pop() || null;
const SORTEOS = [{ nombre: 'Previa', largo: 'La Previa', hora: '10:15', min: 615 }, { nombre: 'Primera', largo: 'Primera', hora: '12:00', min: 720 }, { nombre: 'Matutina', largo: 'Matutina', hora: '15:00', min: 900 }, { nombre: 'Vespertina', largo: 'Vespertina', hora: '18:00', min: 1080 }, { nombre: 'Nocturna', largo: 'Nocturna', hora: '21:00', min: 1260 }];
const resTab = st.resTab || (hoySortea || !anteriorKey ? 'hoy' : 'anterior');
const verKey = resTab === 'anterior' && anteriorKey ? anteriorKey : hoyKey;
const esHoy = verKey === hoyKey;
const datosDia = ext[verKey] || {};
const estado = (so) => {
const d = datosDia[so.nombre];
if (d) { return 'listo'; }
if (!esHoy) { return 'sin'; }
if (minAhora < so.min) { return 'futuro'; }
if (minAhora < so.min + 45) { return 'vivo'; }
return 'camino';
};
const resDias = [{ id: 'hoy', label: 'Hoy · ' + fechaCorta(hoyKey) }].concat(anteriorKey ? [{ id: 'anterior', label: 'Anterior · ' + fechaCorta(anteriorKey) }] : []).map((d) => {
const on = (d.id === 'anterior' ? !esHoy : esHoy);
return { label: d.label, on: on, bg: on ? primaryColor : '#FFFFFF', fg: on ? '#FFFFFF' : primaryColor, pick: () => this.setState({ resTab: d.id }) };
});
const resCartas = SORTEOS.map((so) => {
const e = estado(so);
const d = datosDia[so.nombre];
const nums = e === 'listo' && Array.isArray(d) ? d : [];
const vivo = e === 'vivo';
const cabDia = cab[verKey] || {};
const otras = OTRAS_LOTERIAS.map((l) => ({ nombre: l, num: cabDia[l] && /^\d{4}$/.test(cabDia[l][so.nombre]) ? cabDia[l][so.nombre] : '' })).filter((x) => x.num);
return {
nombre: so.largo, hora: so.hora,
otras: otras,
tieneOtras: otras.length > 0,
tieneNums: nums.length > 0,
cabeza: nums[0] || '',
resto: nums.slice(1).map((n, i) => ({ pos: i + 2, num: n })),
esVivo: vivo,
esGris: !nums.length && !vivo,
aviso: e === 'futuro' ? ('Sortea a las ' + so.hora + ' hs.') : (e === 'camino' ? 'Ya se sorteó. Los números aparecen apenas los publique la Lotería.' : 'Sin datos de este sorteo.'),
fondo: nums.length || vivo ? '#FFFFFF' : 'transparent',
trazo: nums.length || vivo ? 'solid' : 'dashed',
borde: vivo ? '#9B1C1C' : (nums.length ? '#1F5135' : '#9AA59E')
};
});
const resSinSorteo = esHoy && !hoySortea;
const resHayOtras = resCartas.some((c) => c.tieneOtras);
const irAJugada = (cambios) => {
this.setState(Object.assign({ agregado: false }, cambios));
setTimeout(() => { const el = document.getElementById('jugada'); if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }, 30);
};
return {
...GUIR_VALORES,
avisoComprobante: AVISO_COMPROBANTE,
navidadVigente: gordoVigente,
navidadFaltan: faltanPara('2026-12-23'),
gordoAbierto: gordoAbierto,
gordoCerrado: !gordoAbierto,
jugarGordo: (e) => { if (e && e.preventDefault) { e.preventDefault(); } irAJugada({ modo: 'gordo' }); },
q6navVigente: q6navVigente,
q6navFaltan: faltanPara('2026-12-20'),
q6navAbierto: q6navAbierto,
q6navCerrado: !q6navAbierto,
jugarQ6nav: (e) => { if (e && e.preventDefault) { e.preventDefault(); } irAJugada(otro.id === 'quini6nav' && modo === 'otros' ? { modo: 'otros' } : { modo: 'otros', otro: 'quini6nav', sel: [], tkAzar: false, plus: null, avisoRepetir: '' }); },
esQ6Nav: esQ6Nav,
q6Sale: q6Sale,
q6Rev: q6Rev,
toggleQ6Sale: () => this.setState(q6Sale ? { q6Sale: false } : { q6Sale: true, q6Rev: true }),
toggleQ6Rev: () => this.setState(q6Rev ? { q6Rev: false, q6Sale: false } : { q6Rev: true }),
q6navPrecioTexto: fmt(q6navPrecio),
q6navSinSale: !q6Sale,
esGordo: esGordo,
gordoTipos: gordoTipos,
gordoHayTipo: !!gTipo,
gordoCant: gCant,
gordoCantTxt: gTipo === 'entero' ? (gCant === 1 ? 'billete entero' : 'billetes enteros') : (gCant === 1 ? 'fracción' : 'fracciones'),
gordoMenos: () => this.setState({ gCant: Math.max(1, gCant - 1) }),
gordoMas: () => this.setState({ gCant: Math.min(gTipo ? GORDO_MAX[gTipo] : 9, gCant + 1) }),
gordoPuedeMenos: gCant > 1,
gordoPuedeMas: gCant < (gTipo ? GORDO_MAX[gTipo] : 9),
gordoMenosColor: gCant > 1 ? primaryColor : '#9AA59E',
gordoMasColor: gCant < (gTipo ? GORDO_MAX[gTipo] : 9) ? primaryColor : '#9AA59E',
gordoCantAyuda: gTipo === 'fraccion' ? 'Hasta 9 fracciones del mismo número. Si querés las 10, elegí el billete entero.' : 'Hasta 5 billetes. Si querés más, escribinos.',
gordoNum: gNum,
setGordoNum: (e) => this.setState({ gNum: e.target.value.replace(/\D/g, '').slice(0, 5) }),
primary: this.props.primary ?? '#1F5135',
cartelA: (this.props.cartel ?? 'B') === 'A',
cartelB: (this.props.cartel ?? 'B') !== 'A',
palpito: palpito,
historiaAbierta: historiaAbierta,
historiaAccion: historiaAbierta ? 'Cerrar' : 'Leer',
chevronRot: historiaAbierta ? 'rotate(180deg)' : 'rotate(0deg)',
toggleHistoria: () => this.setState({ historia: !historiaAbierta }),
suenosAbierta: suenosAbierta,
suenosAccion: suenosAbierta ? 'Cerrar' : 'Abrir',
suenosRot: suenosAbierta ? 'rotate(180deg)' : 'rotate(0deg)',
toggleSuenos: () => this.setState({ suenos: !suenosAbierta }),
formasAbierta: formasAbierta,
formasAccion: formasAbierta ? 'Cerrar' : 'Ver',
formasRot: formasAbierta ? 'rotate(180deg)' : 'rotate(0deg)',
toggleFormas: () => this.setState({ formas: !formasAbierta }),
juegos: juegos,
resDias: resDias,
resFecha: fechaLarga(verKey),
resHayVivo: esHoy && hoySortea && SORTEOS.some((so) => estado(so) === 'vivo'),
resSinSorteo: resSinSorteo,
resConSorteo: !resSinSorteo,
resAnteriorLabel: anteriorKey ? 'Anterior · ' + fechaCorta(anteriorKey) : 'Anterior',
resCartas: resCartas,
resHayOtras: resHayOtras,
modos: modos,
esQuiniela: esQuiniela,
esOtros: modo === 'otros',
lineas: lineas,
puedeAgregar: lineasSt.length < 8,
agregarLinea: () => this.setState({ lineas: lineasSt.concat([nuevaLinea()]) }),
sorteosChips: sorteosChips,
diasChips: diasChips,
sorteosAyuda: diaQ === 'prox' ? ('Tu jugada queda para ' + diaTexto(proxKey) + '. La podés mandar ahora o dejarla en el carrito y mandarla antes del cierre.') : 'Por la web, cada sorteo cierra media hora antes. Los que ya cerraron no se pueden elegir.',
quinielasChips: quinielasChips,
otrosChips: otrosChips,
otroConsigna: otro.elige ? ('Elegí hasta ' + otro.elige + ' números del ' + dos(otro.min) + ' al ' + dos(otro.max) + ' o jugá al azar') : ('Elegí ' + otro.cant + ' números del ' + dos(otro.min) + ' al ' + dos(otro.max)),
otroContador: tkAzar ? 'Al azar' : (sel.length + ' de ' + limiteSel),
azarTexto: otro.elige ? 'Jugar al azar' : 'Completar al azar',
bolillas: bolillas,
alAzar: alAzar,
borrarBolillas: () => this.setState({ sel: [], tkAzar: false, plus: null, avisoRepetir: '' }),
avisoRepetir: avisoRepetirTxt,
hayAvisoRepetir: !!avisoRepetirTxt,
irAlFaltante: irAlFaltante,
marcaNombre: marcado === 'nombre' ? 'true' : 'false',
marcaCelular: marcado === 'celular' ? 'true' : 'false',
marcaMayor: marcado === 'mayor' ? 'true' : 'false',
bordeNombre: marcado === 'nombre' ? '3px solid #9B1C1C' : '2px solid #C9B98F',
bordeCelular: marcado === 'celular' ? '3px solid #9B1C1C' : '2px solid #C9B98F',
bordeMayor: marcado === 'mayor' ? '3px solid #9B1C1C' : '2px solid transparent',
mostrarAvisoVacio: !!st.avisoVacio && carritoItems.length === 0,
tienePlus: !!otro.plus,
plusAzar: plusAzar,
repetirActual: faltaItem ? [] : repetirEn(otro, sel, false),
plusChips: plusChips,
plusTexto: plusSel === null ? 'Sin elegir' : 'Plus: ' + plusSel,
listoItem: !faltaItem,
noListoItem: !!faltaItem,
faltaItem: faltaItem,
agregarAlCarrito: agregarAlCarrito,
agregadoAviso: !!st.agregado && !!faltaItem && carrito.length > 0,
pendienteSinAgregar: !faltaItem,
carritoItems: carritoItems,
carritoVacio: carritoItems.length === 0,
carritoTotalTexto: fmt(carritoTotal),
carritoCuenta: carritoItems.length + (carritoItems.length === 1 ? ' jugada' : ' jugadas'),
barraVisible: carritoItems.length > 0 && !st.carritoEnVista,
boletaJuego: boletaJuego,
resumen: resumen,
resumenVacio: resumen.length === 0,
resumenVacioTxt: esGordo ? 'Todavía no elegiste entero o fracción.' : 'Todavía no elegiste ningún número.',
detalle: detalle,
totalTexto: fmt(total),
nombre: nombre,
setNombre: (e) => this.setState({ nombre: e.target.value.replace(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]/g, '').replace(/\s{2,}/g, ' ').slice(0, 40) }),
copiarTexto: st.copiado === true ? '¡Alias copiado!' : (st.copiado === 'error' ? 'Mantené apretado el alias para copiarlo' : 'Copiar alias'),
copiarCbu: () => {
const ok = () => this.setState({ copiado: true });
const no = () => this.setState({ copiado: 'error' });
try { navigator.clipboard.writeText('Agencia.juan.molina').then(ok, no); } catch (e) { no(); }
},
celular: celular,
setCelular: (e) => this.setState({ celular: e.target.value.replace(/[^\d\s-]/g, '').slice(0, 16) }),
mayor: mayor,
toggleMayor: () => this.setState({ mayor: !mayor }),
listo: !falta,
noListo: !!falta,
falta: falta,
waUrl: 'https://wa.me/5492914357210?text=' + encodeURIComponent(msg),
jugarPalpito: () => {
const vacia = lineasSt.find((l) => !l.num);
const nuevas = vacia ? lineasSt.map((l) => l === vacia ? Object.assign({}, l, { num: palpito, ubic: '1' }) : l) : lineasSt.concat([nuevaLinea(palpito)]);
this.setState({ modo: 'quiniela', lineas: nuevas.slice(0, 8) });
},
busqueda: busqueda,
buscar: (e) => this.setState({ q: e.target.value }),
suenosLista: suenosLista,
sinResultados: suenosLista.length === 0,
resultadosTexto: q ? (suenosLista.length + (suenosLista.length === 1 ? ' resultado' : ' resultados')) : 'Los 100 números, del 00 al 99',
revelar: () => this.revelarPalpito(),
palOculto: palFase === 'oculto',
palGirando: palFase === 'girando',
palListo: palFase === 'listo',
palGiro: (this.state && this.state.palGiro) || '00',
palBoton: palFase === 'oculto' ? 'Descubrí tu pálpito' : (palFase === 'girando' ? 'Girando…' : 'Otro pálpito'),
palPie: palFase === 'oculto' ? 'Tocá y descubrilo' : (palFase === 'girando' ? 'SE VIENE…' : 'A LA CABEZA'),
palAria: palFase === 'listo' ? ('Tu pálpito es el ' + palpito + '. Tocá para pedir otro.') : 'Descubrí tu pálpito',
palClaseBola: palFase === 'oculto' ? 'pal-latido' : '',
palClaseAro: palFase === 'girando' ? 'pal-giro' : '',
chispas: [0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((a, i) => ({ rot: a + 'deg', delay: (i % 3) * 60 + 'ms', color: i % 2 ? '#F2C14E' : '#FFF4D6' }))
};
}
}

/* Resultados de la Quiniela: los actualiza solo el robot en data/extractos.json */
var EXTRACTOS_INICIALES = {"2026-12-16":{"Previa":["9362","6738","1747","5819","4976","5929","2134","1301","8585","9403","5401","0394","4834","5160","7571","9120","5687","5648","5258","9361"],"Primera":["4266","1090","5302","6046","9693","8900","8947","3031","2940","8420","2996","6193","8641","8457","4298","1327","1706","1299","8576","0373"],"Matutina":["5444","7624","2980","8637","6434","0911","7321","6274","2500","7358","6687","7485","0808","8921","1317","1451","8700","8822","1371","0296"],"Vespertina":["6591","2113","4806","3620","0016","4487","3257","5797","0291","7149","6337","2370","5931","6554","7253","8707","2937","3676","0211","1666"],"Nocturna":["2651","8083","1947","2920","4411","5431","6040","0450","8500","5129","5181","2774","8911","9445","3855","5508","5928","4640","0041","4494"]},"2026-12-17":{"Previa":["5306","6839","6334","8397","1432","9420","3370","4602","5476","3143","2778","7906","1332","5844","3206","8628","6647","2184","3356","1444"],"Primera":["9665","1950","4870","0529","4706","3782","6854","0775","8281","1925","4783","6600","8014","8629","7024","5395","3843","8572","1835","8092"],"Matutina":["6370","3631","4488","5319","8803","5435","2550","2431","8986","2621","5445","9924","8309","3976","5917","9644","2670","8276","6470","4782"],"Vespertina":["1120","9909","3856","8962","8821","2993","3028","4246","1131","4659","3396","3382","4725","2329","8093","4774","8828","8683","9659","7101"],"Nocturna":["7734","5863","5004","4431","9428","8575","0360","5029","4171","5762","1370","8852","6776","7236","7727","6455","5825","8484","1725","5842"]},"2026-12-18":{"Previa":["9835","0346","8886","9606","2937","1258","0927","0092","3147","0082","7902","2612","0631","5709","9730","4103","5127","1211","2809","8725"],"Primera":["7655","7634","0341","6185","6378","5113","9428","2367","2850","4120","6707","6879","1643","8670","8018","1605","5260","5925","0672","8647"],"Matutina":["1882","3743","9631","5227","0170","3967","6759","7354","4089","8573","8521","2774","9784","8177","3629","1553","3380","6600","5844","7445"],"Vespertina":["7565","7778","4641","3400","4644","5942","6486","9202","5416","0621","3347","5271","8149","0851","6710","3790","4981","9900","7000","1061"],"Nocturna":["7641","3879","1688","5757","8841","8706","8727","6398","3120","1090","4459","6985","5862","5622","2690","8226","7880","0342","8762","1684"]},"2026-12-19":{"Previa":["3069","8741","2402","7423","1625","5664","0098","4930","5945","2100","2066","3730","8528","0930","5930","8778","5647","0723","8072","8941"],"Primera":["5546","6429","6807","3605","4008","9028","5215","7325","5218","7904","3983","3274","5654","8861","1240","1700","5969","9499","4131","0020"],"Matutina":["5921","6350","8978","6601","4498","4333","8792","9588","0802","2493","4907","6880","5442","0663","0242","8342","9292","9050","9969","2652"],"Vespertina":["1994","1713","8350","0307","0448","5470","4667","7148","9010","6802","8491","5740","3797","8503","1834","2978","1020","8813","8327","3619"],"Nocturna":["6697","0051","5904","6432","8673","9349","8086","4096","2945","1806","7743","3064","0852","3699","0720","5031","3468","0766","1888","0454"]},"2026-12-21":{"Previa":["4093","7867","7707","5883","9051","4948","1643","8216","2445","0387","8350","8602","5061","1622","2843","7515","8428","5067","8610","3576"],"Primera":["0998","7763","3730","8053","5605","8338","4600","0432","8982","6321","8998","1668","8765","5619","0431","5647","5146","0323","1815","0446"],"Matutina":["2365","7995","5474","0957","8444","6577","3525","8543","2821","3670","7801","2589","9240","8731","8732","5667","8173","8758","5928","0521"],"Vespertina":["2365","7349","3304","1777","4331","8767","1064","4454","7763","8724","9673","0868","1490","8146","6456","4967","1616","8420","3511","4260"],"Nocturna":["8220","5653","7397","5842","8641","0681","1449","3901","8457","4303","4384","6404","8624","1636","5760","3628","8960","4173","3668","0356"]},"2026-12-22":{"Previa":["7728","7636","2661","8763","8611","3879","4003","3841","5909","8887","6774","9021","7863","6845","6600","4056","6721","6999","7808","5084"],"Primera":["5710","9332","4923","9198","6643","0317","6494","1812","9498","4938","1400","2704","4878","2391","1804","5816","1935","0342","5277","9948"],"Matutina":["1584","1240","0780","8897","1400","5986","0000","1339","4926","4190","4319","6909","9409","5129","1615","9821","5803","4761","4660","0605"],"Vespertina":["2936","2445","4294","5600","8481","7222","2397","4127","3020","4060","2687","9143","9006","8561","5861","8359","4536","9904","9351","5621"]},"2026-12-23":{"Previa":["5347","6667","9155","6694","5077","6525","3520","7927","8489","5078","2144","2807","3136","5308","1271","2862","4733","0286","1151","7278"],"Primera":["7765","2324","2417","5049","8542","2677","4842","0373","0051","3405","1415","8876","6945","1718","1051","2130","8951","3754","6447","9007"],"Matutina":["5748","2001","1407","7041","8033","0930","8458","6366","6738","1693","2950","2810","8461","5770","3111","8348","4312","8951","2760","8921"],"Vespertina":["7340","8711","7649","9414","3661","8671","5446","6420","8387","8923","1459","4743","8420","3721","5079","8701","5348","5846","7574","3047"]}};
Component.prototype.extractos = function () {
  return (this.state && this.state._ext) || EXTRACTOS_INICIALES;
};
/* Cabezas de las otras loterías (información): las actualiza el robot en data/cabezas.json */
var CABEZAS_INICIALES = {"2026-12-16":{"Ciudad":{"Previa":"1140","Primera":"1406","Matutina":"0178","Vespertina":"5800","Nocturna":"3329"},"Santa Fe":{"Previa":"1185","Primera":"2941","Matutina":"7491","Vespertina":"6790","Nocturna":"6631"},"Córdoba":{"Previa":"3462","Primera":"6460","Matutina":"1194","Vespertina":"1903","Nocturna":"0767"},"Entre Ríos":{"Previa":"8766","Primera":"7628","Matutina":"3609","Vespertina":"9417","Nocturna":"6432"},"Montevideo":{"Matutina":"0831","Nocturna":"3032"}},"2026-12-17":{"Ciudad":{"Previa":"6615","Primera":"0447","Matutina":"3187","Vespertina":"8403","Nocturna":"1395"},"Santa Fe":{"Previa":"1604","Primera":"5216","Matutina":"4231","Vespertina":"7588","Nocturna":"1196"},"Córdoba":{"Previa":"7527","Primera":"4210","Matutina":"3474","Vespertina":"6030","Nocturna":"4960"},"Entre Ríos":{"Previa":"0296","Primera":"5577","Matutina":"7953","Vespertina":"2408","Nocturna":"9593"},"Montevideo":{"Matutina":"3915","Nocturna":"1754"}},"2026-12-18":{"Ciudad":{"Previa":"6833","Primera":"6966","Matutina":"6039","Vespertina":"9196","Nocturna":"2770"},"Santa Fe":{"Previa":"3419","Primera":"1931","Matutina":"2198","Vespertina":"9335","Nocturna":"5815"},"Córdoba":{"Previa":"9286","Primera":"1897","Matutina":"5128","Vespertina":"6710","Nocturna":"1490"},"Entre Ríos":{"Previa":"6326","Primera":"5251","Matutina":"1102","Vespertina":"9534","Nocturna":"6351"},"Montevideo":{"Matutina":"6626","Nocturna":"2168"}},"2026-12-19":{"Ciudad":{"Previa":"5014","Primera":"9267","Matutina":"3348","Vespertina":"9937","Nocturna":"2265"},"Santa Fe":{"Previa":"4328","Primera":"6337","Matutina":"1838","Vespertina":"6764","Nocturna":"0599"},"Córdoba":{"Previa":"3414","Primera":"1800","Matutina":"7238","Vespertina":"8940","Nocturna":"6519"},"Entre Ríos":{"Previa":"4635","Primera":"8621","Matutina":"4253","Vespertina":"1921","Nocturna":"4456"},"Montevideo":{"Nocturna":"2856"}},"2026-12-21":{"Ciudad":{"Previa":"3630","Primera":"0475","Matutina":"0297","Vespertina":"6064","Nocturna":"2575"},"Santa Fe":{"Previa":"6585","Primera":"0531","Matutina":"9519","Vespertina":"1957","Nocturna":"6010"},"Córdoba":{"Previa":"5778","Primera":"9745","Matutina":"8981","Vespertina":"1315","Nocturna":"1864"},"Entre Ríos":{"Previa":"9335","Primera":"7429","Matutina":"2019","Vespertina":"1820","Nocturna":"1686"},"Montevideo":{"Matutina":"0371","Nocturna":"2409"}},"2026-12-22":{"Ciudad":{"Previa":"2724","Primera":"4470","Matutina":"8072","Vespertina":"2675","Nocturna":"6593"},"Santa Fe":{"Previa":"6701","Primera":"7620","Matutina":"4010","Vespertina":"3752","Nocturna":"0831"},"Córdoba":{"Previa":"2258","Primera":"5052","Matutina":"8582","Vespertina":"2810","Nocturna":"8498"},"Entre Ríos":{"Previa":"8617","Primera":"7629","Matutina":"5442","Vespertina":"5912","Nocturna":"7519"},"Montevideo":{"Matutina":"8261","Nocturna":"6212"}},"2026-12-23":{"Ciudad":{"Previa":"0406","Primera":"6807","Matutina":"2220","Vespertina":"4195","Nocturna":"9924"},"Santa Fe":{"Previa":"1209","Primera":"2895","Matutina":"2770","Vespertina":"7761","Nocturna":"9402"},"Córdoba":{"Previa":"4124","Primera":"8569","Matutina":"3380","Vespertina":"6150","Nocturna":"3767"},"Entre Ríos":{"Previa":"5509","Primera":"0945","Matutina":"6883","Vespertina":"5254","Nocturna":"4706"},"Montevideo":{"Matutina":"2496","Nocturna":"9686"}}};
Component.prototype.cabezas = function () {
  return (this.state && this.state._cab) || CABEZAS_INICIALES;
};
(function () {
  var montaje = Component.prototype.componentDidMount;
  var desmontaje = Component.prototype.componentWillUnmount;
  Component.prototype.componentDidMount = function () {
    if (montaje) montaje.call(this);
    var yo = this;
    function cargar() {
      fetch('data/extractos.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d) yo.setState({ _ext: d }); })
        .catch(function () {});
      fetch('data/cabezas.json?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { if (d) yo.setState({ _cab: d }); })
        .catch(function () {});
    }
    cargar();
    this._cargaExt = setInterval(cargar, 120000);
    this._alVolver = function () { if (!document.hidden) cargar(); };
    document.addEventListener('visibilitychange', this._alVolver);
  };
  Component.prototype.componentWillUnmount = function () {
    if (desmontaje) desmontaje.call(this);
    clearInterval(this._cargaExt);
    document.removeEventListener('visibilitychange', this._alVolver);
  };
})();

MotorJM.montar(Component);
