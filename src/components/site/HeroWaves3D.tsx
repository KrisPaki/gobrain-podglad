// Panoramiczny „krajobraz fali dźwięku” w 3D (WebGL / three.js) do tła hero.
// Siatka kropek faluje jak dźwięk, od niebieskiego do pomarańczowego, i reaguje na kursor.
// three.js ładuje się dopiero w przeglądarce; przy „ogranicz ruch” pokazuje jedną nieruchomą klatkę.
// Animacja pauzuje, gdy hero jest poza ekranem lub karta jest ukryta.
import { useEffect, useRef } from "react";

const VERT = /* glsl */ `
uniform float uTime;
uniform vec2 uMouse;
uniform float uSize;
attribute float aRand;
varying float vX;
varying float vFade;
varying float vH;
void main() {
  vec3 p = position;
  float t = uTime;
  // kilka fal o różnych długościach – jak widmo dźwięku
  float h = sin(p.x * 0.22 + t * 0.9) * 0.8
          + sin(p.x * 0.07 - t * 0.5 + p.z * 0.18) * 1.3
          + sin(p.z * 0.35 + t * 0.7) * 0.35;
  // fala rozchodząca się od kursora
  float d = distance(p.xz, uMouse);
  h += sin(d * 1.4 - t * 3.0) * exp(-d * 0.22) * 1.3;
  p.y += h;
  vH = h;
  vX = (p.x + 30.0) / 60.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = -mv.z;
  vFade = smoothstep(46.0, 10.0, depth);
  gl_PointSize = uSize * (0.7 + aRand * 0.6) * (14.0 / depth);
}`;

const FRAG = /* glsl */ `
varying float vX;
varying float vFade;
varying float vH;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  vec3 blue = vec3(0.0, 0.40, 0.80);
  vec3 sky = vec3(0.22, 0.74, 0.97);
  vec3 orange = vec3(0.976, 0.45, 0.086);
  vec3 col = mix(blue, sky, smoothstep(0.0, 0.5, vX));
  col = mix(col, orange, smoothstep(0.45, 1.0, vX));
  col = mix(col, vec3(1.0), clamp(vH * 0.18, 0.0, 0.35));
  float a = smoothstep(0.5, 0.15, r) * vFade;
  gl_FragColor = vec4(col, a);
}`;

export default function HeroWaves3D({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.innerWidth < 768;

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
      camera.position.set(0, 2.4, 12);
      camera.lookAt(0, -0.5, -6);

      // siatka kropek: szeroka (panorama) i głęboka
      const NX = small ? 120 : 220, NZ = small ? 46 : 70;
      const W = 60, D = 40;
      const pos = new Float32Array(NX * NZ * 3);
      const rnd = new Float32Array(NX * NZ);
      let k = 0;
      for (let z = 0; z < NZ; z++) for (let x = 0; x < NX; x++) {
        pos[k * 3] = (x / (NX - 1) - 0.5) * W;
        pos[k * 3 + 1] = 0;
        pos[k * 3 + 2] = 6 - (z / (NZ - 1)) * D;
        rnd[k] = Math.random();
        k++;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
      const uniforms = {
        uTime: { value: 4 },
        uMouse: { value: new THREE.Vector2(999, 999) },
        uSize: { value: small ? 7 : 9 },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true, depthWrite: false });
      const pts = new THREE.Points(geo, mat);
      pts.position.y = -2.2;
      scene.add(pts);

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      // kursor → punkt na płaszczyźnie fali
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 2.2);
      const hit = new THREE.Vector3();
      const target = new THREE.Vector2(999, 999);
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const r = host.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1, ny = -((e.clientY - r.top) / r.height) * 2 + 1;
        if (ny < -1 || ny > 1) return;
        ray.setFromCamera(new THREE.Vector2(nx, ny), camera);
        if (ray.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.z);
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let raf = 0, visible = true, last = performance.now();
      const camBase = camera.position.clone();
      const tick = (now: number) => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) { last = now; return; }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        uniforms.uTime.value += dt;
        uniforms.uMouse.value.lerp(target, 0.06);
        // delikatny „oddech” kamery = efekt panoramy
        camera.position.x = camBase.x + Math.sin(uniforms.uTime.value * 0.15) * 1.6;
        camera.lookAt(0, -0.5, -6);
        renderer.render(scene, camera);
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      io.observe(host);
      if (reduce) renderer.render(scene, camera);
      else raf = requestAnimationFrame(tick);
      requestAnimationFrame(() => host.classList.add("opacity-100"));

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect(); ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        geo.dispose(); mat.dispose(); renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => { /* brak WebGL – zostaje samo tło */ });

    return () => { disposed = true; cleanup(); };
  }, []);

  return <div ref={hostRef} aria-hidden="true" className={`pointer-events-none opacity-0 transition-opacity duration-[1500ms] ${className}`} />;
}
