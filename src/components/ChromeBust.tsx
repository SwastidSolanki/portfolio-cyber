import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent, PointerEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  Box3,
  Color,
  DoubleSide,
  Group,
  MathUtils,
  Mesh,
  MeshPhysicalMaterial,
  OrthographicCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import DitherVeil from './react-bits/DitherVeil.jsx';
import type { RenderSource } from './react-bits/DitherVeil.jsx';
import chromeBust from '../assets/chrome-bust.webp';
import headScan from '../assets/head-scan.glb?url';
import styles from './ChromeBust.module.css';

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
  uniform float portraitOpacity;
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
    gl_FragColor = vec4(color, portraitOpacity);
    #include <colorspace_fragment>
  }
`;

export default function ChromeBust({ className }: { className?: string }) {
  const [source, setSource] = useState<RenderSource>();
  const [canRotate, setCanRotate] = useState(false);
  const pointer = useRef(new Vector2());
  const rotation = useRef(new Vector2());
  const gesture = useRef<{ id: number; x: number; y: number; distance: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    let renderer: WebGLRenderer;
    try {
      renderer = new WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power' });
    } catch {
      return;
    }

    const scene = new Scene();
    scene.background = new Color('#101509');
    const aim = new Vector2();
    const orientation = new Vector2();
    const bust = new Group();
    const posing = new Group();
    posing.rotation.set(-0.28, 0.56, -0.035);
    bust.add(posing);
    bust.visible = false;
    scene.add(bust);
    const environment = new RoomEnvironment();
    const pmrem = new PMREMGenerator(renderer);
    const reflections = pmrem.fromScene(environment, 0.045);
    scene.environment = reflections.texture;
    environment.dispose();
    pmrem.dispose();
    let alive = true;
    let mesh: Mesh<PlaneGeometry, ShaderMaterial> | undefined;
    let scan: Mesh | undefined;
    const chrome = new MeshPhysicalMaterial({
      color: '#b9c19a',
      metalness: 0.94,
      roughness: 0.14,
      clearcoat: 0.85,
      clearcoatRoughness: 0.13,
      iridescence: 0.88,
      iridescenceIOR: 1.45,
      iridescenceThicknessRange: [180, 570],
      envMapIntensity: 1.45,
      side: DoubleSide,
    });
    new GLTFLoader().load(headScan, (asset) => {
      const head = asset.scene.getObjectByProperty('isMesh', true);
      if (!(head instanceof Mesh)) return;
      if (!alive) {
        head.geometry.dispose();
        return;
      }
      const geometry = head.geometry;
      geometry.computeBoundingBox();
      const bounds = geometry.boundingBox ?? new Box3();
      const center = bounds.getCenter(new Vector3());
      const height = bounds.getSize(new Vector3()).y;
      const vertices = geometry.attributes.position;
      for (let i = 0; i < vertices.count; i++) {
        const y = vertices.getY(i);
        const shoulders = 1 - MathUtils.smoothstep(y, bounds.min.y, bounds.min.y + height * 0.36);
        vertices.setXYZ(
          i,
          (vertices.getX(i) - center.x) * (1 - 0.48 * shoulders),
          y - center.y,
          vertices.getZ(i) - center.z,
        );
      }
      geometry.computeVertexNormals();
      geometry.computeBoundingSphere();
      scan = new Mesh(geometry, chrome);
      scan.scale.setScalar(1.77 / height);
      posing.add(scan);
      setCanRotate(true);
    });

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
        transparent: true,
        depthTest: false,
        depthWrite: false,
        uniforms: {
          portrait: { value: texture },
          time: { value: 0 },
          aim: { value: aim },
          portraitOpacity: { value: 1 },
        },
      });
      mesh = new Mesh(new PlaneGeometry(aspect * 2, 2, 80, 104), material);
      mesh.renderOrder = 2;
      scene.add(mesh);
      const portrait = mesh;
      const start = performance.now();
      let last = 0;
      const renderFrame = (now: number) => {
        if (!alive || now - last < 30) return false;
        last = now;
        const time = (now - start) / 1000;
        aim.lerp(pointer.current, 0.13);
        orientation.lerp(rotation.current, 0.25);
        const turn = (1 - Math.cos(orientation.x)) + (1 - Math.cos(orientation.y));
        const blend = scan ? MathUtils.smoothstep(turn, 0.005, 0.075) : 0;
        const zoom = 1 - blend * (0.07 + 0.16 * Math.abs(Math.sin(orientation.y)));
        if (Math.abs(camera.zoom - zoom) > 0.0005) {
          camera.zoom = zoom;
          camera.updateProjectionMatrix();
        }
        portrait.visible = blend < 0.999;
        bust.visible = blend > 0.001;
        bust.rotation.set(orientation.y, orientation.x, 0, 'YXZ');
        material.uniforms.portraitOpacity.value = 1 - blend;
        portrait.rotation.y = Math.sin(time * 0.53) * 0.045 + aim.x * 0.13;
        portrait.rotation.x = Math.cos(time * 0.47) * 0.023 - aim.y * 0.08;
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
      scan?.geometry.dispose();
      chrome.dispose();
      reflections.dispose();
      texture.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    };
  }, []);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    pointer.current.set((event.clientX - rect.left) / rect.width * 2 - 1, 1 - (event.clientY - rect.top) / rect.height * 2);
    const active = gesture.current;
    if (!active || event.pointerId !== active.id) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    active.x = event.clientX;
    active.y = event.clientY;
    active.distance += Math.hypot(dx, dy);
    if (active.distance > 3) {
      dragged.current = true;
      rotation.current.x += dx * Math.PI / 180;
      rotation.current.y += dy * Math.PI / 180;
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!canRotate || !event.isPrimary || event.button !== 0) return;
    dragged.current = false;
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, distance: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (gesture.current?.id === event.pointerId) gesture.current = null;
  };

  const reset = () => rotation.current.set(0, 0);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!canRotate) return;
    const step = Math.PI / 9;
    switch (event.key) {
      case 'ArrowLeft': rotation.current.x -= step; break;
      case 'ArrowRight': rotation.current.x += step; break;
      case 'ArrowUp': rotation.current.y -= step; break;
      case 'ArrowDown': rotation.current.y += step; break;
      case 'Home': reset(); break;
      default: return;
    }
    event.preventDefault();
  };

  if (!source) return null;

  return (
    <div className={className}>
      <div
        className={styles.viewport}
        role="group"
        aria-label={canRotate ? 'Chrome bust. Drag or use arrow keys to rotate. Press Home to reset.' : 'Chrome bust'}
        tabIndex={canRotate ? 0 : undefined}
        data-rotatable={canRotate || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onLostPointerCapture={onPointerEnd}
        onPointerLeave={() => pointer.current.set(0, 0)}
        onKeyDown={onKeyDown}
        onClickCapture={(event) => {
          if (dragged.current) event.stopPropagation();
          dragged.current = false;
        }}
      >
        <DitherVeil
          src={chromeBust}
          renderSource={source}
          pattern="bayer"
          pixelSize={2.3}
          levels={4}
          inkColor="#101509"
          paperColor="#d3f86b"
          contrast={1.14}
          brightness={0.025}
          revealRadius={137}
          softness={0.58}
          linger={0.85}
          rimColor="#c9fc36"
          rim={0.065}
          clickBurst={false}
        />
      </div>
      {canRotate && (
        <div className={styles.controls}>
          <span>Drag to rotate</span>
          <button type="button" onClick={(event) => { event.stopPropagation(); reset(); }} aria-label="Reset view">
            <RotateCcw size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
