import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import {
  Color,
  Mesh,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  WebGLRenderer,
} from 'three';
import DitherVeil from './react-bits/DitherVeil.jsx';
import type { RenderSource } from './react-bits/DitherVeil.jsx';
import chromeBust from '../assets/chrome-bust.webp';

const vertexShader = `
  uniform sampler2D portrait;
  varying vec2 imageUv;

  float mound(vec2 center, vec2 size) {
    vec2 distanceToCenter = (uv - center) / size;
    return exp(-dot(distanceToCenter, distanceToCenter));
  }

  void main() {
    imageUv = uv;
    vec3 color = texture2D(portrait, uv).rgb;
    float silhouette = smoothstep(0.004, 0.065, max(max(color.r, color.g), color.b));
    float forehead = mound(vec2(0.48, 0.76), vec2(0.27, 0.16));
    float cheek = mound(vec2(0.59, 0.58), vec2(0.23, 0.17));
    float nose = mound(vec2(0.73, 0.65), vec2(0.073, 0.09));
    float neck = mound(vec2(0.51, 0.30), vec2(0.22, 0.26));
    float relief = 0.10 * forehead + 0.13 * cheek + 0.12 * nose + 0.085 * neck;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.xy, relief * silhouette, 1.0);
  }
`;

const fragmentShader = `
  uniform sampler2D portrait;
  uniform float time;
  uniform vec2 aim;
  varying vec2 imageUv;

  void main() {
    vec3 color = texture2D(portrait, imageUv).rgb;
    float value = max(max(color.r, color.g), color.b);
    float silhouette = smoothstep(0.008, 0.12, value);
    float scan = pow(max(0.0, 1.0 - abs(imageUv.y - fract(time * 0.1)) * 15.0), 3.0);
    float reflection = pow(max(0.0, 1.0 - length(imageUv - (0.5 + aim * 0.23))), 4.0);
    color = mix(vec3(0.0021, 0.0024, 0.0021), color, silhouette);
    color += vec3(0.32, 0.48, 0.036) * (scan * 0.065 + reflection * 0.1) * silhouette;
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function ChromeBust({ className }: { className?: string }) {
  const [source, setSource] = useState<RenderSource>();
  const pointer = useRef(new Vector2());

  useEffect(() => {
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const scene = new Scene();
    scene.background = new Color('#070807');
    const aim = new Vector2();
    let alive = true;
    let mesh: Mesh<PlaneGeometry, ShaderMaterial> | undefined;
    const texture = new TextureLoader().load(chromeBust, () => {
      if (!alive) return;
      const aspect = texture.image.width / texture.image.height;
      renderer.setSize(Math.round(780 * aspect), 780, false);
      const frame = 1.06;
      const camera = new OrthographicCamera(-aspect * frame, aspect * frame, frame, -frame, 0.1, 10);
      camera.position.z = 3;
      const material = new ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms: { portrait: { value: texture }, time: { value: 0 }, aim: { value: aim } },
      });
      mesh = new Mesh(new PlaneGeometry(aspect * 2, 2, 80, 104), material);
      scene.add(mesh);
      const portrait = mesh;
      const start = performance.now();
      let last = 0;
      const renderFrame = (now: number) => {
        if (!alive || now - last < 30) return false;
        last = now;
        const time = (now - start) / 1000;
        aim.lerp(pointer.current, 0.13);
        portrait.rotation.y = Math.sin(time * 0.53) * 0.06 + aim.x * 0.19;
        portrait.rotation.x = Math.cos(time * 0.47) * 0.023 - aim.y * 0.12;
        portrait.position.y = Math.sin(time * 0.74) * 0.015;
        material.uniforms.time.value = time;
        renderer.render(scene, camera);
        return true;
      };
      renderFrame(start);
      setSource({ canvas: renderer.domElement, renderFrame });
    });
    texture.colorSpace = SRGBColorSpace;

    return () => {
      alive = false;
      mesh?.geometry.dispose();
      mesh?.material.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
  };

  if (!source) return null;

  return (
    <div className={className} onPointerMove={onPointerMove} onPointerLeave={() => pointer.current.set(0, 0)}>
      <DitherVeil
        src={chromeBust}
        renderSource={source}
        pattern="bayer"
        pixelSize={2.3}
        levels={4}
        inkColor="#070807"
        paperColor="#d3f86b"
        contrast={1.14}
        brightness={0.025}
        revealRadius={137}
        softness={0.58}
        linger={0.85}
        rimColor="#c9fc36"
        rim={0.065}
      />
    </div>
  );
}
