import type { Project } from '../types';

const project: Project = {
  slug: 'ipsis',
  cover: 'browser',
  title: { pt: 'Ipsis', en: 'Ipsis' },
  type: { pt: 'Projeto pessoal · IA aplicada ao Direito', en: 'Personal project · AI for law' },
  summary: {
    pt: 'Assistente de IA para a legislação federal que confere cada citação de lei na base oficial antes de responder.',
    en: 'An AI assistant for Brazilian federal law that checks every statute citation against the official text before answering.',
  },
  stack: ['Python', 'FastAPI', 'SQLite', 'BM25', 'fastembed', 'React', 'TypeScript', 'Anthropic', 'OpenAI'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/ipsis-brazilian-law-rag' }],
  coverImage: {
    src: '/projects/ipsis/cover.png',
    alt: {
      pt: 'Diagrama do Ipsis: a resposta de um LLM ou um texto colado passa pela extração por regras e pela validação contra a base oficial da lei, e cada citação sai como conferida, corrigida, divergente ou fora da base; no conjunto de teste, 440 de 440 citações rotuladas como esperado.',
      en: 'Ipsis diagram: an LLM answer or pasted text goes through rule-based extraction and validation against the official law snapshot, and each citation comes out verified, corrected, divergent or out of scope; on the test set, 440 of 440 citations labeled as expected.',
    },
  },
  gallery: [
    {
      src: '/projects/ipsis/verificar-resultado.png',
      caption: { pt: 'Resultado da verificação', en: 'Verification result' },
      alt: {
        pt: 'Parágrafo com quatro citações marcadas como Conferida, Corrigida, Divergente e Fora da base, com a contagem de cada estado.',
        en: 'A paragraph with four citations marked Conferida (verified), Corrigida (corrected), Divergente (divergent) and Fora da base (out of scope), with a count for each state.',
      },
    },
    {
      src: '/projects/ipsis/verificar-corrigida.png',
      caption: { pt: 'Citação corrigida', en: 'Corrected citation' },
      alt: {
        pt: 'Detalhe de uma citação corrigida: o diploma estava trocado, Código Penal em vez da CLT, e o trecho entre aspas identificou o artigo certo, mostrado ao lado do texto oficial.',
        en: 'Detail of a corrected citation: the statute was swapped, the Penal Code instead of the Labor Code, and the quoted text identified the right article, shown next to the official text.',
      },
    },
    {
      src: '/projects/ipsis/verificar-divergente.png',
      caption: { pt: 'Citação divergente', en: 'Divergent citation' },
      alt: {
        pt: 'Detalhe de uma citação divergente: o artigo não existe no diploma, e o validador mostra candidatos sem corrigir.',
        en: 'Detail of a divergent citation: the article does not exist in the statute, and the validator shows candidates without correcting it.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Modelos de linguagem inventam citações de lei com frequência: artigo que não existe, número trocado, trecho entre aspas que não está na lei. Num assistente jurídico, uma citação errada com cara de certa é pior do que nenhuma resposta.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Criei o produto, desenvolvi o código e revisei cada etapa. Orquestrei o caminho para que a IA escreva e o código decida: a busca combina palavras-chave (BM25) com busca por significado (embeddings que rodam no próprio computador), e um validador sem IA compara cada citação com cerca de 20 mil trechos de 10 leis federais. Cada citação sai marcada como conferida, corrigida, divergente ou fora da base, e o mesmo validador confere textos colados de qualquer outra IA. O sistema funciona com modelos da Anthropic, da OpenAI ou da Moonshot sem mudar o resto.'] },
      { id: 'resultados', heading: 'Resultados', body: ['Num conjunto de 440 citações com erros injetados, o validador acertou o estado de todas e não fez nenhuma correção indevida, em 0,3 ms por caso na mediana. Esse número mede a coerência com a especificação; o desempenho em respostas reais de IA ainda depende de rotulação feita à mão.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Tratei corrigir o que estava certo como o pior erro possível. Por isso, na dúvida, o Ipsis marca a citação como divergente em vez de corrigir, e o CI bloqueia qualquer mudança no código que aumente as correções indevidas.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ["Language models often make up statute citations: articles that don't exist, wrong numbers, quoted text that isn't in the law. In a legal assistant, a wrong citation that looks right is worse than no answer."] },
      { id: 'what-i-did', heading: 'What I did', body: ['I created the product, wrote the code and reviewed every stage. I orchestrated the flow so the AI writes and the code decides: search combines keywords (BM25) with meaning-based search (embeddings that run on the machine itself), and a validator with no AI compares each citation with about 20,000 passages from 10 federal laws. Each citation is labeled verified, corrected, divergent or out of scope, and the same validator checks text pasted from any other AI. The system works with models from Anthropic, OpenAI or Moonshot without changing the rest.'] },
      { id: 'results', heading: 'Results', body: ['On a set of 440 citations with injected errors, the validator got every state right and made no wrongful corrections, at 0.3 ms per case at the median. That number measures consistency with the spec; performance on real AI answers still depends on hand labeling.'] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ['I treated correcting something that was right as the worst possible error. So when in doubt, Ipsis marks the citation as divergent instead of correcting it, and CI blocks any code change that increases wrongful corrections.'] },
    ],
  },
};

export default project;
