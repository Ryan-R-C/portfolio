import type { Project } from '../types';

const project: Project = {
  slug: 'extrator-de-documentos',
  cover: 'browser',
  title: { pt: 'Extrator de Documentos', en: 'Document Extractor' },
  type: { pt: 'Projeto pessoal · Visão computacional e IA', en: 'Personal project · Computer vision and AI' },
  summary: {
    pt: 'Serviço que lê a foto de um documento admissional, extrai os campos e valida cada valor, mandando para revisão humana quando não tem certeza.',
    en: 'A service that reads a photo of an onboarding document, extracts the fields and validates each value, sending the case to human review when it isn\'t sure.',
  },
  stack: ['Python', 'FastAPI', 'PaddleOCR', 'OpenCV', 'OpenAI', 'PostgreSQL', 'S3', 'Docker'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/ocr-document-extractor' }],
  coverImage: {
    src: '/projects/extrator-de-documentos/cover.png',
    alt: {
      pt: 'Diagrama da esteira de extração: imagem, pré-processamento em CPU, leitor visual e OCR clássico em paralelo, ancoragem com dígitos verificadores e releitura dirigida quando falha, motor de regras e a decisão entre Aprovado, Revisão e 422.',
      en: 'Extraction pipeline diagram: image, CPU preprocessing, a vision model and a classic OCR in parallel, anchoring with check digits and a targeted re-read when it fails, a rules engine and the decision between Approved, Review and 422.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Na extração de documentos, um valor inventado e aprovado é o pior resultado. O serviço foi desenhado para quase zerar o erro que escapa nos campos críticos, mesmo que mais casos vão para revisão.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Uma esteira em que o modelo de visão transcreve, um OCR clássico confirma e o código decide. Nenhum campo crítico é aprovado sem leitura legível do modelo, confirmação no OCR e validação no motor de regras, incluindo dígitos verificadores. Os provedores ficam atrás de interfaces trocadas por configuração, tudo roda em CPU, os logs mascaram dados pessoais e um avaliador mede o erro escapado num gabarito com partição de holdout.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Como desenhar um sistema com IA em que a pergunta principal é quanto erro escapa, e não quanto acerta.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['In document extraction, a made-up value that gets approved is the worst outcome. The service is designed to bring escaped errors on critical fields close to zero, even if more cases go to review.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['A pipeline where the vision model transcribes, a classic OCR confirms and the code decides. No critical field is approved without a legible model reading, OCR confirmation and a rules-engine check, including check digits. Providers sit behind interfaces swapped by configuration, everything runs on CPU, logs mask personal data and an evaluator measures escaped errors on a labeled set with a holdout split.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[How to design an AI system around how much error escapes, not how much it gets right.]'] },
    ],
  },
};

export default project;
