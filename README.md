# Agencia Oficial Juan Molina

Página web de la Agencia Oficial Juan Molina (Lotería de la Provincia, legajo 723484),
Juan Molina 256, Bahía Blanca. Se publica en **https://agenciajmoficial.com.ar** (cuando el dominio esté delegado; mientras tanto en agencia723484.github.io/Agenciajmoficial).

## Cómo está armada

- `fuente/Main.dc.html`: el diseño original de la página.
- `scripts/construir.py`: arma `index.html` y `app.js` a partir del diseño.
- `src/motor.js` + `vendor/preact.min.umd.js`: dibujan la página en el navegador.
- `img/`: logos y fotos.
- `data/extractos.json`: resultados de la Quiniela de la Provincia (últimos 7 días).

## Resultados automáticos

El robot `.github/workflows/resultados.yml` corre de lunes a sábado. Una vez en marcha se queda
vigilando de 9 a 23 hs: cada 5 minutos lee el extracto oficial en loteria.gba.gob.ar y publica los
números nuevos. La página los vuelve a pedir cada 2 minutos.

Además repasa los días anteriores con los extractos oficiales en PDF (`scripts/completar_oficiales.py`)
y completa o corrige lo que haya faltado. Si los datos quedan atrasados, la corrida termina en rojo y
GitHub avisa por correo.

Los precios no los carga ningún robot: están en `fuente/Main.dc.html` (lista `juegos`).

El saludo de Año Nuevo y los fuegos (`src/fuegos.js`) se van solos en la fecha `FIESTA_HASTA`.

**Plan B:** si algún día el robot no lee bien, en GitHub entrá a
*Actions → Cargar un sorteo a mano → Run workflow*, elegí el sorteo y pegá los 20 números.
