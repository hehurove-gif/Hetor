import { site } from '@/site.config';

/** 'comercial', 'skill' o 'abierto', según las listas de site.config.js. */
export function tipoRepo(nombre) {
  if (site.reposSkill.includes(nombre)) return 'skill';
  if (/^koa/i.test(nombre) || site.reposComerciales.includes(nombre)) return 'comercial';
  return 'abierto';
}
