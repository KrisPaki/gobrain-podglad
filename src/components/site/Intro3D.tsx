// Intro 3D na wejście: tablet z ekranem gry GoBrain, nadlatujące słuchawki, fale dźwięku,
// potem kamera wlatuje w ekran i odsłania stronę. Raz na wizytę (sessionStorage),
// przycisk „Pomiń” / Esc / kliknięcie. Przy „ogranicz ruch” lub braku WebGL – nie pokazuje się.
// Treść strony jest pod spodem w HTML (prerender), więc intro nie wpływa na SEO.
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { withBase } from "@/lib/asset";
import logoImg from "@/assets/gobrain-logo-new.png";

const KEY = "gobrain_intro_seen";
const DURATION = 5.2; // s

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3));
const easeIO = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const seg = (t: number, a: number, b: number) => (t - a) / (b - a);

export default function Intro3D() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState(0); // 0 ładowanie, 1 scena, 2 znikanie
  const hostRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(KEY)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (new URLSearchParams(location.search).has("bez-intro")) return;
    } catch { return; }
    setShow(true);
  }, []);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    try { sessionStorage.setItem(KEY, "1"); } catch { /* */ }
    setPhase(2);
    window.setTimeout(() => setShow(false), 700);
  };

  // blokada przewijania + Esc
  useEffect(() => {
    if (!show) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [show]);

  useEffect(() => {
    if (!show) return;
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    const bail = window.setTimeout(() => { if (!disposed && phase === 0) finish(); }, 3500);

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;
      const small = window.innerWidth < 768;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (err) { console.error("Intro3D webgl", err); finish(); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      host.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(small ? 50 : 38, 1, 0.05, 100);

      // światło
      scene.add(new THREE.HemisphereLight(0xfff7ec, 0xd9c9a8, 1.4));
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(3, 6, 4);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.radius = 6;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x7dd3fc, 1.2);
      rim.position.set(-4, 2, -3);
      scene.add(rim);

      // podłoże tylko na cień
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.ShadowMaterial({ opacity: 0.16 }));
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = -1.25;
      ground.receiveShadow = true;
      scene.add(ground);

      /* ── TABLET ── */
      const tablet = new THREE.Group();
      const body = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.2, 0.16, 6, 0.16), new THREE.MeshStandardMaterial({ color: 0x0a1a3a, roughness: 0.35, metalness: 0.4 }));
      body.castShadow = true;
      tablet.add(body);
      const tex = new THREE.TextureLoader().load(withBase("/wp-content/themes/gobrain-faithful/dist/screenshots/game-screenshot-1.webp"));
      tex.colorSpace = THREE.SRGBColorSpace;
      const screenMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0x222222 });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.92, 1.92), screenMat);
      screen.position.z = 0.082;
      tablet.add(screen);
      const cam = new THREE.Mesh(new THREE.CircleGeometry(0.025, 16), new THREE.MeshBasicMaterial({ color: 0x334155 }));
      cam.position.set(0, 1.03, 0.082);
      tablet.add(cam);
      scene.add(tablet);

      /* ── SŁUCHAWKI ── */
      const phones = new THREE.Group();
      const orange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4, metalness: 0.1 });
      const navy = new THREE.MeshStandardMaterial({ color: 0x0a1a3a, roughness: 0.5 });
      const cushion = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 });
      const band = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.07, 16, 64, Math.PI), orange);
      band.castShadow = true;
      phones.add(band);
      const pad = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 16, 48, Math.PI * 0.5), navy);
      pad.rotation.z = Math.PI * 0.25;
      phones.add(pad);
      for (const s of [-1, 1]) {
        const cup = new THREE.Group();
        const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.26, 40), orange);
        shell.rotation.z = Math.PI / 2;
        shell.castShadow = true;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.1, 16, 40), cushion);
        ring.rotation.y = Math.PI / 2;
        ring.position.x = -s * 0.15;
        const cap = new THREE.Mesh(new THREE.CircleGeometry(0.26, 32), navy);
        cap.rotation.y = s * Math.PI / 2;
        cap.position.x = s * 0.132;
        cup.add(shell, ring, cap);
        cup.position.set(s * 1.05, -0.12, 0);
        phones.add(cup);
      }
      scene.add(phones);

      /* ── FALE DŹWIĘKU ── */
      const waves: InstanceType<typeof THREE.Mesh>[] = [];
      for (let i = 0; i < 3; i++) {
        const m = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.018, 8, 80), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x0066cc : 0xf97316, transparent: true, opacity: 0 }));
        waves.push(m);
        scene.add(m);
      }

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      setPhase(1);
      window.clearTimeout(bail);
      const start = performance.now();
      let raf = 0;
      const dist = small ? 9.5 : 7.4;
      const frame = (now: number) => {
        const t = (now - start) / 1000;
        // 1) tablet wjeżdża i obraca się (0–1.4 s)
        const a = ease(seg(t, 0, 1.4));
        tablet.position.set(0, -0.15 + (1 - a) * -2.2, 0);
        tablet.rotation.set(-0.55 + a * 0.42 + Math.sin(t * 0.8) * 0.02, (1 - a) * 1.1 - 0.18 + Math.sin(t * 0.6) * 0.04, (1 - a) * 0.25);
        screenMat.color.setScalar(0.15 + 0.85 * ease(seg(t, 0.9, 1.6)));
        // 2) słuchawki nadlatują i siadają nad tabletem (0.6–2.0 s)
        const b = ease(seg(t, 0.6, 2.0));
        phones.position.set(0.15 + (1 - b) * 2.5, 1.55 + (1 - b) * 3.2 + Math.sin(t * 2) * 0.03 * b, 0.35);
        phones.rotation.set(-0.25 + (1 - b) * 0.8, -0.35 + (1 - b) * 2.4, 0.1 - (1 - b) * 0.6);
        phones.scale.setScalar(0.9);
        // 3) fale dźwięku z nauszników (1.8–3.6 s)
        waves.forEach((w, i) => {
          const p = ((t - 1.8 - i * 0.35) % 1.2 + 1.2) % 1.2 / 1.2;
          const on = t > 1.8 + i * 0.35 && t < 3.8;
          w.position.set(0.15 + (i % 2 ? -0.95 : 0.95) * 0.9, 1.43, 0.35);
          w.rotation.y = Math.PI / 2;
          w.scale.setScalar(0.5 + p * 2.2);
          (w.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = on ? (1 - p) * 0.8 : 0;
        });
        // 4) kamera: lekki objazd, potem przelot w ekran (3.6–5.0 s)
        const orbit = Math.sin(Math.min(t, 3.6) * 0.35) * 0.6;
        const d = easeIO(seg(t, 3.6, 5.0));
        const camFrom = new THREE.Vector3(orbit, 0.9, dist);
        const screenWorld = new THREE.Vector3(0, 0, 0.6).applyMatrix4(tablet.matrixWorld);
        camera.position.lerpVectors(camFrom, screenWorld, d * 0.97);
        const look = new THREE.Vector3(0, 0.35 * (1 - d), 0).lerp(new THREE.Vector3().setFromMatrixPosition(screen.matrixWorld), d);
        camera.lookAt(look);
        phones.visible = d < 0.6;
        renderer.render(scene, camera);
        if (t >= DURATION) { finish(); return; }
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", resize);
        scene.traverse((o) => {
          const m = o as InstanceType<typeof THREE.Mesh>;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as InstanceType<typeof THREE.Material> | undefined;
          if (mat) mat.dispose();
        });
        tex.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch((err) => { console.error("Intro3D", err); finish(); });

    return () => { disposed = true; window.clearTimeout(bail); cleanup(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  return (
    <AnimatePresence>
      {show && phase < 2 && (
        <motion.div key="intro" className="fixed inset-0 z-[100] bg-[#FBF7EF]" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} onClick={finish} role="dialog" aria-label="Intro GoBrain">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,#fff_0%,#FBF7EF_60%,#F3ECDF_100%)]" />
          <div ref={hostRef} className="absolute inset-0" />
          {/* logo */}
          <motion.div className="pointer-events-none absolute inset-x-0 bottom-[9%] flex items-center justify-center gap-3" initial={{ opacity: 0, y: -10 }} animate={{ opacity: phase === 0 ? 0.6 : 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <img src={logoImg} alt="" className="h-11 w-11 rounded-xl" />
            <span className="mix-display text-4xl text-[#0a1a3a]">GoBrain</span>
          </motion.div>
          <button type="button" onClick={(e) => { e.stopPropagation(); finish(); }} className="absolute bottom-6 right-6 rounded-full bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0a1a3a] shadow ring-1 ring-[#e9dfcc] backdrop-blur hover:bg-white">
            Pomiń intro
          </button>
          {/* pasek postępu */}
          <motion.span className="absolute bottom-0 left-0 h-1 bg-orange-500" initial={{ width: "0%" }} animate={{ width: phase >= 1 ? "100%" : "8%" }} transition={{ duration: phase >= 1 ? DURATION : 0.5, ease: "linear" }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
