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
const juegos = [
{ id: 'quiniela', nombre: 'Quiniela', alt: 'Logo de Quiniela Provincia', logo: 'img/quiniela.png', precio: 'Mínimo $100', desc: 'Elegís un número de una a cuatro cifras y en qué ubicación lo jugás. No tiene tope, y el premio lo cobrás acá, sea el monto que sea.' },
{ id: 'quinielaplus', nombre: 'Quiniela Plus', alt: 'Logo de Quiniela Plus', logo: 'img/quiniela-plus.png', precio: '$1.000', desc: 'Elegís 8 números del 00 al 99 y con la misma jugada participás en Plus, Súper Plus y Chance Plus. Sale con la Nocturna.' },
{ id: 'quini6', nombre: 'Quini 6', alt: 'Logo de Quini 6', logo: 'img/quini6.png', precio: '$4.000', desc: 'Elegís 6 números del 00 al 45 y participás en cuatro modalidades. Sortea miércoles y domingos.' },
{ id: 'telekino', nombre: 'Telekino', alt: 'Logo de Telekino', logo: 'img/telekino.png', precio: '$3.000', desc: 'Elegís hasta 3 números del 1 al 25 y el resto sale al azar, o lo jugás todo al azar. Sortea los domingos.' },
{ id: 'loto', nombre: 'Loto Plus', alt: 'Logo de Loto Plus', logo: 'img/loto-plus.png', precio: '$4.000', desc: 'Elegís 6 números y además se sortea un Número Plus: si lo acertás, triplica el monto de tu premio. Sortea miércoles y sábados.' },
{ id: 'loto5', nombre: 'Loto 5', alt: 'Logo de Loto 5 Plus', logo: 'img/loto5.png', precio: '$1.000', desc: 'Elegís 5 números del 0 al 36 y salen con ruleta. Un sorteo por semana.' },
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
const modo = st.modo || 'quiniela';
const modos = [{ id: 'quiniela', label: 'Quiniela' }, { id: 'otros', label: 'Quini 6, Loto y otros' }].map((m) => Object.assign({}, m, chip(modo === m.id), {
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
const hoySortea = diaSemana(hoyKey) !== 0;
const chipOff = (label) => ({ label: label, on: false, off: true, cursor: 'not-allowed', bg: '#ECEEE7', fg: '#4A5650', borde: '#DDE2DA', toggle: () => {} });
// Cierre de apuestas: 15 minutos antes de cada sorteo (minutos desde las 00:00).
const CIERRES = { 'La Previa': 600, 'Primera': 705, 'Matutina': 885, 'Vespertina': 1065, 'Nocturna': 1245 };
const sorteosNom = ['La Previa', 'Primera', 'Matutina', 'Vespertina', 'Nocturna'];
const sorteoAbierto = (n) => hoySortea && minAhora < CIERRES[n];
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
const otros = [
// repite: los juegos con la misma marca usan la misma cantidad y rango de números, y se pueden "repetir" entre sí.
{ id: 'quini6', nombre: 'Quini 6', cant: 6, min: 0, max: 45, repite: 'seis-00-45' },
{ id: 'loto', nombre: 'Loto Plus', cant: 6, min: 0, max: 45, plus: true, repite: 'seis-00-45' },
{ id: 'telekino', nombre: 'Telekino', cant: 15, elige: 3, min: 1, max: 25 },
{ id: 'brinco', nombre: 'Brinco', cant: 6, min: 0, max: 39 },
{ id: 'loto5', nombre: 'Loto 5', cant: 5, min: 0, max: 36 },
{ id: 'quinielaplus', nombre: 'Quiniela Plus', cant: 8, min: 0, max: 99 }
];
const otroId = st.otro || 'quini6';
const otro = otros.find((o) => o.id === otroId) || otros[0];
const otroPrecio = precioDe(otro.id);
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
const validas = lineas.filter((l) => l.valida);
const nombre = st.nombre || '';
const mayor = !!st.mayor;
let resumen, detalle, total, falta, boletaJuego, msg, numerosTxtOtro = '';
if (esQuiniela) {
boletaJuego = 'Quiniela';
// Cada número se juega una vez por cada par sorteo + quiniela que realmente sortea.
const mult = jugadasOk.reduce((a, x) => a + x.qs.length, 0);
total = validas.reduce((a, l) => a + l.impNum, 0) * mult;
resumen = validas.map((l) => ({ izq: l.txt, der: fmt(l.impNum) }));
const porSorteo = jugadasOk.map((x) => x.s + ': ' + x.qs.join(', ')).join('\n');
detalle = jugadasOk.length ? (porSorteo + (mult > 1 && validas.length ? '\nCada jugada va en ' + mult + ' loterías (una por quiniela y sorteo).' : '')) : ((sorteosSel.length ? '' : 'Sin sorteo elegido\n') + (quinielasSel.length ? '' : 'Sin quiniela elegida'));
falta = !hoySortea ? 'Los domingos no hay sorteos de Quiniela.' : (!sorteosAbiertos.length ? 'Ya cerraron todos los sorteos de hoy. Mañana podés mandar tu jugada.' : (!validas.length ? 'Cargá al menos un número con su importe.' : (!quinielasSel.length ? 'Elegí al menos una quiniela.' : (!sorteosSel.length ? 'Elegí al menos un sorteo.' : (sorteoVacio ? ('En ' + sorteoVacio.s + ' no sortea ninguna de las quinielas que elegiste. Sacá ese sorteo o sumá otra quiniela.') : '')))));
} else {
boletaJuego = otro.nombre;
// Telekino: hasta 3 números elegidos (el resto lo completa la terminal) o todo al azar.
const numerosOk = otro.elige ? (sel.length > 0 || tkAzar) : sel.length === otro.cant;
const otroCompleto = numerosOk && (!otro.plus || plusSel !== null);
const numerosTxt = (tkAzar ? 'al azar' : (selOrden.map(dos).join(' - ') + (otro.elige ? ' (el resto, al azar)' : ''))) + (otro.plus && plusSel !== null ? ' · Número Plus: ' + plusSel : '');
numerosTxtOtro = numerosTxt;
total = otroCompleto ? otroPrecio : 0;
resumen = (sel.length || tkAzar) ? [{ izq: otro.nombre, der: otroPrecio ? fmt(otroPrecio) : 'Consultá' }] : [];
detalle = (sel.length || tkAzar) ? 'Números: ' + numerosTxt : '';
falta = otro.elige ? (numerosOk ? '' : 'Elegí hasta ' + otro.elige + ' números o tocá "Jugar al azar".') : (sel.length < otro.cant ? ('Te ' + (otro.cant - sel.length === 1 ? 'falta 1 número' : 'faltan ' + (otro.cant - sel.length) + ' números') + '.') : '');
if (!falta && otro.plus && plusSel === null) { falta = 'Elegí el Número Plus (del 0 al 9).'; }
}
// Aviso de "Repetir en…": la instrucción de completar desaparece apenas la jugada está completa.
const avR = (!esQuiniela && st.avisoRepetir && typeof st.avisoRepetir === 'object') ? st.avisoRepetir : null;
const numerosCompletos = otro.elige ? (sel.length > 0 || tkAzar) : sel.length === otro.cant;
const avisoRepetirTxt = avR ? [avR.fijos, numerosCompletos ? '' : avR.completar, plusSel === null ? avR.plus : ''].filter((t) => t).join(' ') : '';
// ===== CARRITO: varias jugadas en un solo envío =====
const faltaItem = falta;
const carrito = Array.isArray(st.carrito) ? st.carrito : [];
const guardarCarrito = (c, extra) => {
this.setState(Object.assign({ carrito: c }, extra || {}));
try { localStorage.setItem('agenciajm-carrito', JSON.stringify(c)); } catch (e) {}
};
const ORDEN_JUEGO = ['quiniela', 'quini6', 'loto', 'telekino', 'brinco', 'loto5', 'quinielaplus'];
const agregarAlCarrito = () => {
if (faltaItem) { return; }
const id = Date.now() + '-' + Math.floor(Math.random() * 1e6);
const item = esQuiniela
? { id: id, juego: 'quiniela', nombre: 'Quiniela', lineas: validas.map((l) => ({ txt: l.txt, imp: l.impNum })), jugadas: jugadasOk.map((x) => ({ s: x.s, qs: x.qs.slice() })), total: total, raw: { modo: 'quiniela', lineas: lineasSt, quinielas: quinielasSel, sorteos: sorteosSel } }
: { id: id, juego: otro.id, nombre: otro.nombre, numeros: numerosTxtOtro, total: total, raw: { modo: 'otros', otro: otro.id, sel: sel.slice(), tkAzar: tkAzar, plus: plusSel } };
const limpio = esQuiniela ? { lineas: [nuevaLinea()] } : { sel: [], tkAzar: false, plus: null };
guardarCarrito(carrito.concat([item]), Object.assign(limpio, { agregado: true, avisoRepetir: '' }));
};
const carritoItems = carrito.map((it, i) => ({ it: it, i: i })).sort((a, b) => (ORDEN_JUEGO.indexOf(a.it.juego) - ORDEN_JUEGO.indexOf(b.it.juego)) || (a.i - b.i)).map((x) => {
const it = x.it;
let detalleIt = '', error = '';
if (it.juego === 'quiniela') {
const js = Array.isArray(it.jugadas) ? it.jugadas : [];
const mult = js.reduce((a, j) => a + (j.qs || []).length, 0);
detalleIt = (it.lineas || []).map((l) => '• ' + l.txt + ' — ' + fmt(l.imp)).join('\n') + '\n' + js.map((j) => j.s + ': ' + (j.qs || []).join(', ')).join('\n') + (mult > 1 ? '\nCada jugada va en ' + mult + ' loterías (una por quiniela y sorteo).' : '');
const cerrado = js.find((j) => !sorteoAbierto(j.s));
if (!hoySortea) { error = 'Hoy es domingo: no hay sorteos de Quiniela. Quitá esta jugada.'; }
else if (cerrado) { error = 'El sorteo ' + cerrado.s + ' ya cerró. Quitá esta jugada o editala.'; }
} else {
detalleIt = 'Números: ' + it.numeros;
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
guardarCarrito(carrito.filter((c) => c.id !== it.id), Object.assign({}, it.raw || {}, { agregado: false }));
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
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fechaLarga = (k) => { const d = diaSemana(k); const p = k.split('-'); const t = DIAS[d] + ' ' + parseInt(p[2], 10) + ' de ' + MESES[parseInt(p[1], 10) - 1]; return t.charAt(0).toUpperCase() + t.slice(1); };
const fechaCorta = (k) => { const p = k.split('-'); return DIAS[diaSemana(k)] + ' ' + parseInt(p[2], 10) + '/' + parseInt(p[1], 10); };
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
return {
nombre: so.largo, hora: so.hora,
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
const ahoraNav = Date.now();
const diasNav = Math.ceil((new Date('2026-12-23T00:00:00-03:00').getTime() - ahoraNav) / 86400000);
return {
...GUIR_VALORES,
avisoComprobante: AVISO_COMPROBANTE,
navidadVigente: ahoraNav < new Date('2026-12-23T21:00:00-03:00').getTime(),
navidadFaltan: diasNav > 1 ? ('Faltan ' + diasNav + ' días') : (diasNav === 1 ? 'Falta 1 día' : '¡Es hoy a las 21!'),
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
modos: modos,
esQuiniela: esQuiniela,
esOtros: !esQuiniela,
lineas: lineas,
puedeAgregar: lineasSt.length < 8,
agregarLinea: () => this.setState({ lineas: lineasSt.concat([nuevaLinea()]) }),
sorteosChips: sorteosChips,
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
repetirActual: repetirEn(otro, sel, false),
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
var EXTRACTOS_INICIALES = {"2026-11-28":{"Previa":["4254","8265","3070","1499","9597","8523","2256","2680","3119","0837","5510","5564","2239","8065","6143","6131","7180","1191","3089","3201"],"Primera":["4214","2125","7097","6838","6692","0370","4211","0870","1714","6190","2828","6937","9507","7425","1160","7059","2191","3481","0331","6995"],"Matutina":["2490","1166","9293","7363","5491","8358","6247","6714","4915","9650","6184","3146","8517","8762","9237","9398","8129","5041","6450","8692"],"Vespertina":["6300","6357","5689","4938","9850","7468","1671","3400","7977","8231","7719","7898","0043","2153","6094","8337","1467","8771","8097","8163"],"Nocturna":["8513","9804","6466","1123","3574","4210","0797","5498","8670","2430","8778","6063","7368","4159","7664","4643","7536","9850","2004","2134"]},"2026-11-30":{"Previa":["8712","9238","7491","4862","2079","3644","3654","7530","1265","4733","9881","4287","3987","5566","4377","6084","5605","8611","2873","9831"],"Primera":["0628","5426","0824","0471","1331","4176","5662","6624","3248","2836","3406","7139","9690","1543","3158","5134","6847","6496","4769","8522"],"Matutina":["2182","8983","4844","5811","8402","6164","5748","3334","4110","8904","8483","5610","0807","9508","4295","0706","0353","2858","9156","8112"],"Vespertina":["9982","1127","7784","5760","5449","9892","2610","8684","5094","9209","5724","4672","8220","0470","8407","3866","6770","1417","1558","8880"]},"2026-12-01":{"Previa":["8347","6232","7518","8317","8930","2507","6569","1372","5610","7015","0534","9732","2823","5573","5645","3330","2683","8064","2966","0787"],"Primera":["7033","9277","0077","6454","3723","7606","1610","9721","9687","0618","4686","7692","8435","8939","7919","4738","0957","3417","0663","5105"],"Matutina":["5482","3499","5408","8442","4619","1473","4897","2943","6479","9385","8795","8952","0914","4722","0925","4798","9930","0640","7014","0669"],"Vespertina":["8488","5456","0279","4896","9757","8997","8432","0103","8404","9686","0306","2057","6142","0845","8134","6033","6382","5520","8678","5857"],"Nocturna":["0239","3784","5656","4161","5116","8400","0673","1183","0917","8017","4418","5903","5803","8430","0967","1461","9463","8973","7615","8530"]},"2026-12-02":{"Previa":["9279","0885","8666","0661","5926","0305","1000","7014","3646","2766","2687","5809","5255","2725","1939","3450","3577","4467","4153","9301"],"Primera":["9979","9311","8511","2400","5427","6904","0000","3303","9605","6836","3182","1075","5048","6602","3814","1570","0289","1493","0805","1418"],"Matutina":["8885","8414","8616","9650","2300","5371","0875","0900","2443","0123","6680","8181","8836","4611","9426","7714","0067","5446","7677","8307"],"Vespertina":["3183","6644","8644","6490","9874","1404","3250","8902","8709","7767","6572","2509","8572","9607","9470","2409","7612","7920","8877","1454"],"Nocturna":["8443","4633","5540","1739","9360","9437","8745","8710","5519","0310","4630","6482","7000","0931","8678","2640","8554","7512","4938","4097"]},"2026-12-03":{"Previa":["9678","6895","1492","5904","1018","5337","3303","9989","1148","5602","0252","8963","8777","5678","8983","0782","8177","5305","8659","8636"],"Primera":["6660","3402","8873","2616","5634","2740","8091","8802","8089","2644","3659","6815","3918","2779","8434","4303","3200","0718","3385","5937"],"Matutina":["5948","2847","0762","9706","6678","8941","1418","0629","9772","7747","8301","6959","6165","4800","1363","6837","7814","4390","9604","5776"],"Vespertina":["0131","7504","5572","3177","5940","5372","7850","2024","7045","4846","5914","2788","2794","3463","9612","9404","5245","8858","0160","3475"],"Nocturna":["4700","0737","6310","3328","5571","1189","5554","4750","7665","8681","8864","9746","2242","6414","5101","7617","3473","4341","0466","8415"]},"2026-12-04":{"Previa":["4034","4493","6833","1532","8965","6608","7030","1932","3984","0471","8994","4631","0444","8974","0410","5495","9475","5458","8914","2634"],"Primera":["8418","0807","1958","0361","4476","0938","3629","5472","2212","8004","4610","4821","4568","6006","1557","4297","4309","5962","9779","2760"],"Matutina":["2941","0393","2909","8441","6815","5929","3917","1348","8114","5628","5422","0672","4779","1414","2398","8309","8173","6142","2706","4365"],"Vespertina":["4814","3581","8730","6388","8410","0230","4335","7608","1162","3354","1188","8403","6460","0074","0584","7472","6795","7875","6707","1752"],"Nocturna":["3414","1300","7785","4848","6012","5791","7312","5997","8819","7833","9395","9378","0849","2092","5318","4907","3495","8762","5645","6944"]},"2026-12-05":{"Previa":["1089","0362","1581","1668","7414","6407","7434","8789","8007","9995","8745","6926","4259","5389","7605","9004","6942","0863","0906","4297"],"Primera":["6410","6337","2373","8639","0799","4950","5302","9898","3519","9759","8496","0857","8914","0739","0197","2411","6519","8744","0560","0348"],"Matutina":["9485","0674","0622","8280","5442","8609","8810","1376","0607","4510","5805","1369","0129","9348","2009","6287","1484","1796","5378","9548"],"Vespertina":["8164","0004","6700","4929","5943","5786","4948","5109","5914","9874","4668","9800","9316","1344","5990","2737","1608","5312","8981","4219"],"Nocturna":["3747","8411","6986","3476","6833","5813","6745","0941","3411","1001","5830","8978","2301","8875","4775","9817","7890","5697","4997","3348"]}};
Component.prototype.extractos = function () {
  return (this.state && this.state._ext) || EXTRACTOS_INICIALES;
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
