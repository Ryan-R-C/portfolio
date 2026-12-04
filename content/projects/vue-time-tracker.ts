import type { Project } from '../types';

const project: Project = {
  slug: 'vue-time-tracker',
  cover: 'browser',
  title: { pt: 'VueJs Time Tracker', en: 'VueJs Time Tracker' },
  type: { pt: 'Estudo · Web', en: 'Study · Web' },
  summary: {
    pt: 'Cronômetro de tarefas com modo escuro e notas, em Vue 3.',
    en: 'Task timer with dark mode and notes, built with Vue 3.',
  },
  stack: ['Vue 3', 'Bulma'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/VueJsTimeTracker' }],
  coverImage: {
    src: '/projects/vue-time-tracker/cover.png',
    alt: {
      pt: 'Cronômetro de tarefas: campo da tarefa atual, botões start e stop e lista de tarefas com o tempo registrado.',
      en: 'Task timer: current task field, start and stop buttons and a list of tasks with tracked time.',
    },
  },
  gallery: [
    {
      src: '/projects/vue-time-tracker/screen.png',
      alt: {
        pt: 'Lista de tarefas do Time Tracker com o botão para ativar o modo escuro.',
        en: 'Time Tracker task list with the button to turn on dark mode.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Projeto do curso de Vue.js da Alura.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Cronômetro de tarefas com modo escuro e gestão de notas, em Vue 3 e Bulma, com gerenciamento de estado.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Com a base em React, a transição para Vue foi rápida.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ["A project from Alura's Vue.js course."] },
      { id: 'what-i-did', heading: 'What I did', body: ['A task timer with dark mode and note management, in Vue 3 and Bulma, with state management.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['Coming from React, moving to Vue was quick.'] },
    ],
  },
};

export default project;
