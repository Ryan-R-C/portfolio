import type { Project } from '../types';
import type { Locale } from '@/lib/i18n';
import admissaoDigital from './admissao-digital';
import ipsis from './ipsis';
import trama from './trama';
import extratorDeDocumentos from './extrator-de-documentos';
import bitABit from './bit-a-bit';
import gradus from './gradus';
import aiVisionPanTilt from './ai-vision-pan-tilt';
import avaliacaoDeGamificacao from './avaliacao-de-gamificacao';
import evoikio from './evoikio';
import ensinoDeComputacao from './ensino-de-computacao';
import gameDePlataforma from './game-de-plataforma';
import vueTimeTracker from './vue-time-tracker';
import reactNativeNews from './react-native-news';
import barbeariaDoParra from './barbearia-do-parra';

/** Display order: the featured case study first, then the project cards. */
export const projects: Project[] = [
  admissaoDigital,
  ipsis,
  trama,
  extratorDeDocumentos,
  bitABit,
  gradus,
  aiVisionPanTilt,
  avaliacaoDeGamificacao,
  evoikio,
  ensinoDeComputacao,
  gameDePlataforma,
  vueTimeTracker,
  reactNativeNews,
  barbeariaDoParra,
];

export const cardProjects = projects.filter((p) => !p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

/** Stack items in the given language. */
export function stackOf(project: Project, locale: Locale): string[] {
  return project.stack.map((s) => (typeof s === 'string' ? s : s[locale]));
}
