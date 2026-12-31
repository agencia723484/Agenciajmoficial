# Reglas para trabajar en este sitio

Pedidas por el dueño de la agencia. Valen para cualquier cambio.

1. **Cuidar los detalles.** Antes de dar algo por terminado, revisar toda la página, no solo lo que se tocó: años y fechas, textos cortados, carteles vencidos, precios, horarios y sorteos que ese día no corren. Lo que se encuentre se avisa, aunque no se haya pedido.
2. **Contrastar con la fuente oficial.** Días, horarios y resultados se comparan con la Lotería de la Provincia. Si lo pedido no coincide con lo oficial, se avisa antes de publicar. Lo que no se pudo confirmar se dice.
3. **Probar antes de mostrar.** En celular y en compu, con la fecha simulada si el cambio depende del día, incluidos los carritos ya armados.
4. **Nada se publica sin el OK del dueño.** Todo cambio va en un pull request: al entrar a `main` queda en vivo. Los robots de resultados son la excepción.
5. **Revisar lo publicado.** Después de publicar, volver a probar en la página en vivo.

## Cómo se edita

- La página se edita en `fuente/Main.dc.html` y se arma con `python3 scripts/construir.py`. `index.html` y `app.js` no se tocan a mano.
- Los robots suben datos a `main` durante el día: traer lo último antes de empezar.
- Cada mes, con el programa nuevo de la Lotería, revisar `SIN_SORTEOS`, `DIAS_CORTOS` y `MONTEVIDEO_NO`.
