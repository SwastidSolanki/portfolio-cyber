import type { ComponentType } from 'react';

export interface RenderSource {
  canvas: HTMLCanvasElement;
  renderFrame: (now: number) => boolean;
}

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
  renderSource?: RenderSource;
}>;

export default DitherVeil;
