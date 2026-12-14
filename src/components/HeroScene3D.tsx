import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FileText, X } from 'lucide-react';
import { AVATAR_INTRO, HERO_HOTSPOTS, RESUME_PDF_URL } from '../data/portfolioData';
import { buildHeroDiorama, type HeroDioramaHandle, type HeroHotspotId } from '../three/heroDiorama';
import {
  createStudioEnvironment,
  detectSoftwareWebGL,
  disposeObject3D,
} from '../three/webglUtils';

const _pointer = new THREE.Vector2();

export function HeroScene3D() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedHotspot, setSelectedHotspot] = useState<HeroHotspotId>('avatar');
  const [introOpen, setIntroOpen] = useState<boolean>(false);
  const [webglFallback, setWebglFallback] = useState(false);

  const selectedRef = useRef<HeroHotspotId>(selectedHotspot);
  const dioramaRef = useRef<HeroDioramaHandle | null>(null);
  const requestRenderRef = useRef<() => void>(() => {});

  selectedRef.current = selectedHotspot;

  useEffect(() => {
    dioramaRef.current?.highlightPart(selectedHotspot);
    requestRenderRef.current();
  }, [selectedHotspot]);

  useEffect(() => {
    if (!introOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIntroOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [introOpen]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D Desk Diorama with Jainil working on a dual-monitor workstation, 4U server rack, UTM firewall, and coffee mug. Click the avatar to view intro.',
    );
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgHex = 0x0d1322;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.Fog(bgHex, 9, 20);

    const envTex = createStudioEnvironment(renderer);
    scene.environment = envTex;

    // 3-point warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xbae6fd, 0x1e293b, 0.92);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3e0, 2.25);
    keyLight.position.set(4.5, 6.2, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -3.8;
    keyLight.shadow.camera.right = 3.8;
    keyLight.shadow.camera.top = 3.8;
    keyLight.shadow.camera.bottom = -3.8;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.2);
    rimLight.position.set(-4.5, 3.4, -4.0);
    scene.add(rimLight);

    // Camera framed on the seated avatar & desk cleanly above the bottom inspection bar
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 45);
    camera.position.set(4.1, 2.75, 5.45);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0.02, -0.34, 0.08);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.autoRotate = !isSoftwareGl;
    controls.autoRotateSpeed = 0.48;
    controls.update();

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const diorama = buildHeroDiorama(maxAniso, isSoftwareGl);
    diorama.highlightPart(selectedRef.current);
    scene.add(diorama.root);
    dioramaRef.current = diorama;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting: clicking the 3D avatar opens Jainil's personal intro
    const raycaster = new THREE.Raycaster();
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 60) return;
      lastHoverCheck = now;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(diorama.interactables, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(diorama.interactables, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData.hotspotId as HeroHotspotId | undefined;
        if (hitId) {
          setSelectedHotspot(hitId);
          if (hitId === 'avatar') {
            setIntroOpen(true);
          } else {
            setIntroOpen(false);
          }
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglFallback(true);
    };
    const onContextRestored = () => {
      setWebglFallback(false);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let inView = true;
    const startTimeMs = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (!isSoftwareGl) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        controls.update();
        renderer.render(scene, camera);
        afterDraw(() => {
          renderBusy = false;
          if (renderDirty) requestRender();
        });
      });
    }
    requestRenderRef.current = requestRender;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tickGpu() {
      if (disposed) return;
      if (inView) {
        const elapsed = (performance.now() - startTimeMs) / 1000;
        if (!reducedMotion) {
          diorama.updateIdle(elapsed);
        }
        controls.update();
        renderer.render(scene, camera);
      }
      frameId = requestAnimationFrame(tickGpu);
    }

    const onControlsChange = () => {
      if (isSoftwareGl) requestRender();
    };
    controls.addEventListener('change', onControlsChange);

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const nw = Math.max(container.clientWidth, 280);
      const nh = Math.max(container.clientHeight, 280);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
      if (isSoftwareGl) requestRender();
    });
    resizeObserver.observe(container);

    if (isSoftwareGl) {
      diorama.updateIdle(0.5);
      requestRender();
    } else {
      frameId = requestAnimationFrame(tickGpu);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      controls.removeEventListener('change', onControlsChange);
      controls.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeObject3D(diorama.root);
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const activeInfo = HERO_HOTSPOTS.find((h) => h.id === selectedHotspot) ?? HERO_HOTSPOTS[0];

  const handleSelectHotspot = (id: HeroHotspotId) => {
    setSelectedHotspot(id);
    if (id === 'avatar') {
      setIntroOpen(true);
    } else {
      setIntroOpen(false);
    }
  };

  return (
    <>
      <div
        data-testid="hero-3d-stage"
        data-active-hotspot={selectedHotspot}
        className="relative flex h-[450px] sm:h-[510px] lg:h-[560px] w-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1322]"
      >
        {!webglFallback ? (
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
            <p className="font-display text-lg font-bold text-white">
              Interactive 3D Infrastructure Station
            </p>
            <p className="mt-2 max-w-sm text-sm text-slate-400">
              WebGL rendering is paused in this browser. Click Jainil (Intro) below to read my introduction.
            </p>
          </div>
        )}

        {/* Top-left interaction hint (solid/rgba surface, no backdrop-filter over WebGL) */}
        <div className="pointer-events-none absolute top-3.5 left-3.5 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs font-medium text-slate-200 border border-slate-700/80">
          Drag to orbit 360° · Click the 3D avatar at the desk for my intro
        </div>

        {/* Bottom inspection strip */}
        <div className="absolute inset-x-3 bottom-3 rounded-xl border border-slate-700/90 bg-[#0B1120]/95 p-3.5 shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="3D Desk Components">
              {HERO_HOTSPOTS.map((spot) => {
                const active = spot.id === selectedHotspot;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectHotspot(spot.id)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-sky-500 ${
                      active
                        ? 'bg-sky-500 text-slate-950'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {spot.label}
                  </button>
                );
              })}
            </div>

            {selectedHotspot === 'avatar' && (
              <button
                type="button"
                onClick={() => setIntroOpen(true)}
                className="text-xs font-semibold text-sky-400 hover:text-sky-300 whitespace-nowrap"
              >
                Open Full Intro
              </button>
            )}
          </div>

          <div className="mt-2.5">
            <p className="text-sm font-semibold text-slate-50">{activeInfo.title}</p>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{activeInfo.detail}</p>
          </div>
        </div>
      </div>

      {/* Personal Intro Dialog triggered by clicking the 3D Avatar */}
      {introOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="avatar-intro-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4"
          onClick={() => setIntroOpen(false)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-slate-700 bg-[#111827] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-sky-400">{AVATAR_INTRO.role}</p>
                <h2
                  id="avatar-intro-title"
                  className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-white"
                >
                  {AVATAR_INTRO.greeting}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                aria-label="Close intro dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">{AVATAR_INTRO.summary}</p>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400"
              >
                <FileText className="h-4 w-4" />
                <span>Resume PDF</span>
              </a>
              <a
                href="#about"
                onClick={() => setIntroOpen(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800"
              >
                Go to About
              </a>
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
