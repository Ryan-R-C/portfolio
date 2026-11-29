import type { Project } from '../types';

const project: Project = {
  slug: 'admissao-digital',
  featured: true,
  cover: 'flow',
  title: { pt: 'Admissão Digital', en: 'Admissão Digital' },
  type: { pt: 'Estudo de caso · Stefanini · 2025 – atual', en: 'Case study · Stefanini · 2025 – present' },
  summary: {
    pt: 'Plataforma de admissão via WhatsApp, conduzida por IA, que processa mais de 500 contratações por mês, incluindo pessoas que não sabem ler.',
    en: "A WhatsApp-based, AI-driven onboarding platform that processes 500+ hires a month, including people who can't read.",
  },
  stack: ['n8n', 'WhatsApp', 'OCR', 'OpenAI TTS', { pt: 'IA generativa', en: 'Generative AI' }],
  links: [],
  facts: {
    pt: [
      { label: 'Papel', value: 'Liderança técnica e do projeto' },
      { label: 'Time', value: '7 pessoas: 5 devs plenos, 1 suporte e 1 QA, com PO e Tech Lead' },
      { label: 'Período', value: '2025 – atual' },
    ],
    en: [
      { label: 'Role', value: 'Technical and project lead' },
      { label: 'Team', value: '7 people: 5 mid-level devs, 1 support and 1 QA, with PO and Tech Lead' },
      { label: 'Period', value: '2025 – present' },
    ],
  },
  sections: {
    pt: [
      {
        id: 'contexto',
        heading: 'Contexto',
        body: [
          'Plataforma criada para uma empresa cliente da Stefanini. Admitir centenas de pessoas por mês exige um processo que funcione para todos, e parte dos candidatos não sabe ler.',
          'Por isso a admissão acontece no WhatsApp, um canal que eles já usam no dia a dia, sem app novo para instalar nem site para aprender.',
        ],
      },
      {
        id: 'meu-papel',
        heading: 'Meu papel',
        body: [
          'Liderei a concepção, o levantamento de requisitos, a arquitetura e o desenvolvimento da plataforma. Faço a liderança técnica do time junto com o PO e o Tech Lead: do planejamento da sprint à revisão de PRs e à validação técnica antes da homologação.',
        ],
      },
      {
        id: 'abordagem',
        heading: 'Abordagem',
        body: ['A plataforma reproduz todo o fluxo admissional no WhatsApp, com o n8n orquestrando as integrações com WhatsApp, OCR e IA.'],
        items: [
          { title: 'IA no fluxo admissional', text: 'A IA conduz o candidato pelas etapas e automatiza o processo, da coleta de documentos à validação das informações.' },
          { title: 'Inclusão de quem não lê', text: 'Desenvolvi um fluxo em áudio, gerado com OpenAI TTS, que orienta pessoas não alfabetizadas em todas as etapas e abre o processo digital para quem antes ficava de fora.' },
          { title: 'n8n como base da automação', text: 'Escolhi o n8n como plataforma principal, defini a arquitetura dos fluxos e padronizei os processos numa estrutura escalável para integrar WhatsApp, OCR e IA.' },
        ],
      },
      {
        id: 'resultados',
        heading: 'Resultados',
        body: ['Mais de 500 admissões por mês pela plataforma, com foco em inclusão digital.'],
      },
    ],
    en: [
      {
        id: 'context',
        heading: 'Context',
        body: [
          "Built for a Stefanini client company. Onboarding hundreds of people a month takes a process that works for everyone, and some candidates can't read.",
          'That is why onboarding happens on WhatsApp, a channel they already use every day, with no new app to install or website to learn.',
        ],
      },
      {
        id: 'my-role',
        heading: 'My role',
        body: [
          "I led the platform's concept, requirements, architecture and development. I share the team's technical leadership with the PO and the Tech Lead: from sprint planning to PR reviews and technical sign-off before UAT.",
        ],
      },
      {
        id: 'approach',
        heading: 'Approach',
        body: ['The platform runs the whole onboarding flow on WhatsApp, with n8n orchestrating the WhatsApp, OCR and AI integrations.'],
        items: [
          { title: 'AI across the onboarding flow', text: 'The AI guides candidates through each step and automates the process, from document collection to data validation.' },
          { title: "Including people who can't read", text: 'I built an audio flow, generated with OpenAI TTS, that guides people who cannot read through every step and opens the digital process to people who were left out before.' },
          { title: 'n8n as the automation backbone', text: 'I chose n8n as the main platform, designed the flow architecture and standardized processes into a scalable structure for WhatsApp, OCR and AI integrations.' },
        ],
      },
      {
        id: 'results',
        heading: 'Results',
        body: ['500+ hires a month through the platform, with a focus on digital inclusion.'],
      },
    ],
  },
};

export default project;
