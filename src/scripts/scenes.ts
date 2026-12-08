/** The 3D objects, built in code. Loaded only when needed (see site.ts). */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface Scene {
  resize(width: number, height: number): void;
  /** time in seconds; pointer position in -1..1 from the middle of the screen */
  render(time: number, pointerX: number, pointerY: number): void;
}

const BLUE = 0x1d5fd1;
const SKY = 0x6ea8fe;
const NAVY = 0x1f2a44;
const WHITE = 0xf5f8ff;

const material = (color: number, roughness = 0.28, metalness = 0.15) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

/** The photo as a thick coin, with two rings of small shapes circling it. */
async function profile(photo: string) {
  const group = new THREE.Group();
  const texture = await new THREE.TextureLoader().loadAsync(photo);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const coin = new THREE.Group();
  const side = new THREE.Mesh(new THREE.CylinderGeometry(1.62, 1.62, 0.26, 96, 1, true), material(BLUE, 0.2, 0.5));
  side.rotation.x = Math.PI / 2;
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.56, 96), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  face.position.z = 0.131;
  const back = new THREE.Mesh(new THREE.CircleGeometry(1.62, 96), material(NAVY));
  back.position.z = -0.131;
  back.rotation.y = Math.PI;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.07, 24, 128), material(WHITE, 0.15, 0.3));
  rim.position.z = 0.13;
  coin.add(side, face, back, rim);
  group.add(coin);

  const shapes = [
    new THREE.BoxGeometry(0.3, 0.3, 0.3),
    new THREE.SphereGeometry(0.18, 32, 32),
    new THREE.OctahedronGeometry(0.24),
    new THREE.TorusGeometry(0.16, 0.065, 16, 48),
    new THREE.IcosahedronGeometry(0.21),
  ];
  const colours = [BLUE, SKY, NAVY];
  const orbits = [
    { radius: 2.2, tiltX: -1.14, tiltZ: 0.2, speed: 0.34, count: 4 },
    { radius: 2.55, tiltX: -1.26, tiltZ: -0.3, speed: -0.22, count: 5 },
  ].map((o, k) => {
    const holder = new THREE.Group();
    holder.rotation.set(o.tiltX, 0, o.tiltZ);
    const spinner = new THREE.Group();
    holder.add(new THREE.Mesh(new THREE.TorusGeometry(o.radius, 0.008, 8, 160), new THREE.MeshBasicMaterial({ color: SKY, transparent: true, opacity: 0.55 })));
    const items = Array.from({ length: o.count }, (_, i) => {
      const mesh = new THREE.Mesh(shapes[(i + k * 2) % shapes.length]!, material(colours[(i + k) % colours.length]!));
      const a = (i / o.count) * Math.PI * 2;
      mesh.position.set(Math.cos(a) * o.radius, Math.sin(a) * o.radius, 0);
      spinner.add(mesh);
      return mesh;
    });
    holder.add(spinner);
    group.add(holder);
    return { spinner, items, speed: o.speed };
  });

  return {
    group,
    tick(time: number, x: number, y: number) {
      coin.rotation.y = Math.sin(time * 0.5) * 0.22 + x * 0.35;
      coin.rotation.x = y * 0.18;
      group.position.y = Math.sin(time * 0.8) * 0.06;
      group.rotation.y = x * 0.12;
      for (const orbit of orbits) {
        orbit.spinner.rotation.z = time * orbit.speed;
        for (const item of orbit.items) item.rotation.set(time * 0.7, time * 0.5, 0);
      }
    },
  };
}

/** Seven agents around one centre, with messages travelling between them. */
function agents() {
  const group = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 0), new THREE.MeshStandardMaterial({ color: BLUE, roughness: 0.2, metalness: 0.35, flatShading: true }));
  group.add(core);
  const lineMaterial = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.35 });
  const nodes = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2;
    const at = new THREE.Vector3(Math.cos(a) * 2.2, Math.sin(i * 2.4) * 0.75, Math.sin(a) * 2.2);
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.27, 32, 32), material(i % 2 ? SKY : NAVY));
    node.position.copy(at);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), at]), lineMaterial);
    const message = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 16), new THREE.MeshBasicMaterial({ color: BLUE }));
    group.add(line, node, message);
    return { at, node, message };
  });
  return {
    group,
    tick(time: number, x: number, y: number) {
      group.rotation.y = time * 0.22 + x * 0.5;
      group.rotation.x = 0.35 + y * 0.2;
      core.rotation.set(time * 0.4, time * 0.3, 0);
      nodes.forEach((n, i) => {
        const t = (time * 0.35 + i / 7) % 1;
        n.message.position.copy(n.at).multiplyScalar(i % 2 ? t : 1 - t);
        n.node.scale.setScalar(1 + Math.sin(time * 1.5 + i) * 0.08);
      });
    },
  };
}

export async function createScene(canvas: HTMLCanvasElement, kind: 'profile' | 'agents', photo?: string): Promise<Scene> {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xffffff, 1.8);
  key.position.set(-3, 4, 5);
  scene.add(key);

  const object = kind === 'profile' ? await profile(photo ?? '') : agents();
  scene.add(object.group);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const distance = kind === 'profile' ? 10.4 : 9.4;

  return {
    resize(width, height) {
      if (width < 2 || height < 2) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      // On narrow boxes step back so the whole object stays in view.
      camera.position.set(0, 0, distance / Math.min(1, Math.max(camera.aspect, 0.6)));
      camera.updateProjectionMatrix();
    },
    render(time, x, y) {
      object.tick(time, x, y);
      renderer.render(scene, camera);
    },
  };
}
