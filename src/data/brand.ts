// Fuente única de identidad de nimoX: los originales se mantienen en /brand.
// Vite publica solo los archivos importados, con hash para la caché.
import logo from '../../brand/svg/nimox-logo-primary.svg?url';
import logoWhite from '../../brand/svg/nimox-logo-dark.svg?url';
import symbol from '../../brand/svg/nimox-icon.svg?url';
import socialImage from '../../brand/social/og-image-dark-1200x630.jpg?url';
import twitterImage from '../../brand/social/twitter-card-dark-1200x600.png?url';

export const brand = {
  logo,
  logoWhite,
  symbol,
  socialImage,
  twitterImage,
  logoWidth: 832,
  logoHeight: 204,
  symbolSize: 256,
  ogWidth: 1200,
  ogHeight: 630,
  ogType: 'image/jpeg',
} as const;
