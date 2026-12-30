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
      pt: 'Diagrama do fluxo de extração passo a passo: pedido com a imagem e o tipo declarado; pré-processamento em CPU com checagens de qualidade que recusam com 422; leitura visual e PaddleOCR em paralelo; ancoragem no texto do OCR e dígitos verificadores só conferidos; releitura dirigida em que 2 de 3 leituras concordam, com o OCR entre elas; motor de regras que decide aprovado, revisão humana ou 422; e resposta com o status de cada campo, a versão do pipeline e o registro de auditoria.',
      en: 'Step-by-step extraction flow: request with image and declared type; CPU preprocessing with quality gates that reject with 422; a vision read and a PaddleOCR read in parallel; anchoring in the OCR text and check digits that are checked, never corrected; a targeted re-read where 2 of 3 reads agree with OCR among them; a rules engine that decides approved, human review or 422 rejected; and a response with per-field status, pipeline version and an audit record.',
    },
  },
  gallery: [
    {
      src: '/projects/extrator-de-documentos/arquitetura.png',
      caption: { pt: 'Arquitetura em produção', en: 'Production architecture' },
      alt: {
        pt: 'Arquitetura em produção: o sistema cliente envia a imagem com chave de API, a API enfileira no PostgreSQL e responde 202, um trabalhador roda pré-processamento, leitor visual e OCR em paralelo, ancoragem e motor de regras, e o pacote de auditoria vai para o S3 com prazo de retenção.',
        en: 'Production architecture: the client system sends the image with an API key, the API enqueues in PostgreSQL and answers 202, a worker runs preprocessing, the vision reader and the OCR in parallel, anchoring and the rules engine, and the audit package goes to S3 with a retention period.',
      },
    },
    {
      src: '/projects/extrator-de-documentos/decisao.png',
      caption: { pt: 'Quando aprova', en: 'When it approves' },
      alt: {
        pt: 'Regra de aprovação: casos que viram 422 ou revisão logo de início, e as cinco condições que cada campo crítico precisa cumprir para o documento ser aprovado; se algum falhar, vai para revisão.',
        en: 'Approval rule: the cases that become 422 or review right away, and the five conditions every critical field must meet for the document to be approved; if any fails, it goes to review.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Na extração de documentos, um valor inventado e aprovado é o pior resultado possível. Um caso a mais na revisão humana custa pouco, mas um CPF errado aprovado custa caro.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Criei o serviço, desenvolvi o código e revisei cada etapa. Cada imagem passa por duas leituras independentes: um modelo de IA da OpenAI, que enxerga a imagem, e um OCR tradicional, o PaddleOCR, que reconhece as letras. Um valor só é aceito se aparece no texto do OCR e passa nas regras, como os dígitos verificadores do CPF. Quando não passa, o sistema recorta aquele campo e pede uma nova leitura a um modelo mais forte. Cada resultado registra a versão do modelo, do prompt e das regras usados, para poder ser reproduzido numa auditoria, e os logs escondem os dados pessoais.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['A métrica principal é quanto erro escapa, não quanto o sistema acerta. Por isso a qualidade só é dada como aprovada com um gabarito de 1.400 a 2.000 documentos. Com as 6 imagens reais disponíveis hoje, o resultado fica registrado como preliminar.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['In document extraction, a made-up value that gets approved is the worst possible outcome. One more case in human review costs little, but a wrong tax ID that gets approved costs a lot.'] },
      { id: 'what-i-did', heading: 'What I did', body: ["I created the service, wrote the code and reviewed every stage. Each image gets two independent reads: an OpenAI model that sees the image and a traditional OCR, PaddleOCR, that recognizes the characters. A value is only accepted if it appears in the OCR text and passes the rules, such as the tax ID's check digits. When it fails, the system crops that field and asks a stronger model to read it again. Every result records the model, prompt and rules version used, so it can be reproduced in an audit, and the logs hide personal data."] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ["The main metric is how much error escapes, not how much the system gets right. That's why quality only counts as approved on a labeled set of 1,400 to 2,000 documents. With the 6 real images available today, the result stays marked as preliminary."] },
    ],
  },
};

export default project;
