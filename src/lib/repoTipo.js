import { site } from '@/site.config';

/** 'comercial', 'skill', 'hackathon', 'codelab' o 'abierto', según las listas de site.config.js. */
export function tipoRepo(nombre) {
  if (site.reposSkill.includes(nombre)) return 'skill';
  if (site.reposHackathon.includes(nombre)) return 'hackathon';
  if (site.reposCodelab.includes(nombre)) return 'codelab';
  if (/^koa/i.test(nombre) || site.reposComerciales.includes(nombre)) return 'comercial';
  return 'abierto';
}
