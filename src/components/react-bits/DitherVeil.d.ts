import type { ComponentType } from 'react';

declare const DitherVeil: ComponentType<{
  src: string;
  className?: string;
  pattern?: 'bayer' | 'noise' | 'atkinson' | 'floyd' | 'lines';
  pixelSize?: number;
  levels?: number;
  inkColor?: string;
  paperColor?: string;
  contrast?: number;
  brightness?: number;
  revealRadius?: number;
  softness?: number;
  linger?: number;
  rimColor?: string;
  rim?: number;
}>;

export default DitherVeil;
