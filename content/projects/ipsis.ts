import type { Project } from '../types';

const project: Project = {
  slug: 'ipsis',
  cover: 'browser',
  title: { pt: 'Ipsis', en: 'Ipsis' },
  type: { pt: 'Projeto pessoal · IA aplicada ao Direito', en: 'Personal project · AI for law' },
  summary: {
    pt: 'Assistente com RAG sobre a legislação federal que confere cada citação de lei na base oficial antes de mostrar a resposta.',
    en: 'A RAG assistant for Brazilian federal law that checks every statute citation against the official text before showing the answer.',
  },
  stack: ['Python', 'FastAPI', 'SQLite', 'BM25', 'fastembed', 'React', 'TypeScript', 'Anthropic', 'OpenAI'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/ipsis-brazilian-law-rag' }],
  coverImage: {
    src: '/projects/ipsis/cover.png',
    alt: {
      pt: 'Tela Verificar texto do Ipsis: um parágrafo colado com quatro citações de lei, marcadas como Conferida, Corrigida, Divergente e Fora da base, e o detalhe de uma citação divergente com os artigos candidatos.',
      en: 'Ipsis Verify text screen: a pasted paragraph with four statute citations marked Conferida (verified), Corrigida (corrected), Divergente (divergent) and Fora da base (out of scope), and the detail of a divergent citation with candidate articles.',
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
      { id: 'contexto', heading: 'Contexto', body: ['LLMs inventam citações de lei: artigo que não existe, número trocado, trecho entre aspas que não está na lei. O Ipsis marca cada citação como Conferida, Corrigida, Divergente ou Fora da base, e o mesmo validador confere textos colados de qualquer LLM.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Montei a base oficial versionada de 10 diplomas federais (cerca de 20 mil dispositivos), a extração de citações por regras e o validador determinístico: nenhum LLM decide se uma citação está certa. No modo Perguntar, a busca é híbrida (BM25 e embeddings locais) com resposta em streaming. Corrigir o que estava certo é o pior erro possível, e o CI barra qualquer mudança que aumente essas correções.'] },
      { id: 'resultados', heading: 'Resultados', body: ['No conjunto de teste de 440 citações com erros injetados, o validador acertou o estado das 440 e fez zero correções indevidas, em 0,3 ms por caso na mediana. Isso mede a coerência com a especificação, não o desempenho em respostas reais de LLMs, que ainda depende de rotulação à mão.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Que confiabilidade em IA vem de deixar o modelo gerar e o código decidir, e de medir o erro mais caro primeiro.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['LLMs make up statute citations: articles that don\'t exist, wrong numbers, quoted text that isn\'t in the law. Ipsis labels each citation as Verified, Corrected, Divergent or Out of scope, and the same validator checks text pasted from any LLM.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['I built a versioned official snapshot of 10 federal codes (about 20,000 provisions), rule-based citation extraction and a deterministic validator: no LLM decides whether a citation is right. Ask mode uses hybrid search (BM25 and local embeddings) with streamed answers. Correcting something that was right is treated as the worst bug, and CI blocks any change that increases those corrections.'] },
      { id: 'results', heading: 'Results', body: ['On a test set of 440 citations with injected errors, the validator got all 440 states right with zero wrongful corrections, at 0.3 ms median per case. This measures consistency with the spec, not performance on real LLM answers, which still needs hand labeling.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[That AI reliability comes from letting the model generate and the code decide, and from measuring the costliest error first.]'] },
    ],
  },
};

export default project;
