// src/global/colors.js

export const Colors = {
  // Cores Primárias (do seu gradiente)
  PRIMARY: '#36B6BF', // Cor principal mais clara
  SECONDARY: '#5EA294', // Cor principal mais escura
  
  // Cores de Ação/Feedback
  ACCENT: '#FFC107',
  DANGER: '#DC3545',
  SUCCESS: '#28A745',

  // Cores de Fundo e Texto
  BACKGROUND_LIGHT: '#FFFFFF',
  BACKGROUND_DARK: '#333333',
  TEXT_LIGHT: '#EEF2F2',
  TEXT_DARK: '#1F2937',
};

// Você pode criar outros arquivos para outras variáveis, como de fontes
export const FontSize = {
  SM: 12,
  MD: 16,
  LG: 20,
  XL: 28,
};



// src/global/gradients.js

/**
 * Tradução do CSS:
 * background: linear-gradient(0deg, rgba(54, 182, 191, 1) 0%, rgba(94, 162, 148, 1) 100%);
 *
 * Em Hexadecimal (mais comum no React Native):
 * rgba(54, 182, 191, 1) é #36B6BF
 * rgba(94, 162, 148, 1) é #5EA294
 */

export const BACKGROUND_GRADIENT_PROPS = {
  // A propriedade 'colors' aceita um array de strings de cores.
  // Colocamos as cores na ordem do gradiente (do 0% ao 100%).
  colors: [
    '#36B6BF', // Cor de início (0%)
    '#5EA294', // Cor de fim (100%)
  ],

  // A propriedade 'start' e 'end' define a direção.
  // '0deg' no CSS significa que o gradiente vai de baixo para cima.
  // No Expo, o gradiente padrão vai de cima (0) para baixo (1).
  // Para simular 0deg (baixo para cima), invertemos:
  start: { x: 0.5, y: 1 }, // Começa no meio, na parte inferior (bottom-center)
  end: { x: 0.5, y: 0 },   // Termina no meio, na parte superior (top-center)

  // Opcional: Se quiser definir explicitamente onde cada cor para (0% e 100%)
  // locations: [0, 1],
};


// Você também pode exportar as cores separadamente para usar em textos ou ícones:
export const PRIMARY_COLOR_HEX = '#36B6BF';
export const SECONDARY_COLOR_HEX = '#5EA294';

export const PRIMARY_COLORS = {
  primary: PRIMARY_COLOR_HEX,
  secondary: SECONDARY_COLOR_HEX,
  // ... outras cores que você tiver
};