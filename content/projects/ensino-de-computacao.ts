import type { Project } from '../types';

const project: Project = {
  slug: 'ensino-de-computacao',
  cover: 'browser',
  title: { pt: 'Ensino de Computação para Jovens', en: 'Computer Education for Teens' },
  type: { pt: 'TCC · Full stack', en: 'Thesis · Full stack' },
  summary: {
    pt: 'Plataforma gamificada que ensina fundamentos de computação para jovens.',
    en: 'Gamified platform that teaches computing fundamentals to teens.',
  },
  stack: ['React', 'Node.js', 'Express', 'MongoDB'],
  links: [
    { kind: 'github', href: 'https://github.com/Ryan-R-C/computer-education-for-teenagers-app', label: { pt: 'GitHub · front-end', en: 'GitHub · front end' } },
    { kind: 'github', href: 'https://github.com/Ryan-R-C/computer-education-backend', label: { pt: 'GitHub · back-end', en: 'GitHub · back end' } },
  ],
  coverImage: {
    src: '/projects/ensino-de-computacao/cover.png',
    alt: {
      pt: 'Quatro telas do app em celulares sobre fundo azul: boas-vindas com o mascote robô, trilhas de História da Computação, da Internet e Arquitetura de Computadores, um quiz e a correção de uma resposta sobre o ENIAC.',
      en: 'Four app screens on phones over a blue background: welcome with the robot mascot, tracks on History of Computing, the Internet and Computer Architecture, a quiz and the answer feedback for a question about ENIAC.',
    },
  },
  gallery: [
    {
      src: '/projects/ensino-de-computacao/telas-finais.png',
      caption: { pt: 'Telas finais', en: 'Final screens' },
      alt: {
        pt: 'Catorze telas finais do app: boas-vindas com o mascote robô, login, cadastro, trilhas com progresso, ranking geral por XP, lições sobre o surgimento da internet e perguntas de múltipla escolha e com imagens, com as respostas “Correto!” em azul e “Erro!” em vermelho.',
        en: 'Fourteen final app screens: welcome with the robot mascot, login, sign-up, tracks with progress, an overall XP ranking, lessons on how the internet began, and multiple-choice and image questions, with the “Correto!” (correct) feedback in blue and “Erro!” (wrong) in red.',
      },
    },
    {
      src: '/projects/ensino-de-computacao/evolucao-wireframe-final.png',
      caption: { pt: 'Do wireframe à versão final', en: 'From wireframe to final' },
      alt: {
        pt: 'Evolução de duas telas em três etapas: a Landing passa do wireframe em cinza para uma versão intermediária com um astronauta e texto provisório, e chega à versão final com o mascote robô; a Task passa do wireframe para a pergunta com três opções e o botão Responder.',
        en: 'Two screens evolving in three steps: the Landing goes from a grey wireframe to an intermediate version with an astronaut and placeholder text, then to the final version with the robot mascot; the Task goes from wireframe to a question with three options and the Responder (answer) button.',
      },
    },
    {
      src: '/projects/ensino-de-computacao/style-guide.png',
      caption: { pt: 'Guia de estilo', en: 'Style guide' },
      alt: {
        pt: 'Guia de estilo: tipografia Poppins em quatro pesos, paleta de sete cores entre cinzas, lilás, azul e vermelho, componentes de navegação e de trilha, conjunto de ícones e variações do card de trilha com barra de progresso.',
        en: 'Style guide: Poppins typography in four weights, a seven-color palette of greys, lilac, blue and red, navigation and track components, an icon set and variations of the track card with a progress bar.',
      },
    },
    {
      src: '/projects/ensino-de-computacao/mockup-iphone.png',
      caption: { pt: 'Detalhe das telas', en: 'Screen close-up' },
      alt: {
        pt: 'Detalhe de três celulares sobre fundo azul: boas-vindas com o mascote robô, trilhas pendentes com progresso e uma pergunta respondida corretamente com a faixa “Certo!”.',
        en: 'Close-up of three phones over a blue background: welcome with the robot mascot, pending tracks with progress and a correctly answered question with the “Certo!” (correct) banner.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Começou como meu TCC em Engenharia de Software. Usa gamificação para ensinar história da computação, história da internet e arquitetura de computadores a jovens.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Front-end em React, back-end em Node.js com Express e banco MongoDB. A plataforma foi aplicada com alunos do ensino médio da Escola Monsenhor Seckler, em Porto Feliz/SP.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Como a gamificação muda o engajamento num produto educacional.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['It started as my Software Engineering thesis. It uses gamification to teach teens the history of computing, the history of the internet and computer architecture.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['React front end, Node.js and Express back end, MongoDB database. The platform was used with high school students at Escola Monsenhor Seckler, in Porto Feliz, Brazil.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['How gamification changes engagement in an educational product.'] },
    ],
  },
};

export default project;
