/* Color de cada tarjeta: ciclo de cuatro. Así no se tocan dos del mismo color en 1, 2 ni 3 columnas.
   Empieza en ficha-2 para no chocar con la tarjeta de KOA (ficha-0) ni con DOPTA (ficha-1). */
export const colorFicha = (i) => `ficha-${(i + 2) % 4}`;
