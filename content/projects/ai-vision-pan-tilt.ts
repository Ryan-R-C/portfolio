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
  gallery: [
    {
      src: '/projects/ai-vision-pan-tilt/firmware.png',
      caption: { pt: 'Controle no ESP32', en: 'Control on the ESP32' },
      alt: {
        pt: 'Laço do firmware: lê o alvo a cada 100 ms, converte em ângulo, aplica um PID por eixo e os limites dos servos; quando perde o alvo, segura o último ângulo e depois volta ao centro, e os LEDs mostram cada estado.',
        en: 'Firmware loop: reads the target every 100 ms, turns it into an angle, applies a PID per axis and the servo limits; when it loses the target it holds the last angle, then returns to center, and the LEDs show each state.',
      },
    },
    {
      src: '/projects/ai-vision-pan-tilt/circuito.png',
      caption: { pt: 'Circuito no Wokwi', en: 'Wokwi circuit' },
      alt: {
        pt: 'Circuito simulado no Wokwi: ESP32 ligado aos servos de pan e tilt, ao display OLED por I²C e a três LEDs com resistores de 220 ohms.',
        en: 'Circuit simulated in Wokwi: an ESP32 wired to the pan and tilt servos, an I²C OLED display and three LEDs with 220 ohm resistors.',
      },
    },
  ],
  sections: {
    pt: [
      { id: 'contexto', heading: 'Contexto', body: ['Um estudo para ligar visão computacional a um mecanismo físico: uma câmera que gira sozinha para seguir uma pessoa, com o hardware simulado no Wokwi.'] },
      { id: 'o-que-fiz', heading: 'O que fiz', body: ['Desenvolvi o software e o firmware. No computador, três modelos de visão trabalham juntos: o YOLO11 encontra as pessoas na imagem, o YOLO11-pose marca 17 pontos do corpo e o ByteTrack garante que cada pessoa mantenha o mesmo número de um quadro para o outro. Um pequeno servidor web passa a posição do alvo para um microcontrolador ESP32, que move os dois motores com controle PID, uma técnica que ajusta o movimento aos poucos para a câmera não tremer nem passar do ponto.'] },
      { id: 'decisoes-tecnicas', heading: 'Decisões técnicas', body: ['Separei a inteligência, no computador, do controle, no microcontrolador, por um contrato simples: coordenadas de 0 a 1. Assim o modelo de visão pode mudar sem tocar no firmware. O contrato define até a falha: sem imagem nova por 2 segundos, o servidor avisa em vez de mandar uma posição antiga.'] },
    ],
    en: [
      { id: 'context', heading: 'Context', body: ['A study connecting computer vision to a physical mechanism: a camera that turns by itself to follow a person, with the hardware simulated on Wokwi.'] },
      { id: 'what-i-did', heading: 'What I did', body: ["I built the software and the firmware. On the computer, three vision models work together: YOLO11 finds people in the image, YOLO11-pose marks 17 body points and ByteTrack makes sure each person keeps the same number from one frame to the next. A small web server sends the target's position to an ESP32 microcontroller, which moves the two motors with PID control, a technique that adjusts the motion gradually so the camera doesn't shake or overshoot."] },
      { id: 'technical-decisions', heading: 'Technical decisions', body: ['I split intelligence, on the computer, from control, on the microcontroller, with a simple contract: coordinates from 0 to 1. That way the vision model can change without touching the firmware. The contract even defines failure: with no new frame for 2 seconds, the server says so instead of sending an old position.'] },
    ],
  },
};

export default project;
