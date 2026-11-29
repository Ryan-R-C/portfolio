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
  stack: ['[linguagem]', '[framework]', '[modelo de IA]', '[integração WhatsApp]'],
  links: [],
  facts: {
    pt: [
      { label: 'Papel', value: 'Liderança técnica e do projeto' },
      { label: 'Time', value: '7 pessoas: devs, QAs e designer, com PO e Tech Lead' },
      { label: 'Período', value: '2025 – atual' },
    ],
    en: [
      { label: 'Role', value: 'Technical and project lead' },
      { label: 'Team', value: '7 people: devs, QAs and a designer, with PO and Tech Lead' },
      { label: 'Period', value: '2025 – present' },
    ],
  },
  sections: {
    pt: [
      {
        id: 'contexto',
        heading: 'Contexto',
        body: [
          'Admitir centenas de pessoas por mês exige um processo que funcione para todos, e parte dos candidatos não sabe ler. A admissão acontece no WhatsApp, um canal que eles já usam no dia a dia.',
          '[Confirmar: para quem é a plataforma (Stefanini ou cliente) e por que o WhatsApp foi o canal escolhido, em uma ou duas frases.]',
        ],
      },
      {
        id: 'meu-papel',
        heading: 'Meu papel',
        body: [
          'Lidero o Admissão Digital e faço a liderança técnica do time junto com o PO e o Tech Lead: do planejamento da sprint à revisão de PRs e à validação técnica antes de staging.',
        ],
      },
      {
        id: 'abordagem',
        heading: 'Abordagem',
        body: ['[Stack da plataforma: linguagens, serviços, integração com o WhatsApp e modelos de IA usados, em uma frase.]'],
        items: [
          { title: 'Como a IA conduz a conversa', text: '[Como a IA guia o candidato pelas etapas, coleta dados e documentos e decide o próximo passo.]' },
          { title: 'Inclusão de quem não lê', text: '[Como a plataforma atende quem não sabe ler: áudio, imagens ou outro recurso, a confirmar.]' },
          { title: '[Decisão técnica ou de produto marcante]', text: '[O que foi decidido, a alternativa descartada e o porquê, em duas linhas.]' },
        ],
      },
      {
        id: 'resultados',
        heading: 'Resultados',
        body: ['Mais de 500 admissões por mês pela plataforma, com foco em inclusão digital.', '[Outros resultados, se houver.]'],
      },
    ],
    en: [
      {
        id: 'context',
        heading: 'Context',
        body: [
          "Onboarding hundreds of people a month takes a process that works for everyone, and some candidates can't read. Onboarding happens on WhatsApp, a channel they already use every day.",
          '[To confirm: who the platform is for (Stefanini or a client) and why WhatsApp was chosen, in one or two sentences.]',
        ],
      },
      {
        id: 'my-role',
        heading: 'My role',
        body: [
          "I lead Admissão Digital and share the team's technical leadership with the PO and the Tech Lead: from sprint planning to PR reviews and technical sign-off before staging.",
        ],
      },
      {
        id: 'approach',
        heading: 'Approach',
        body: ['[Platform stack: languages, services, WhatsApp integration and AI models, in one sentence.]'],
        items: [
          { title: 'How the AI runs the conversation', text: '[How the AI guides candidates through the steps, collects data and documents and decides what comes next.]' },
          { title: "Including people who can't read", text: "[How the platform serves people who can't read: audio, images or something else, to confirm.]" },
          { title: '[A key technical or product decision]', text: '[What was decided, the alternative dropped and why, in two lines.]' },
        ],
      },
      {
        id: 'results',
        heading: 'Results',
        body: ['500+ hires a month through the platform, with a focus on digital inclusion.', '[Other results, if any.]'],
      },
    ],
  },
};

export default project;
