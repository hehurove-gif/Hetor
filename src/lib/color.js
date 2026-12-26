/* Color de cada tarjeta: se recorre en diagonal para que en tres columnas no se repita por columna. */
export const colorFicha = (i) => `ficha-${(i + Math.floor(i / 3)) % 3}`;
