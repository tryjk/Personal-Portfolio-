import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

/**
 * Detects CPU/software WebGL renderers (SwiftShader, llvmpipe, WARP)
 * from the WebGL renderer string, never the user agent.
 */
export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = true;
    return true;
  }
}

export function createStudioEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
  pmremGenerator.dispose();
  return envTex;
}

export function createContactShadowPlane(radius = 2.8, opacity = 0.42): THREE.Mesh {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.06, size / 2, size / 2, size * 0.48);
    grad.addColorStop(0, 'rgba(2, 6, 23, 0.92)');
    grad.addColorStop(0.45, 'rgba(2, 6, 23, 0.45)');
    grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const geo = new THREE.CircleGeometry(radius, 48);
  geo.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.012;
  mesh.renderOrder = 1;
  return mesh;
}

export function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 1) {
      const shade = 112 + Math.floor(((Math.sin(y * 1.7) * 0.5 + 0.5) * 32) + ((y * 37) % 19) - 9);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, w, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createVentedBezelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1b2434';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#090d16';
    for (let row = 0; row < 14; row += 1) {
      for (let col = 0; col < 28; col += 1) {
        const x = 14 + col * 17.5 + (row % 2 === 0 ? 0 : 8.5);
        const y = 16 + row * 16.5;
        ctx.beginPath();
        ctx.arc(x, y, 4.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, w - 8, h - 8);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createTerminalScreenTexture(
  header: string,
  lines: string[],
  accentHex: string,
  maxAnisotropy: number,
  vertical = false,
): THREE.CanvasTexture {
  const w = vertical ? 320 : 512;
  const h = vertical ? 512 : 300;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#070b14';
    ctx.fillRect(0, 0, w, h);

    // Top bar
    ctx.fillStyle = '#111b2e';
    ctx.fillRect(0, 0, w, 34);
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 32, w, 2);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 14px monospace';
    ctx.fillText(header, 16, 22);

    // Subtle grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.08)';
    ctx.lineWidth = 1;
    for (let y = 56; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(12, y);
      ctx.lineTo(w - 12, y);
      ctx.stroke();
    }

    // Telemetry bars
    ctx.fillStyle = '#132038';
    ctx.fillRect(16, 48, w - 32, 42);
    ctx.fillStyle = accentHex;
    ctx.fillRect(24, 62, (w - 48) * 0.86, 6);
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(24, 76, (w - 48) * 0.96, 6);

    // Lines
    ctx.font = '13px monospace';
    lines.forEach((line, idx) => {
      const y = 118 + idx * 24;
      if (y > h - 18) return;
      ctx.fillStyle = idx % 3 === 0 ? accentHex : idx % 3 === 1 ? '#cbd5e1' : '#86efac';
      ctx.fillText(line, 18, y);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createPcbTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0d2b24';
    ctx.fillRect(0, 0, w, h);

    // Copper traces
    ctx.strokeStyle = '#1e6e58';
    ctx.lineWidth = 2;
    for (let i = 0; i < 36; i += 1) {
      const y = 24 + i * 13;
      ctx.beginPath();
      ctx.moveTo(20, y);
      ctx.lineTo(140 + (i % 5) * 28, y);
      ctx.lineTo(180 + (i % 5) * 28, y + (i % 2 === 0 ? 18 : -18));
      ctx.lineTo(w - 24, y + (i % 2 === 0 ? 18 : -18));
      ctx.stroke();
    }

    // Gold vias
    ctx.fillStyle = '#d4a64a';
    for (let x = 40; x < w - 30; x += 48) {
      for (let y = 40; y < h - 30; y += 52) {
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createOledDisplayTexture(lines: string[], maxAnisotropy: number): THREE.CanvasTexture {
  const w = 256;
  const h = 96;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#040a14';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(3, 3, w - 6, h - 6);
    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 16px monospace';
    lines.forEach((line, idx) => {
      ctx.fillStyle = idx === 0 ? '#38bdf8' : '#e2e8f0';
      ctx.fillText(line, 14, 30 + idx * 24);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((node) => {
    if ((node as THREE.Mesh).isMesh) {
      const mesh = node as THREE.Mesh;
      if (mesh.geometry) geometries.add(mesh.geometry);
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      mats.forEach((m) => {
        if (!m) return;
        materials.add(m);
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) textures.add(std.map);
        if (std.bumpMap) textures.add(std.bumpMap);
        if (std.roughnessMap) textures.add(std.roughnessMap);
        if (std.emissiveMap) textures.add(std.emissiveMap);
      });
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}
