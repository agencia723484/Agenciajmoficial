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

El robot `.github/workflows/resultados.yml` arranca varias veces por día y queda leyendo cada
5 minutos (`scripts/robot.py`) hasta tener todos los números. La página los vuelve a pedir cada 2 minutos.

- `actualizar_extractos.py`: los 20 números de la Provincia, de loteria.gba.gob.ar.
- `actualizar_cabezas.py`: las cabezas de las otras loterías durante el día, de numerosconsuerte.com.ar.
- `completar_oficial.py`: con los PDF oficiales de la Lotería completa y corrige los días anteriores.

Si algo no se pudo leer, la corrida queda en rojo en la pestaña *Actions*.
Para probarlo sin publicar: *Actions → Actualizar resultados → Run workflow* con "Solo probar" marcado.
Los precios de los juegos no los carga ningún robot: están en `fuente/Main.dc.html` (buscar `const juegos`).

**Plan B:** si algún día el robot no lee bien, en GitHub entrá a
*Actions → Cargar un sorteo a mano → Run workflow*, elegí el sorteo y pegá los 20 números.

## Año nuevo

El cartel "¡Feliz 2027!" y los fuegos se van solos el 1/2/2027 a las 00:00 (`FIESTA_HASTA` en `fuente/Main.dc.html`).
Los días con menos sorteos (24 y 31 de diciembre) se cargan en `DIAS_CORTOS` y los feriados en `SIN_SORTEOS`, en el mismo archivo.
