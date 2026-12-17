// Intro 3D na wejście: tablet z animowaną grą GoBrain, słuchawki lądujące obok (z kablem do tabletu),
// fale dźwięku, potem kamera wlatuje w ekran i odsłania stronę. U góry logo i hasło strony.
// Raz na wizytę (sessionStorage), „Pomiń intro” / Esc / kliknięcie. Przy „ogranicz ruch” lub braku WebGL – brak intro.
// Treść strony jest pod spodem w HTML (prerender), więc intro nie wpływa na SEO.
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cmsText } from "@/wordpress-cms";
import logoImg from "@/assets/gobrain-logo-new.png";
import BrandMark from "@/components/site/BrandMark";
import { gb } from "@/components/site/brand";

const KEY = "gobrain_intro_seen";
const DURATION = 5.6; // s

const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3));
const easeIO = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const bounce = (t: number) => {
  if (t <= 0) return 0; if (t >= 1) return 1;
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
};
const seg = (t: number, a: number, b: number) => (t - a) / (b - a);

/* ── Ekran tabletu: mała gra rysowana na canvasie, odświeżana co klatkę ── */
function makeScreen(logo: HTMLImageElement) {
  const W = 768, H = 504;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d")!;
  const stars = Array.from({ length: 7 }, (_, i) => ({ x: 120 + i * 85, y: 120 + (i % 3) * 30, p: i * 0.37 }));
  const draw = (t: number) => {
    // niebo
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, "#7dd3fc"); sky.addColorStop(1, "#d9f99d");
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    // słońce
    g.fillStyle = "#fde68a"; g.beginPath(); g.arc(W - 120, 130, 46, 0, Math.PI * 2); g.fill();
    // chmury
    g.fillStyle = "rgba(255,255,255,.9)";
    for (const [cx, cy, s] of [[180 + ((t * 18) % 900) - 120, 150, 1], [520 + ((t * 12) % 900) - 400, 95, 0.8]] as const) {
      g.beginPath(); g.ellipse(cx, cy, 60 * s, 22 * s, 0, 0, Math.PI * 2); g.ellipse(cx + 35 * s, cy - 14 * s, 40 * s, 22 * s, 0, 0, Math.PI * 2); g.fill();
    }
    // wzgórza
    g.fillStyle = "#34d399"; g.beginPath(); g.ellipse(200, H + 40, 380, 150, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#10b981"; g.beginPath(); g.ellipse(620, H + 60, 360, 150, 0, 0, Math.PI * 2); g.fill();
    // górny pasek: logo + XP + puchar
    g.fillStyle = "rgba(255,255,255,.92)";
    g.beginPath(); g.roundRect(22, 20, 220, 60, 30); g.fill();
    if (logo.complete && logo.naturalWidth) g.drawImage(logo, 32, 26, 48, 48);
    g.fillStyle = "#0a1a3a"; g.font = "900 30px Inter, system-ui, sans-serif"; g.textBaseline = "middle";
    (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "-0.6px";
    g.fillText("GoBrain", 90, 51);
    (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = "0px";
    g.fillStyle = "rgba(255,255,255,.7)"; g.beginPath(); g.roundRect(270, 38, 340, 24, 12); g.fill();
    const xp = Math.min(1, (t % 4) / 3.2);
    const xg = g.createLinearGradient(270, 0, 610, 0); xg.addColorStop(0, "#fbbf24"); xg.addColorStop(1, "#f97316");
    g.fillStyle = xg; g.beginPath(); g.roundRect(270, 38, Math.max(24, 340 * xp), 24, 12); g.fill();
    const full = xp >= 1;
    g.save(); g.translate(W - 70, 50); if (full) g.scale(1.15 + Math.sin(t * 20) * 0.08, 1.15 + Math.sin(t * 20) * 0.08);
    g.fillStyle = "#fff"; g.beginPath(); g.roundRect(-30, -30, 60, 60, 16); g.fill();
    g.fillStyle = "#f59e0b"; g.beginPath(); g.moveTo(-14, -14); g.lineTo(14, -14); g.lineTo(10, 4); g.lineTo(-10, 4); g.closePath(); g.fill();
    g.fillRect(-3, 4, 6, 8); g.fillRect(-10, 12, 20, 5);
    g.restore();
    // gwiazdki
    for (const s of stars) {
      const k = ((t * 0.8 + s.p) % 1);
      g.save(); g.globalAlpha = Math.sin(k * Math.PI); g.translate(s.x, s.y + 30 - k * 40); g.rotate(k * 3);
      g.fillStyle = "#facc15"; g.beginPath();
      for (let i = 0; i < 10; i++) { const r = i % 2 ? 7 : 16, a = (i / 10) * Math.PI * 2 - Math.PI / 2; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      g.closePath(); g.fill(); g.restore();
    }
    // nutki
    g.fillStyle = "#1d4ed8"; g.font = "700 40px system-ui, sans-serif";
    for (let i = 0; i < 3; i++) { const k = ((t * 0.6 + i / 3) % 1); g.globalAlpha = Math.sin(k * Math.PI); g.fillText("♪", 560 + i * 40 - k * 60, 330 - k * 120); }
    g.globalAlpha = 1;
    // postać skacze
    const jump = Math.abs(Math.sin(t * 3.2)) * 70;
    const cx = W / 2, cy = H - 120 - jump;
    g.fillStyle = "rgba(0,0,0,.15)"; g.beginPath(); g.ellipse(cx, H - 72, 50 - jump * 0.3, 10, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#f59e0b"; g.beginPath(); g.arc(cx, cy, 56, 0, Math.PI * 2); g.fill();
    g.strokeStyle = "#0a1a3a"; g.lineWidth = 7; g.beginPath(); g.arc(cx, cy - 6, 62, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
    g.fillStyle = "#0a1a3a"; g.beginPath(); g.roundRect(cx - 74, cy - 18, 20, 34, 8); g.roundRect(cx + 54, cy - 18, 20, 34, 8); g.fill();
    g.beginPath(); g.arc(cx - 18, cy - 10, 7, 0, Math.PI * 2); g.arc(cx + 18, cy - 10, 7, 0, Math.PI * 2); g.fill();
    g.lineWidth = 6; g.beginPath(); g.arc(cx, cy + 6, 22, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  };
  draw(0);
  return { cv, draw };
}

export default function Intro3D() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState(0); // 0 ładowanie, 1 scena, 2 znikanie
  const hostRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const title = cmsText("pages/HomePage.tsx", "80c6488f51c741", "Poprawa koncentracji i pamięci słuchowej");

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

  useEffect(() => {
    if (!show) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") finish(); };
    window.addEventListener("keydown", onKey);
    return () => { document.documentElement.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  useEffect(() => {
    if (!show) return;
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    let started = false;
    const bail = window.setTimeout(() => { if (!disposed && !started) finish(); }, 3500);

    (async () => {
      const THREE = await import("three");
      const { RoundedBoxGeometry } = await import("three/examples/jsm/geometries/RoundedBoxGeometry.js");
      if (disposed) return;
      const small = window.innerWidth < 768;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch { finish(); return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFShadowMap;
      host.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(small ? 48 : 36, 1, 0.05, 100);

      scene.add(new THREE.HemisphereLight(0xfff7ec, 0xd9c9a8, 1.3));
      const key = new THREE.DirectionalLight(0xffffff, 2.4);
      key.position.set(3, 7, 5);
      key.castShadow = true;
      key.shadow.mapSize.set(1024, 1024);
      key.shadow.camera.left = -6; key.shadow.camera.right = 6; key.shadow.camera.top = 6; key.shadow.camera.bottom = -6;
      scene.add(key);
      const rim = new THREE.DirectionalLight(0x93c5fd, 1.4);
      rim.position.set(-5, 3, -4);
      scene.add(rim);

      const FLOOR = -1.25;
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.18 }));
      ground.rotation.x = -Math.PI / 2;
      ground.position.y = FLOOR;
      ground.receiveShadow = true;
      scene.add(ground);

      const logo = new Image();
      logo.src = logoImg;

      /* ── TABLET ── */
      const tablet = new THREE.Group();
      const body = new THREE.Mesh(new RoundedBoxGeometry(3.2, 2.2, 0.16, 6, 0.16), new THREE.MeshStandardMaterial({ color: 0x0a1a3a, roughness: 0.3, metalness: 0.45 }));
      body.castShadow = true;
      tablet.add(body);
      const scr = makeScreen(logo);
      const tex = new THREE.CanvasTexture(scr.cv);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      const screenMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, color: 0x222222 });
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 1.94), screenMat);
      screen.position.z = 0.082;
      tablet.add(screen);
      // szkło: lekki odblask
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.96, 1.94), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.06, roughness: 0.05, metalness: 0, clearcoat: 1 }));
      glass.position.z = 0.085;
      tablet.add(glass);
      const camDot = new THREE.Mesh(new THREE.CircleGeometry(0.025, 16), new THREE.MeshBasicMaterial({ color: 0x334155 }));
      camDot.position.set(0, 1.03, 0.082);
      tablet.add(camDot);
      // podpórka z tyłu
      const stand = new THREE.Mesh(new RoundedBoxGeometry(1.0, 1.5, 0.08, 3, 0.04), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }));
      stand.position.set(0, -0.55, -0.42);
      stand.rotation.x = 0.55;
      stand.castShadow = true;
      tablet.add(stand);
      scene.add(tablet);
      const TAB_X = small ? 0 : -0.75;
      const JACK = new THREE.Vector3(1.6, -0.85, 0); // gniazdo – prawy dolny róg (lokalnie)

      /* ── SŁUCHAWKI (nauszne) ── */
      const phones = new THREE.Group();
      const orange = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.15 });
      const navy = new THREE.MeshStandardMaterial({ color: 0x0a1a3a, roughness: 0.45, metalness: 0.2 });
      const leather = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });
      const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.25, metalness: 0.9 });
      const R = 1.18; // promień pałąka
      const arc = (r: number, a0: number, a1: number, z = 0) => new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => { const a = a0 + (a1 - a0) * (i / 23); return new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, z); }));
      // pałąk (zewnętrzny, pomarańczowy) + poduszka (granatowa, szersza)
      const band = new THREE.Mesh(new THREE.TubeGeometry(arc(R, 0.08, Math.PI - 0.08), 80, 0.055, 14), orange);
      band.castShadow = true;
      const padGeo = new THREE.TubeGeometry(arc(R - 0.1, 0.3 * Math.PI, 0.7 * Math.PI), 40, 0.085, 14);
      const pad = new THREE.Mesh(padGeo, leather);
      pad.scale.z = 1.7;
      phones.add(band, pad);
      // logo na muszli
      const logoTex = new THREE.TextureLoader().load(logoImg);
      logoTex.colorSpace = THREE.SRGBColorSpace;
      // profil muszli (lathe) – zaokrąglona „miseczka”
      const shellGeo = new THREE.LatheGeometry([
        new THREE.Vector2(0.0, 0.17), new THREE.Vector2(0.28, 0.17), new THREE.Vector2(0.4, 0.14), new THREE.Vector2(0.46, 0.06),
        new THREE.Vector2(0.47, -0.04), new THREE.Vector2(0.44, -0.1), new THREE.Vector2(0.4, -0.12),
      ], 48);
      for (const s of [-1, 1]) {
        const side = new THREE.Group();
        // suwak regulacji
        const slider = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.42, 12), metal);
        slider.position.set(s * R, -0.12, 0);
        side.add(slider);
        // widełki wokół muszli
        const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.035, 12, 40, Math.PI), metal);
        yoke.rotation.y = Math.PI / 2;
        yoke.position.set(s * R, -0.85, 0);
        side.add(yoke);
        // muszla
        const cup = new THREE.Group();
        const shell = new THREE.Mesh(shellGeo, orange);
        shell.castShadow = true;
        const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.12, 18, 48), leather);
        cushion.rotation.x = Math.PI / 2;
        cushion.position.y = -0.15;
        cushion.scale.z = 0.8;
        const cap = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), new THREE.MeshStandardMaterial({ color: 0xffffff, map: logoTex, roughness: 0.4 }));
        cap.rotation.x = -Math.PI / 2;
        cap.position.y = 0.172;
        const capRing = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.02, 10, 48), navy);
        capRing.rotation.x = Math.PI / 2;
        capRing.position.y = 0.172;
        cup.add(shell, cushion, cap, capRing);
        // oś muszli wzdłuż X, poduszka do środka
        cup.rotation.z = s * -Math.PI / 2;
        cup.position.set(s * R, -0.85, 0);
        side.add(cup);
        phones.add(side);
      }
      phones.scale.setScalar(small ? 0.72 : 0.85);
      scene.add(phones);
      const REST = small
        ? { p: new THREE.Vector3(0.35, 0, 1.55), ry: -0.35 }
        : { p: new THREE.Vector3(2.35, 0, 0.75), ry: -0.75 };
      REST.p.y = FLOOR + (0.85 + 0.47) * phones.scale.x - 0.02; // muszle stoją na blacie

      /* ── KABEL słuchawki → tablet ── */
      const cableMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
      const cable = new THREE.Mesh(new THREE.BufferGeometry(), cableMat);
      cable.castShadow = true;
      scene.add(cable);
      const leftCupLocal = new THREE.Vector3(-R, -1.2, 0);

      /* ── FALE ── */
      const waves: InstanceType<typeof THREE.Mesh>[] = [];
      for (let i = 0; i < 4; i++) {
        const m = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.02, 8, 80), new THREE.MeshBasicMaterial({ color: i % 2 ? 0x0066cc : 0xf97316, transparent: true, opacity: 0 }));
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
      started = true;
      window.clearTimeout(bail);
      const start = performance.now();
      let raf = 0;
      const dist = small ? 10.5 : 8.6;
      const lookBase = new THREE.Vector3(small ? 0 : 0.2, small ? 0.9 : 0.55, 0);
      const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3();
      let lastCable = -1;

      const frame = (now: number) => {
        const t = (now - start) / 1000;
        // 1) tablet wjeżdża i obraca się (0–1.4 s)
        const a = ease(seg(t, 0, 1.4));
        tablet.position.set(TAB_X, -0.05 + (1 - a) * -2.4, 0);
        tablet.rotation.set(-0.14 + (1 - a) * -0.5, (1 - a) * 1.0 + (small ? 0 : 0.18) + Math.sin(t * 0.6) * 0.02, (1 - a) * 0.2);
        tablet.updateMatrixWorld();
        screenMat.color.setScalar(0.15 + 0.85 * ease(seg(t, 0.8, 1.5)));
        scr.draw(t);
        tex.needsUpdate = true;
        // 2) słuchawki spadają i lądują z odbiciem (0.7–2.1 s)
        const b = seg(t, 0.7, 2.1);
        const fall = bounce(b);
        phones.position.set(REST.p.x + (1 - ease(b)) * 1.2, REST.p.y + (1 - fall) * 4.5, REST.p.z);
        phones.rotation.set((1 - ease(b)) * 0.9, REST.ry + (1 - ease(b)) * 2.6, (1 - ease(b)) * -0.5);
        phones.updateMatrixWorld();
        // kabel (przeliczany co kilka klatek, gdy słuchawki są w ruchu)
        if (t < 2.3 || lastCable < 0) {
          if (now - lastCable > 60) {
            lastCable = now;
            const from = tmpA.copy(leftCupLocal).applyMatrix4(phones.matrixWorld);
            const to = tmpB.copy(JACK).applyMatrix4(tablet.matrixWorld);
            const mid1 = new THREE.Vector3().lerpVectors(from, to, 0.33); mid1.y = FLOOR + 0.03;
            const mid2 = new THREE.Vector3().lerpVectors(from, to, 0.7); mid2.y = FLOOR + 0.03; mid2.z += 0.5;
            const curve = new THREE.CatmullRomCurve3([from.clone(), mid1, mid2, to.clone()]);
            cable.geometry.dispose();
            cable.geometry = new THREE.TubeGeometry(curve, 60, 0.022, 8);
          }
        }
        cable.visible = t > 0.9;
        // 3) fale z muszli (2.0–4.0 s)
        waves.forEach((w, i) => {
          const p = (((t - 2.0 - i * 0.3) % 1.2) + 1.2) % 1.2 / 1.2;
          const on = t > 2.0 + i * 0.3 && t < 4.1;
          const s = i % 2 ? -1 : 1;
          tmpA.set(s * R * 1.35, -0.85, 0).applyMatrix4(phones.matrixWorld);
          w.position.copy(tmpA);
          w.rotation.set(0, REST.ry + Math.PI / 2, 0);
          w.scale.setScalar(0.6 + p * 2.2);
          (w.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = on ? (1 - p) * 0.85 : 0;
        });
        // 4) kamera: objazd, potem przelot w ekran (3.9–5.4 s)
        const orbit = Math.sin(Math.min(t, 3.9) * 0.4) * 0.7;
        const d = easeIO(seg(t, 3.9, 5.4));
        const camFrom = tmpA.set(orbit + (small ? 0 : 0.2), 1.6, dist);
        const screenWorld = tmpB.set(0, 0, 0.55).applyMatrix4(tablet.matrixWorld);
        camera.position.lerpVectors(camFrom, screenWorld, d * 0.98);
        const screenPos = new THREE.Vector3().setFromMatrixPosition(screen.matrixWorld);
        camera.lookAt(new THREE.Vector3().lerpVectors(lookBase, screenPos, d));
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
        tex.dispose(); logoTex.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch((err) => { console.error("Intro3D", err); finish(); });

    return () => { disposed = true; window.clearTimeout(bail); cleanup(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show]);

  return (
    <AnimatePresence>
      {gb(show && phase < 2 && (
        <motion.div key="intro" className="fixed inset-0 z-[100] bg-[#FBF7EF]" initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} onClick={finish} role="dialog" aria-label="Intro GoBrain">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_55%,#fff_0%,#FBF7EF_60%,#F3ECDF_100%)]" />
          <div ref={hostRef} className="absolute inset-0" />
          {/* logo + hasło */}
          <div className="pointer-events-none absolute inset-x-0 top-[6%] flex flex-col items-center px-6 text-center">
            <motion.div className="flex items-center gap-3" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
              <BrandMark tagline logoClassName="h-12 w-12 md:h-14 md:w-14" textClassName="text-5xl md:text-6xl text-[#0a1a3a]" />
            </motion.div>
            <motion.p className="mix-display mt-3 max-w-2xl text-[1.7rem] leading-tight text-[#0a1a3a]/85 md:text-4xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 14 }} transition={{ duration: 0.9, delay: 1.1 }}>
              {gb(title)}
            </motion.p>
            <motion.span className="mt-3 block h-1 rounded-full bg-orange-500" initial={{ width: 0 }} animate={{ width: phase >= 1 ? 120 : 0 }} transition={{ duration: 0.9, delay: 1.6 }} />
          </div>
          <button type="button" onClick={(e) => { e.stopPropagation(); finish(); }} className="absolute bottom-6 right-6 rounded-full bg-white/85 px-5 py-2.5 text-sm font-semibold text-[#0a1a3a] shadow ring-1 ring-[#e9dfcc] backdrop-blur hover:bg-white">
            Pomiń intro
          </button>
          <motion.span className="absolute bottom-0 left-0 h-1 bg-orange-500" initial={{ width: "0%" }} animate={{ width: phase >= 1 ? "100%" : "8%" }} transition={{ duration: phase >= 1 ? DURATION : 0.5, ease: "linear" }} />
        </motion.div>
      ))}
    </AnimatePresence>
  );
}
