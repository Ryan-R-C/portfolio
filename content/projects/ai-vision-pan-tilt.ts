import type { Project } from '../types';

const project: Project = {
  slug: 'ai-vision-pan-tilt',
  cover: 'browser',
  title: { pt: 'AI Vision Pan/Tilt', en: 'AI Vision Pan/Tilt' },
  type: { pt: 'Estudo · Visão computacional e IoT', en: 'Study · Computer vision and IoT' },
  summary: {
    pt: 'Rastreamento de pessoas com YOLO no computador, enviando coordenadas para um ESP32 que move uma câmera em dois eixos.',
    en: 'People tracking with YOLO on a computer, sending coordinates to an ESP32 that moves a camera on two axes.',
  },
  stack: ['Python', 'OpenCV', 'YOLO11', 'ByteTrack', 'Flask', 'ESP32', 'Arduino C++', 'Wokwi'],
  links: [{ kind: 'github', href: 'https://github.com/Ryan-R-C/ai-vision-pan-tilt' }],
  coverImage: {
    src: '/projects/ai-vision-pan-tilt/cover.png',
    alt: {
      pt: 'Diagrama da arquitetura: a câmera envia vídeo ao computador, que roda YOLO11n, YOLO11n-pose, ByteTrack e um servidor Flask; um JSON com coordenadas normalizadas vai por HTTP ao ESP32, que controla dois servos, um display OLED e três LEDs.',
      en: 'Architecture diagram: the camera sends video to the computer, which runs YOLO11n, YOLO11n-pose, ByteTrack and a Flask server; a JSON with normalized coordinates goes over HTTP to the ESP32, which drives two servos, an OLED display and three LEDs.',
    },
  },
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Um estudo para ligar visão computacional a um mecanismo físico, com o hardware simulado no Wokwi.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['No computador, YOLO11 faz detecção, pose com 17 pontos e rastreamento com IDs persistentes (ByteTrack), e um servidor Flask expõe o alvo em coordenadas normalizadas. No ESP32, o firmware converte essas coordenadas em ângulos de dois servos, com suavização, limites, display OLED e LEDs de estado.'] },
      { id: 'o-que-aprendi', heading: 'O que aprendi', body: ['[Como separar a inteligência (no computador) do controle (no microcontrolador) por um contrato HTTP simples.]'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A study connecting computer vision to a physical mechanism, with the hardware simulated on Wokwi.'] },
      { id: 'what-i-did', heading: 'What I did', body: ['On the computer, YOLO11 runs detection, 17-keypoint pose and tracking with persistent IDs (ByteTrack), and a Flask server exposes the target as normalized coordinates. On the ESP32, the firmware turns those coordinates into two servo angles, with smoothing, limits, an OLED display and status LEDs.'] },
      { id: 'what-i-learned', heading: 'What I learned', body: ['[How to split intelligence (on the computer) from control (on the microcontroller) with a simple HTTP contract.]'] },
    ],
  },
};

export default project;
