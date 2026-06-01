import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThemeStore } from '@/store/themeStore';

interface Fashion3DModelProps {
  className?: string;
}

/**
 * Interactive 3D shopping-bag model rendered with Three.js.
 * Auto-rotates and can be dragged to spin. Background adapts to the theme.
 */
export function Fashion3DModel({ className }: Fashion3DModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const theme = useThemeStore((s) => s.theme);
  const sceneBgRef = useRef<THREE.Color | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 400;

    const scene = new THREE.Scene();
    const bg = new THREE.Color(theme === 'dark' ? 0x0b1020 : 0xf4f0ff);
    scene.background = bg;
    sceneBgRef.current = bg;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.5, 6);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 0.6));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(4, 6, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);
    const pinkLight = new THREE.PointLight(0xff4ecd, 1.2, 50);
    pinkLight.position.set(-5, 2, 3);
    scene.add(pinkLight);
    const blueLight = new THREE.PointLight(0x6a8bff, 1.0, 50);
    blueLight.position.set(5, -2, 2);
    scene.add(blueLight);

    // Group that holds the whole shopping bag
    const bag = new THREE.Group();

    // Bag body
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea,
      roughness: 0.35,
      metalness: 0.15,
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(2, 2.4, 1.1), bodyMat);
    body.castShadow = true;
    body.receiveShadow = true;
    bag.add(body);

    // Front accent panel
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      roughness: 0.3,
      metalness: 0.2,
      emissive: 0x4c1d95,
      emissiveIntensity: 0.25,
    });
    const panel = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.7, 0.05), panelMat);
    panel.position.set(0, -0.1, 0.58);
    bag.add(panel);

    // "F" monogram bar on the panel
    const monoMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.4,
    });
    const monoV = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.08), monoMat);
    monoV.position.set(-0.25, -0.1, 0.62);
    bag.add(monoV);
    const monoTop = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.08), monoMat);
    monoTop.position.set(0.02, 0.3, 0.62);
    bag.add(monoTop);
    const monoMid = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.08), monoMat);
    monoMid.position.set(-0.08, -0.05, 0.62);
    bag.add(monoMid);

    // Top rim
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x6d28d9,
      roughness: 0.4,
      metalness: 0.2,
    });
    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.18, 1.2), rimMat);
    rim.position.y = 1.25;
    bag.add(rim);

    // Handles (two arcs)
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0x3b0764,
      roughness: 0.3,
      metalness: 0.5,
    });
    const handleGeo = new THREE.TorusGeometry(0.55, 0.07, 16, 60, Math.PI);
    const handleFront = new THREE.Mesh(handleGeo, handleMat);
    handleFront.position.set(0, 1.3, 0.35);
    bag.add(handleFront);
    const handleBack = new THREE.Mesh(handleGeo, handleMat);
    handleBack.position.set(0, 1.3, -0.35);
    bag.add(handleBack);

    bag.rotation.y = -0.5;
    scene.add(bag);

    // Floating decorative spheres
    const orbits: { mesh: THREE.Mesh; radius: number; speed: number; phase: number; y: number }[] = [];
    const orbitColors = [0xf472b6, 0x60a5fa, 0xfbbf24, 0x34d399];
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 24, 24),
        new THREE.MeshStandardMaterial({
          color: orbitColors[i],
          emissive: orbitColors[i],
          emissiveIntensity: 0.4,
          roughness: 0.2,
        })
      );
      orbits.push({ mesh: s, radius: 2.4, speed: 0.6 + i * 0.15, phase: (i / 4) * Math.PI * 2, y: 0.6 - i * 0.4 });
      scene.add(s);
    }

    // Interaction: drag to rotate + auto-rotate
    let isDragging = false;
    let prevX = 0;
    let velocity = 0.005;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      velocity = dx * 0.005;
      bag.rotation.y += velocity;
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const clock = new THREE.Clock();
    let frameId = 0;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (!isDragging) {
        bag.rotation.y += 0.005;
      }
      bag.position.y = Math.sin(t * 1.2) * 0.08;
      orbits.forEach((o) => {
        o.mesh.position.set(
          Math.cos(t * o.speed + o.phase) * o.radius,
          o.y + Math.sin(t * o.speed * 1.3 + o.phase) * 0.3,
          Math.sin(t * o.speed + o.phase) * o.radius
        );
      });
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      const w = mount.clientWidth || width;
      const h = mount.clientHeight || height;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      if (dom.parentNode === mount) mount.removeChild(dom);
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          const mat = obj.material;
          if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
          else mat.dispose();
        }
      });
    };
    // Re-create scene only on mount; theme handled separately below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update background when theme changes without rebuilding the scene
  useEffect(() => {
    if (sceneBgRef.current) {
      sceneBgRef.current.set(theme === 'dark' ? 0x0b1020 : 0xf4f0ff);
    }
  }, [theme]);

  return <div ref={mountRef} className={className} />;
}

export default Fashion3DModel;
