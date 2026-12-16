import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Interactive Three.js WebGL hero backdrop featuring a sculpted wireframe polyhedron,
 * orbital kinetic rings, and a GPU-friendly particle constellation with mouse parallax.
 */
export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable in headless/software environments
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.2);

    // Master group centered slightly right on desktop for editorial balance
    const masterGroup = new THREE.Group();
    masterGroup.position.set(isMobile ? 0 : 1.35, isMobile ? 0.55 : 0.05, 0);
    scene.add(masterGroup);

    // 1. Inner faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.32, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1224,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.28,
      roughness: 0.18,
      metalness: 0.85,
      transparent: true,
      opacity: 0.72,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    masterGroup.add(coreMesh);

    // 2. Crisp wireframe cage
    const wireGeo = new THREE.IcosahedronGeometry(1.48, 2);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const wireMesh = new THREE.Mesh(wireGeo, wireMat);
    masterGroup.add(wireMesh);

    // 3. Orbital kinetic rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.012, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.48,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.15;
    masterGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.58, 0.009, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = Math.PI * 0.42;
    masterGroup.add(ring2);

    // 4. Particle field
    const particleCount = isMobile ? 520 : 1100;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const blueColor = new THREE.Color(0x60a5fa);
    const violetColor = new THREE.Color(0xa78bfa);
    const whiteColor = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 2.8 + Math.random() * 6.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72;
      positions[i3 + 2] = radius * Math.cos(phi);

      const pick = Math.random();
      const c = pick < 0.5 ? blueColor : pick < 0.85 ? violetColor : whiteColor;
      colors[i3] = c.r;
      colors[i3 + 1] = c.g;
      colors[i3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.035 : 0.028,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Lighting for physical core
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x3b82f6, 12, 18);
    blueLight.position.set(3.5, 2.5, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x8b5cf6, 10, 18);
    violetLight.position.set(-3.5, -2.5, 3);
    scene.add(violetLight);

    // Mouse & scroll reactivity
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetPointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      const mobile = w < 768;
      camera.aspect = w / h;
      camera.position.z = mobile ? 7.6 : 6.2;
      camera.updateProjectionMatrix();
      masterGroup.position.set(mobile ? 0 : 1.35, mobile ? 0.55 : 0.05, 0);
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      if (!reducedMotion) {
        coreMesh.rotation.y = elapsed * 0.22;
        coreMesh.rotation.x = elapsed * 0.12;
        wireMesh.rotation.y = -elapsed * 0.14;
        wireMesh.rotation.z = elapsed * 0.09;

        ring1.rotation.z = elapsed * 0.25;
        ring2.rotation.z = -elapsed * 0.18;

        particles.rotation.y = elapsed * 0.03 + currentPointer.x * 0.14;
        particles.rotation.x = currentPointer.y * 0.08;

        masterGroup.rotation.y = currentPointer.x * 0.35;
        masterGroup.rotation.x = -currentPointer.y * 0.24;
        masterGroup.position.y = (window.innerWidth < 768 ? 0.55 : 0.05) + Math.sin(elapsed * 0.9) * 0.12;
      }

      blueLight.position.x = 3.5 + currentPointer.x * 2.2;
      blueLight.position.y = 2.5 + currentPointer.y * 2.0;

      renderer.render(scene, camera);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      coreGeo.dispose();
      coreMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    />
  );
}

