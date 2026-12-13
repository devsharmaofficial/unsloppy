'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroStudio() {
  const hostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let disposed = false;
    let cleanup = () => {};
    const controller = new AbortController();
    async function mount() {
      const [THREE, { SVGLoader }, { RoomEnvironment }, svg] = await Promise.all([
        import('three'), import('three/examples/jsm/loaders/SVGLoader.js'), import('three/examples/jsm/environments/RoomEnvironment.js'),
        fetch('/brand/unsloppy-logo-white.svg', { signal: controller.signal }).then(r => { if (!r.ok) throw new Error('Asset unavailable'); return r.text(); }),
      ]);
      if (disposed || !host) return;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, .1, 50);
      camera.position.z = 10;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setClearColor(0x101012, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      const room = new RoomEnvironment();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const environment = pmrem.fromScene(room, .04);
      scene.environment = environment.texture;
      room.dispose(); pmrem.dispose();
      const shapes = new SVGLoader().parse(svg).paths.flatMap(path => SVGLoader.createShapes(path));
      const geometry = new THREE.ExtrudeGeometry(shapes, { depth: 34, bevelEnabled: true, bevelThickness: 14, bevelSize: 12, bevelSegments: 5, curveSegments: 5 });
      geometry.center(); geometry.rotateX(Math.PI); geometry.scale(.008, .008, .008);
      const material = new THREE.MeshPhysicalMaterial({ color: '#dcd5cf', metalness: 1, roughness: .23, clearcoat: 1, clearcoatRoughness: .18, envMapIntensity: 1.6 });
      const mark = new THREE.Mesh(geometry, material);
      mark.rotation.set(.1, -.42, -.16); scene.add(mark);
      const key = new THREE.DirectionalLight('#fff8ed', 6); key.position.set(-3, 5, 6); scene.add(key);
      const rim = new THREE.DirectionalLight('#c5d5ff', 4); rim.position.set(4, 1, -2); scene.add(rim);
      const warm = new THREE.DirectionalLight('#edb6a5', 3); warm.position.set(-4, -3, 2); scene.add(warm);
      host.appendChild(renderer.domElement);
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      let targetX = .1, targetY = -.42, frame = 0, visible = true;
      const draw = () => {
        frame = 0;
        if (disposed || !visible || document.hidden) return;
        mark.rotation.x += (targetX - mark.rotation.x) * .09;
        mark.rotation.y += (targetY - mark.rotation.y) * .09;
        renderer.render(scene, camera);
        if (Math.abs(targetX - mark.rotation.x) + Math.abs(targetY - mark.rotation.y) > .001) frame = requestAnimationFrame(draw);
      };
      const requestDraw = () => { if (!frame) frame = requestAnimationFrame(draw); };
      const resize = () => {
        const { width, height } = host.getBoundingClientRect();
        renderer.setSize(width, height); camera.aspect = width / height;
        camera.position.z = camera.aspect < 1 ? 10.5 : 9;
        camera.updateProjectionMatrix(); requestDraw();
      };
      const move = (event: PointerEvent) => {
        if (reduced.matches || event.pointerType !== 'mouse') return;
        const bounds = host.getBoundingClientRect();
        targetX = .1 + ((event.clientY - bounds.top) / bounds.height - .5) * .3;
        targetY = -.42 + ((event.clientX - bounds.left) / bounds.width - .5) * .7;
        requestDraw();
      };
      const reset = () => { targetX = .1; targetY = -.42; requestDraw(); };
      const observer = new ResizeObserver(resize); observer.observe(host);
      const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) requestDraw(); }); visibility.observe(host);
      host.addEventListener('pointermove', move); host.addEventListener('pointerleave', reset);
      document.addEventListener('visibilitychange', requestDraw); reduced.addEventListener('change', reset);
      const lost = () => { delete host.dataset.ready; };
      renderer.domElement.addEventListener('webglcontextlost', lost);
      cleanup = () => {
        cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect();
        host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', reset);
        document.removeEventListener('visibilitychange', requestDraw); reduced.removeEventListener('change', reset);
        renderer.domElement.removeEventListener('webglcontextlost', lost);
        geometry.dispose(); material.dispose(); environment.dispose(); renderer.dispose(); renderer.domElement.remove(); delete host.dataset.ready;
      };
      resize(); renderer.render(scene, camera); host.dataset.ready = 'true';
    }
    void mount().catch(() => { cleanup(); /* Keep the supplied SVG visible if WebGL fails. */ });
    return () => { disposed = true; controller.abort(); cleanup(); };
  }, []);
  return <div className="hero-sculpture" role="img" aria-label="Unsloppy’s sculpted silver mark, lit like a studio object">
    <div className="sculpture-stage" ref={hostRef} aria-hidden="true"><Image className="sculpture-fallback" src="/brand/unsloppy-logo-shaded.svg" alt="" width={630} height={630} priority /></div>
    <div className="sculpture-shadow" aria-hidden="true" />
    <div className="sculpture-caption" aria-hidden="true"><span>UNSLOPPY</span><span>Made of human ideas.</span></div>
  </div>;
}
