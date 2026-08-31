import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import heroTrophy from '../../assets/hero/hero.webp'; 

const premiumEase = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  navbarHeight?: number;
}

function useThreeJS() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if ((window as any).THREE) {
      setLoaded(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.async = true;
    script.onload = () => setLoaded(true);
    document.head.appendChild(script);
  }, []);
  return loaded;
}

export function Hero({ navbarHeight = 88 }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState(false);
  const threeLoaded = useThreeJS();

  // Smooth pointer for 3D tilt
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotX = useSpring(useTransform(rawY, [-0.5, 0.5], [10, -10]), { stiffness: 120, damping: 18 });
  const rotY = useSpring(useTransform(rawX, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 });
  const glareX = useSpring(useTransform(rawX, [-0.5, 0.5], [15, 85]), { stiffness: 100, damping: 20 });
  const glareY = useSpring(useTransform(rawY, [-0.5, 0.5], [20, 80]), { stiffness: 100, damping: 20 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const yStage = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  const setPointer = useCallback((clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rawX.set((clientX - r.left) / r.width - 0.5);
    rawY.set((clientY - r.top) / r.height - 0.5);
  }, [rawX, rawY]);

  const resetPointer = useCallback(() => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  // Background only: particles + soft volumetric beams (no fake 3D human)
  useEffect(() => {
    if (!threeLoaded || !canvasRef.current) return;
    const THREE = (window as any).THREE;
    const canvas = canvasRef.current;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 6;

    // Soft white spotlight haze (two planes)
    const makeBeam = (x: number, rotZ: number) => {
      const geo = new THREE.PlaneGeometry(3.2, 10);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.04,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, 1, -2);
      mesh.rotation.z = rotZ;
      scene.add(mesh);
      return mesh;
    };
    const beamL = makeBeam(-1.2, 0.35);
    const beamR = makeBeam(1.2, -0.35);

    // Dust motes
    const COUNT = 160;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(COUNT * 3);
    const speed = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 8;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      speed[i] = 0.003 + Math.random() * 0.008;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));

    const dot = document.createElement('canvas');
    dot.width = 32;
    dot.height = 32;
    const dctx = dot.getContext('2d')!;
    const g = dctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, 'rgba(255,255,255,0.9)');
    g.addColorStop(0.4, 'rgba(255,255,255,0.25)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    dctx.fillStyle = g;
    dctx.fillRect(0, 0, 32, 32);
    const tex = new THREE.CanvasTexture(dot);

    const points = new THREE.Points(
      geo,
      new THREE.PointsMaterial({
        size: 0.08,
        map: tex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.85,
      })
    );
    scene.add(points);

    let raf = 0;
    const clock = new THREE.Clock();
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      beamL.material.opacity = 0.035 + Math.sin(t * 0.7) * 0.012;
      beamR.material.opacity = 0.035 + Math.cos(t * 0.6) * 0.012;

      const arr = points.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < COUNT; i++) {
        arr[i * 3 + 1] += speed[i];
        if (arr[i * 3 + 1] > 4) arr[i * 3 + 1] = -4;
      }
      points.geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };
    tick();

    const onResize = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, [threeLoaded]);

  return (
    <motion.section
      ref={containerRef}
      style={{ opacity, paddingTop: navbarHeight + 24 }}
      className="relative w-full min-h-screen overflow-hidden flex flex-col justify-between pb-8 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-16 bg-black text-white"
    >
      {/* Atmosphere only */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ opacity: threeLoaded ? 1 : 0, transition: 'opacity 1s ease' }}
      />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.75)_70%,#000_100%)]" />
      <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-t from-black via-transparent to-black/40" />

      {/* Thin top meta */}
      <div
        className="relative z-10 flex items-center justify-between font-mono text-[8px] sm:text-[9px] tracking-[0.22em] text-white/40"
        style={{ marginTop: 8 }}
      >
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
          ATELIER MONUMENT
        </span>
        <span className="hidden sm:inline">INDIA / GLOBAL</span>
      </div>

      {/* Main layout */}
      <div className="relative z-10 flex-1 flex items-center max-w-[1440px] mx-auto w-full py-6 sm:py-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
          {/* Copy — minimal */}
          <motion.div style={{ y: yText }} className="lg:col-span-5 order-2 lg:order-1">
            <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.28em] text-white/50 mb-4 sm:mb-5">
              THE STANDARD OF EXCELLENCE
            </p>
            <h1
              className="text-white"
              style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontWeight: 700,
                fontSize: 'clamp(2.1rem, 6vw, 4.2rem)',
                lineHeight: 0.96,
                letterSpacing: '-0.02em',
              }}
            >
              SCULPTED
              <br />
              MONUMENTS
              <br />
              OF PERFECT
              <br />
              <span className="italic text-white/55">VICTORY.</span>
            </h1>
            <div className="mt-8 sm:mt-10 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-[10px] tracking-widest font-mono">
                SS
              </div>
              <div>
                <div className="font-mono text-[9px] tracking-[0.2em] text-white/40">MONOGRAM</div>
                <div className="text-sm text-white/80" style={{ fontFamily: "'Cinzel', serif" }}>
                  Sangeeth Samuel Design
                </div>
              </div>
            </div>
          </motion.div>

          {/* REAL trophy stage */}
          <motion.div
            style={{ y: yStage }}
            className="lg:col-span-7 order-1 lg:order-2 flex items-center justify-center"
          >
            <motion.div
              ref={stageRef}
              className="relative w-full max-w-[560px] mx-auto aspect-[4/5] sm:aspect-square cursor-grab active:cursor-grabbing touch-none"
              style={{ perspective: 1200 }}
              onMouseMove={(e) => {
                setHovered(true);
                setPointer(e.clientX, e.clientY);
              }}
              onMouseLeave={resetPointer}
              onTouchStart={(e) => {
                const t = e.touches[0];
                if (t) setPointer(t.clientX, t.clientY);
              }}
              onTouchMove={(e) => {
                const t = e.touches[0];
                if (t) setPointer(t.clientX, t.clientY);
              }}
              onTouchEnd={resetPointer}
            >
              {/* Floor glow */}
              <div
                className="absolute bottom-[6%] left-1/2 -translate-x-1/2 w-[70%] h-[12%] rounded-[100%] pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse, rgba(255,255,255,0.2) 0%, transparent 70%)',
                  filter: 'blur(12px)',
                }}
              />

              {/* 3D card */}
              <motion.div
                className="relative w-full h-full"
                style={{
                  rotateX: rotX,
                  rotateY: rotY,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* Soft key light behind trophy */}
                <motion.div
                  className="absolute left-1/2 top-[18%] -translate-x-1/2 w-[55%] h-[55%] rounded-full pointer-events-none"
                  animate={{ opacity: hovered ? 0.55 : 0.35, scale: hovered ? 1.05 : 1 }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                  style={{
                    background: 'radial-gradient(circle, rgba(255,255,255,0.35) 0%, transparent 68%)',
                    filter: 'blur(40px)',
                    transform: 'translateZ(-40px)',
                  }}
                />

                {/* Real photograph */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15, ease: premiumEase }}
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ transform: 'translateZ(30px)' }}
                >
                  <motion.img
                    src={heroTrophy}
                    alt="Sangeeth Samuel Design — Championship Trophy"
                    draggable={false}
                    className="max-w-full max-h-full object-contain select-none"
                    style={{
                      // B&W studio grade
                      filter: 'grayscale(1) contrast(1.08) brightness(1.02)',
                      WebkitFilter: 'grayscale(1) contrast(1.08) brightness(1.02)',
                    }}
                    animate={{
                      scale: hovered ? 1.03 : 1,
                      y: hovered ? -6 : 0,
                    }}
                    transition={{ duration: 0.55, ease: premiumEase }}
                  />
                </motion.div>

                {/* Moving studio glare */}
                <motion.div
                  className="pointer-events-none absolute inset-0 mix-blend-soft-light"
                  style={{
                    opacity: hovered ? 0.55 : 0.2,
                    background: useTransform(
                      [glareX, glareY],
                      ([x, y]) =>
                        `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,0.45) 0%, transparent 42%)`
                    ),
                  }}
                />

                {/* Shine sweep */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  <motion.div
                    className="absolute top-0 bottom-0 w-1/3 skew-x-[-18deg]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.16), transparent)',
                    }}
                    initial={{ left: '-40%' }}
                    animate={hovered ? { left: '120%' } : { left: '-40%' }}
                    transition={{ duration: 0.85, ease: premiumEase }}
                  />
                </div>

                {/* Pedestal shadow under image */}
                <motion.div
                  className="absolute bottom-[4%] left-1/2 -translate-x-1/2 w-[48%] h-[5%] rounded-[100%] bg-black/80 pointer-events-none"
                  style={{ filter: 'blur(10px)', transform: 'translateZ(5px)' }}
                  animate={{ scaleX: hovered ? 1.12 : 1, opacity: hovered ? 0.9 : 0.55 }}
                  transition={{ duration: 0.45 }}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto w-full pt-6 border-t border-white/10">
        <div className="font-mono text-[8px] sm:text-[9px] tracking-[0.2em] text-white/35">
          SANGEETH SAMUEL DESIGN ©{new Date().getFullYear()}
        </div>
      </div>
    </motion.section>
  );
}