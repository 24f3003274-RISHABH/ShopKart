import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, ZoomIn, ZoomOut, Sparkles, RefreshCw } from 'lucide-react';

interface Props {
  modelType: 'smartphone' | 'laptop' | 'headphones' | 'smartwatch' | 'tv' | 'sneaker' | 'gadget';
  modelColor?: string;
  title?: string;
  autoRotateDefault?: boolean;
  className?: string;
}

export const ThreeDProductViewer: React.FC<Props> = ({
  modelType,
  modelColor = '#3B82F6',
  title = 'Interactive 3D Product Model',
  autoRotateDefault = true,
  className = ''
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isRotating, setIsRotating] = useState(autoRotateDefault);
  const [zoomLevel, setZoomLevel] = useState(1);
  const isRotatingRef = useRef(isRotating);
  isRotatingRef.current = isRotating;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 350;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a); // Slate-900 dark showcase backdrop

    // Camera
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 1.2, 4.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(5, 8, 5);
    dirLight1.castShadow = true;
    scene.add(dirLight1);

    const pointLight = new THREE.PointLight(0x3b82f6, 3, 10);
    pointLight.position.set(-3, -2, -2);
    scene.add(pointLight);

    const accentLight = new THREE.DirectionalLight(0xe0e7ff, 1.5);
    accentLight.position.set(-5, 3, -4);
    scene.add(accentLight);

    // Grid / Floor Pedestal
    const pedestalGeo = new THREE.CylinderGeometry(2, 2.2, 0.15, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.8,
      roughness: 0.2
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.2;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    // Glowing Pedestal Ring
    const ringGeo = new THREE.RingGeometry(1.8, 1.9, 64);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -1.12;
    scene.add(ring);

    // Main Model Group
    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const hexColor = new THREE.Color(modelColor);

    // Build Procedural 3D Models based on type
    if (modelType === 'smartphone') {
      // Body
      const bodyGeo = new THREE.BoxGeometry(1.2, 2.4, 0.14);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        metalness: 0.85,
        roughness: 0.15
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      body.castShadow = true;
      modelGroup.add(body);

      // Screen
      const screenGeo = new THREE.PlaneGeometry(1.12, 2.3);
      const screenMat = new THREE.MeshBasicMaterial({
        color: 0x090d16
      });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.071;
      modelGroup.add(screen);

      // Dynamic Island / Camera Punch Hole
      const notchGeo = new THREE.CapsuleGeometry(0.04, 0.18, 4, 8);
      const notchMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
      const notch = new THREE.Mesh(notchGeo, notchMat);
      notch.rotation.z = Math.PI / 2;
      notch.position.set(0, 1.02, 0.072);
      modelGroup.add(notch);

      // Camera Island (Back)
      const camBumpGeo = new THREE.BoxGeometry(0.5, 0.5, 0.06);
      const camBumpMat = new THREE.MeshStandardMaterial({ color: hexColor, metalness: 0.9, roughness: 0.1 });
      const camBump = new THREE.Mesh(camBumpGeo, camBumpMat);
      camBump.position.set(-0.28, 0.8, -0.09);
      modelGroup.add(camBump);

      // 3 Lenses
      for (let i = 0; i < 3; i++) {
        const lensGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.04, 16);
        const lensMat = new THREE.MeshPhysicalMaterial({ color: 0x111111, metalness: 0.9, roughness: 0.05, clearcoat: 1 });
        const lens = new THREE.Mesh(lensGeo, lensMat);
        lens.rotation.x = Math.PI / 2;
        const xOffset = i === 2 ? -0.15 : -0.38;
        const yOffset = i === 0 ? 0.92 : i === 1 ? 0.68 : 0.8;
        lens.position.set(xOffset, yOffset, -0.11);
        modelGroup.add(lens);
      }
    } else if (modelType === 'laptop') {
      // Base
      const baseGeo = new THREE.BoxGeometry(2.4, 0.1, 1.6);
      const baseMat = new THREE.MeshStandardMaterial({ color: hexColor, metalness: 0.8, roughness: 0.2 });
      const base = new THREE.Mesh(baseGeo, baseMat);
      base.position.y = -0.3;
      base.castShadow = true;
      modelGroup.add(base);

      // Keyboard deck recessed area
      const kbGeo = new THREE.BoxGeometry(2.1, 0.02, 0.9);
      const kbMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
      const kb = new THREE.Mesh(kbGeo, kbMat);
      kb.position.set(0, -0.24, 0.1);
      modelGroup.add(kb);

      // Display Screen Lid
      const lidGroup = new THREE.Group();
      lidGroup.position.set(0, -0.25, -0.78);

      const lidGeo = new THREE.BoxGeometry(2.4, 1.5, 0.06);
      const lidMat = new THREE.MeshStandardMaterial({ color: hexColor, metalness: 0.85, roughness: 0.15 });
      const lid = new THREE.Mesh(lidGeo, lidMat);
      lid.position.set(0, 0.75, 0);
      lid.castShadow = true;
      lidGroup.add(lid);

      const displayGeo = new THREE.PlaneGeometry(2.28, 1.38);
      const displayMat = new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        emissive: 0x312e81,
        emissiveIntensity: 0.6,
        roughness: 0.1
      });
      const display = new THREE.Mesh(displayGeo, displayMat);
      display.position.set(0, 0.75, 0.031);
      lidGroup.add(display);

      lidGroup.rotation.x = THREE.MathUtils.degToRad(-15); // Open lid angle
      modelGroup.add(lidGroup);
    } else if (modelType === 'headphones') {
      // Headband
      const headbandGeo = new THREE.TorusGeometry(1.1, 0.08, 16, 32, Math.PI);
      const headbandMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.3 });
      const headband = new THREE.Mesh(headbandGeo, headbandMat);
      headband.rotation.z = Math.PI;
      headband.position.y = 0.5;
      modelGroup.add(headband);

      // Ear Cups
      for (const side of [-1, 1]) {
        const cupGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.25, 32);
        const cupMat = new THREE.MeshStandardMaterial({ color: hexColor, metalness: 0.8, roughness: 0.2 });
        const cup = new THREE.Mesh(cupGeo, cupMat);
        cup.rotation.z = Math.PI / 2;
        cup.position.set(side * 1.05, 0.4, 0);
        cup.castShadow = true;
        modelGroup.add(cup);

        // Cushion
        const cushionGeo = new THREE.TorusGeometry(0.38, 0.08, 16, 32);
        const cushionMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
        const cushion = new THREE.Mesh(cushionGeo, cushionMat);
        cushion.rotation.y = Math.PI / 2;
        cushion.position.set(side * 0.95, 0.4, 0);
        modelGroup.add(cushion);
      }
    } else if (modelType === 'smartwatch') {
      // Watch Dial Case
      const dialGeo = new THREE.CylinderGeometry(0.75, 0.75, 0.18, 32);
      const dialMat = new THREE.MeshStandardMaterial({ color: hexColor, metalness: 0.9, roughness: 0.1 });
      const dial = new THREE.Mesh(dialGeo, dialMat);
      dial.rotation.x = Math.PI / 2;
      dial.castShadow = true;
      modelGroup.add(dial);

      // Watch Screen
      const screenGeo = new THREE.CircleGeometry(0.68, 32);
      const screenMat = new THREE.MeshBasicMaterial({ color: 0x020617 });
      const screen = new THREE.Mesh(screenGeo, screenMat);
      screen.position.z = 0.091;
      modelGroup.add(screen);

      // Digital Watch Ring Graphic
      const ringGGeo = new THREE.RingGeometry(0.4, 0.5, 32);
      const ringGMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6, side: THREE.DoubleSide });
      const ringG = new THREE.Mesh(ringGGeo, ringGMat);
      ringG.position.z = 0.092;
      modelGroup.add(ringG);

      // Straps
      for (const side of [-1, 1]) {
        const strapGeo = new THREE.BoxGeometry(0.6, 1.2, 0.08);
        const strapMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 });
        const strap = new THREE.Mesh(strapGeo, strapMat);
        strap.position.set(0, side * 1.1, 0);
        modelGroup.add(strap);
      }
    } else if (modelType === 'tv') {
      // Screen Panel
      const tvGeo = new THREE.BoxGeometry(2.8, 1.6, 0.06);
      const tvMat = new THREE.MeshStandardMaterial({ color: 0x000000, metalness: 0.9, roughness: 0.1 });
      const tv = new THREE.Mesh(tvGeo, tvMat);
      tv.position.y = 0.2;
      tv.castShadow = true;
      modelGroup.add(tv);

      // Display Area
      const displayGeo = new THREE.PlaneGeometry(2.7, 1.5);
      const displayMat = new THREE.MeshStandardMaterial({
        color: 0x1e1b4b,
        emissive: 0x312e81,
        emissiveIntensity: 0.8
      });
      const display = new THREE.Mesh(displayGeo, displayMat);
      display.position.set(0, 0.2, 0.031);
      modelGroup.add(display);

      // Stand
      const standGeo = new THREE.BoxGeometry(0.8, 0.05, 0.6);
      const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8 });
      const stand = new THREE.Mesh(standGeo, standMat);
      stand.position.set(0, -0.65, 0);
      modelGroup.add(stand);
    } else if (modelType === 'sneaker') {
      // Sneaker Upper Body
      const shoeGroup = new THREE.Group();

      const soleGeo = new THREE.BoxGeometry(2.2, 0.25, 0.9);
      const soleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
      const sole = new THREE.Mesh(soleGeo, soleMat);
      sole.position.y = -0.5;
      shoeGroup.add(sole);

      const upperGeo = new THREE.BoxGeometry(1.8, 0.7, 0.86);
      const upperMat = new THREE.MeshStandardMaterial({ color: hexColor, roughness: 0.3 });
      const upper = new THREE.Mesh(upperGeo, upperMat);
      upper.position.set(-0.1, -0.05, 0);
      shoeGroup.add(upper);

      const collarGeo = new THREE.CylinderGeometry(0.38, 0.42, 0.6, 16);
      const collarMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.5 });
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.set(-0.4, 0.4, 0);
      shoeGroup.add(collar);

      modelGroup.add(shoeGroup);
    } else {
      // Default Tech Orb / Gadget
      const sphereGeo = new THREE.IcosahedronGeometry(0.9, 2);
      const sphereMat = new THREE.MeshStandardMaterial({
        color: hexColor,
        metalness: 0.7,
        roughness: 0.2,
        wireframe: false
      });
      const sphere = new THREE.Mesh(sphereGeo, sphereMat);
      modelGroup.add(sphere);

      const orbRingGeo = new THREE.TorusGeometry(1.3, 0.03, 16, 64);
      const orbRingMat = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
      const orbRing = new THREE.Mesh(orbRingGeo, orbRingMat);
      orbRing.rotation.x = Math.PI / 3;
      modelGroup.add(orbRing);
    }

    // Interactive Drag Orbit Logic
    let isMouseDown = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isMouseDown = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!isMouseDown) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

      const deltaX = clientX - previousMousePosition.x;
      const deltaY = clientY - previousMousePosition.y;

      modelGroup.rotation.y += deltaX * 0.01;
      modelGroup.rotation.x += deltaY * 0.01;

      // Clamp vertical rotation
      modelGroup.rotation.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, modelGroup.rotation.x));

      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isMouseDown = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onPointerDown);
    domEl.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    domEl.addEventListener('touchstart', onPointerDown, { passive: true });
    domEl.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // Animation Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      if (isRotatingRef.current && !isMouseDown) {
        modelGroup.rotation.y += 0.008;
      }

      // Gentle floating animation
      modelGroup.position.y = Math.sin(elapsedTime * 2) * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      if (newW === 0 || newH === 0) return;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    });

    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      domEl.removeEventListener('mousedown', onPointerDown);
      domEl.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domEl.removeEventListener('touchstart', onPointerDown);
      domEl.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      renderer.dispose();
    };
  }, [modelType, modelColor]);

  return (
    <div className={`relative bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl ${className}`}>
      {/* Header Overlay */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/60">
        <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
        <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">{title}</span>
      </div>

      {/* Control Buttons Overlay */}
      <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2 bg-slate-900/80 backdrop-blur-md p-1.5 rounded-xl border border-slate-700/60 shadow-lg">
        <button
          onClick={() => setIsRotating(!isRotating)}
          title={isRotating ? 'Pause Auto-rotate' : 'Play Auto-rotate'}
          className={`p-2 rounded-lg transition-colors ${
            isRotating ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-300 hover:text-white'
          }`}
        >
          <Rotate3d className="w-4 h-4" />
        </button>
      </div>

      {/* Helper Drag Hint */}
      <div className="absolute bottom-3 left-3 z-10 text-[11px] font-medium text-slate-400 flex items-center gap-1.5 bg-slate-950/60 px-2.5 py-1 rounded-md">
        <span>Drag mouse to rotate 360°</span>
      </div>

      {/* Canvas Mount Container */}
      <div ref={mountRef} className="w-full h-full min-h-[300px] cursor-grab active:cursor-grabbing" />
    </div>
  );
};
