import type { Project } from '../types';

const project: Project = {
  slug: 'react-native-news',
  cover: 'phone',
  title: { pt: 'React Native News', en: 'React Native News' },
  type: { pt: 'Estudo · Mobile', en: 'Study · Mobile' },
  summary: {
    pt: 'App de notícias multiplataforma que filtra pelo idioma do aparelho.',
    en: 'Cross-platform news app that filters by the device language.',
  },
  stack: ['React Native', 'Expo'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/Computer-React-Native-App' }],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['App multiplataforma com React Native e Expo.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Busca e filtra notícias pela API NewsCatcher; usa recursos nativos, como o idioma do aparelho para filtrar o conteúdo, e troca cada recurso nativo por um equivalente na versão web.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['Lidar com diferenças entre plataformas num único código.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A cross-platform app built with React Native and Expo.'] },
      { id: 'what-i-did', heading: 'What I did', body: ["Fetches and filters news from the NewsCatcher API; uses native features, such as the device language to filter content, and swaps each native feature for an equivalent on the web version."] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['Handling platform differences in a single codebase.'] },
    ],
  },
};

export default project;
