import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

interface AnimatedIntroProps {
  onComplete: () => void;
}

export function AnimatedIntro({ onComplete }: AnimatedIntroProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [showSkip, setShowSkip] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setShowSkip(true);
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onComplete, 1500);
    }, 10000); // Extended to 10 seconds

    // Add keyboard shortcut to skip intro (Space or Escape)
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Escape') {
        handleSkip();
      }
    };
    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onComplete]);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup with error handling
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x0a0a0a);

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Renderer setup with better options
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: false
    });
    rendererRef.current = renderer;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Limit pixel ratio for performance
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    
    if (mountRef.current && renderer.domElement) {
      mountRef.current.appendChild(renderer.domElement);
      setIsReady(true);
    }

    // Enhanced lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);
    
    const pointLight1 = new THREE.PointLight(0xff00ff, 1, 100);
    pointLight1.position.set(5, 5, 5);
    pointLight1.castShadow = true;
    scene.add(pointLight1);
    
    const pointLight2 = new THREE.PointLight(0x00ffff, 1, 100);
    pointLight2.position.set(-5, -5, 5);
    pointLight2.castShadow = true;
    scene.add(pointLight2);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(0, 10, 5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Create premium fashion items with multiple shapes
    const items: THREE.Mesh[] = [];
    
    // Add rotating fashion boxes
    for (let i = 0; i < 4; i++) {
      const geometry = new THREE.BoxGeometry(0.4, 0.6, 0.3);
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL(i / 4, 0.8, 0.6),
        emissive: new THREE.Color().setHSL(i / 4, 0.8, 0.3),
        emissiveIntensity: 0.4,
        shininess: 100,
        specular: 0x444444
      });
      const box = new THREE.Mesh(geometry, material);
      box.position.x = Math.cos(i * Math.PI / 2) * 3;
      box.position.y = Math.sin(i * Math.PI / 2) * 2;
      box.position.z = Math.sin(i * Math.PI) * 1.5;
      box.castShadow = true;
      box.receiveShadow = true;
      items.push(box);
      scene.add(box);
    }
    
    // Add floating spheres
    for (let i = 0; i < 6; i++) {
      const geometry = new THREE.SphereGeometry(0.25, 20, 20);
      const material = new THREE.MeshPhongMaterial({
        color: new THREE.Color().setHSL((i + 0.5) / 6, 0.7, 0.5),
        emissive: new THREE.Color().setHSL((i + 0.5) / 6, 0.7, 0.2),
        emissiveIntensity: 0.3,
        shininess: 100,
        specular: 0x222222
      });
      const sphere = new THREE.Mesh(geometry, material);
      sphere.position.x = Math.cos(i * Math.PI / 3) * 2.5;
      sphere.position.y = Math.sin(i * Math.PI / 3) * 1.5;
      sphere.position.z = Math.cos(i * Math.PI / 2) * 1;
      sphere.castShadow = true;
      sphere.receiveShadow = true;
      items.push(sphere);
      scene.add(sphere);
    }

    // Create premium particle system with multiple layers
    const particlesGeometry1 = new THREE.BufferGeometry();
    const particlesCount1 = 800;
    const posArray1 = new Float32Array(particlesCount1 * 3);

    for (let i = 0; i < particlesCount1 * 3; i++) {
      posArray1[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry1.setAttribute('position', new THREE.BufferAttribute(posArray1, 3));
    const particlesMaterial1 = new THREE.PointsMaterial({
      size: 0.02,
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    const particlesMesh1 = new THREE.Points(particlesGeometry1, particlesMaterial1);
    scene.add(particlesMesh1);

    // Second particle layer for depth
    const particlesGeometry2 = new THREE.BufferGeometry();
    const particlesCount2 = 400;
    const posArray2 = new Float32Array(particlesCount2 * 3);

    for (let i = 0; i < particlesCount2 * 3; i++) {
      posArray2[i] = (Math.random() - 0.5) * 6;
    }

    particlesGeometry2.setAttribute('position', new THREE.BufferAttribute(posArray2, 3));
    const particlesMaterial2 = new THREE.PointsMaterial({
      size: 0.03,
      color: 0xff00ff,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    const particlesMesh2 = new THREE.Points(particlesGeometry2, particlesMaterial2);
    scene.add(particlesMesh2);

    // Create rotating torus as premium brand element
    const torusGeometry = new THREE.TorusGeometry(1.2, 0.3, 16, 100);
    const torusMaterial = new THREE.MeshPhongMaterial({
      color: 0xff00ff,
      emissive: 0xff00ff,
      emissiveIntensity: 0.3,
      shininess: 100,
      specular: 0xffffff
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.castShadow = true;
    torus.receiveShadow = true;
    scene.add(torus);

    // Create central glowing sphere with wireframe
    const sphereGeometry = new THREE.SphereGeometry(0.6, 32, 32);
    const sphereMaterial = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      emissive: 0x00ffff,
      emissiveIntensity: 0.4,
      shininess: 100,
      specular: 0xffffff
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    scene.add(sphere);

    // Add wireframe overlay for premium look
    const wireframeGeometry = new THREE.SphereGeometry(0.65, 16, 16);
    const wireframeMaterial = new THREE.MeshBasicMaterial({
      color: 0xff00ff,
      wireframe: true,
      transparent: true,
      opacity: 0.3
    });
    const wireframeSphere = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
    scene.add(wireframeSphere);

    // Animation loop with performance optimization
    const clock = new THREE.Clock();
    let animationId: number;
    
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Rotate items with enhanced motion
      items.forEach((item, i) => {
        item.rotation.x = elapsedTime * 0.4 + i * 0.1;
        item.rotation.y = elapsedTime * 0.3 + i * 0.15;
        item.position.y = Math.sin(elapsedTime * 0.6 + i) * 0.4 + Math.sin(i * Math.PI / 3) * 1.5;
        item.position.x = Math.cos(elapsedTime * 0.2 + i) * 0.2 + item.position.x * 0.95;
      });

      // Rotate torus with complex motion
      torus.rotation.x = elapsedTime * 0.2;
      torus.rotation.y = elapsedTime * 0.4;
      torus.rotation.z = elapsedTime * 0.1;

      // Rotate central sphere
      sphere.rotation.x = elapsedTime * 0.15;
      sphere.rotation.y = elapsedTime * 0.25;

      // Rotate wireframe overlay
      wireframeSphere.rotation.x = -elapsedTime * 0.1;
      wireframeSphere.rotation.y = -elapsedTime * 0.2;

      // Animate particles with different speeds
      particlesMesh1.rotation.y = elapsedTime * 0.05;
      particlesMesh1.rotation.x = elapsedTime * 0.02;
      particlesMesh2.rotation.y = -elapsedTime * 0.08;
      particlesMesh2.rotation.x = elapsedTime * 0.03;

      // Enhanced pulsating effects
      const scale1 = 1 + Math.sin(elapsedTime * 2) * 0.1;
      const scale2 = 1 + Math.sin(elapsedTime * 1.5) * 0.08;
      sphere.scale.set(scale1, scale1, scale1);
      torus.scale.set(scale2, scale2, scale2);

      // Camera movement for dynamic effect
      camera.position.x = Math.sin(elapsedTime * 0.1) * 0.5;
      camera.position.y = Math.cos(elapsedTime * 0.15) * 0.3;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    // Start animation immediately
    animate();

    // Handle resize with debouncing
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, 100);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      
      // Clean up Three.js resources
      items.forEach(item => {
        item.geometry.dispose();
        if (item.material instanceof THREE.Material) {
          item.material.dispose();
        }
      });
      
      sphere.geometry.dispose();
      if (sphere.material instanceof THREE.Material) {
        sphere.material.dispose();
      }
      
      torus.geometry.dispose();
      if (torus.material instanceof THREE.Material) {
        torus.material.dispose();
      }
      
      wireframeSphere.geometry.dispose();
      if (wireframeSphere.material instanceof THREE.Material) {
        wireframeSphere.material.dispose();
      }
      
      particlesGeometry1.dispose();
      particlesMaterial1.dispose();
      particlesGeometry2.dispose();
      particlesMaterial2.dispose();
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [isReady]);

  const handleSkip = () => {
    setFadeOut(true);
    setTimeout(onComplete, 500);
  };

  return (
    <AnimatePresence>
      {!fadeOut && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 bg-black overflow-hidden"
        >
          {/* Three.js Mount Point */}
          <div ref={mountRef} className="absolute inset-0" />
          
          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ 
                delay: 0.5, 
                duration: 2, 
                ease: "easeOut" 
              }}
              className="text-center"
            >
              <motion.h1
                className="text-6xl md:text-8xl font-bold text-white mb-4 tracking-wider"
                initial={{ y: 100, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
              >
                FASHION
              </motion.h1>
              <motion.h1
                className="text-4xl md:text-6xl font-light text-white mb-8 tracking-widest"
                initial={{ y: 100, opacity: 0, scale: 0.8 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
              >
                STORE
              </motion.h1>
              <motion.div
                className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto"
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: "8rem", opacity: 1 }}
                transition={{ delay: 3, duration: 1.5, ease: "easeOut" }}
              />
            </motion.div>

            <motion.p
              className="text-white text-sm md:text-base mt-8 opacity-70"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 0.7, y: 0 }}
              transition={{ delay: 4, duration: 1.5 }}
            >
              Discover Your Style
            </motion.p>

            <motion.div
              className="mt-4 text-white text-xs opacity-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 5, duration: 1 }}
            >
              Premium Fashion Experience
            </motion.div>
          </div>

          {/* Skip Button */}
          {showSkip && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 0.5 }}
              onClick={handleSkip}
              className="absolute bottom-8 right-8 px-6 py-3 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full hover:bg-white/20 transition-all duration-300 pointer-events-auto"
            >
              Skip Intro →
            </motion.button>
          )}

          {/* Keyboard Shortcuts Info */}
          {showSkip && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              transition={{ delay: 3, duration: 1 }}
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white text-xs opacity-50 pointer-events-none"
            >
              Press SPACE or ESC to skip
            </motion.div>
          )}

          {/* Loading Progress */}
          <motion.div
            className="absolute bottom-8 left-8 w-48 h-1 bg-white/20 rounded-full overflow-hidden"
            initial={{ width: 0 }}
            animate={{ width: "12rem" }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <motion.div
              className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 10, ease: "linear" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
