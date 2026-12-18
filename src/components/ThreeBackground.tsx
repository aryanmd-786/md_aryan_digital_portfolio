import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect software WebGL to pace loop and ensure compatibility
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    // Scene setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x02040a, 0.035);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    container.appendChild(renderer.domElement);

    // Subtle Lighting
    const ambientLight = new THREE.AmbientLight(0x0b1426, 1.2);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x56b8d9, 2.5, 30);
    cyanLight.position.set(-6, 4, 8);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0x7c3aed, 2.5, 30);
    purpleLight.position.set(6, -4, 8);
    scene.add(purpleLight);

    // Particle Starfield Universe
    const starCount = isSoftwareGl ? 350 : 800;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    const colorCyan = new THREE.Color(0x56b8d9);
    const colorViolet = new THREE.Color(0xa855f7);
    const colorWhite = new THREE.Color(0xf5f7ff);

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      starPositions[i3] = (Math.random() - 0.5) * 45;
      starPositions[i3 + 1] = (Math.random() - 0.5) * 45;
      starPositions[i3 + 2] = (Math.random() - 0.5) * 35;

      const pick = Math.random();
      const c = pick < 0.45 ? colorCyan : pick < 0.8 ? colorViolet : colorWhite;
      starColors[i3] = c.r;
      starColors[i3 + 1] = c.g;
      starColors[i3 + 2] = c.b;
    }

    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute('color', new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // Subtle Floating Holographic Torus Rings
    const ringGroup = new THREE.Group();
    scene.add(ringGroup);

    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x56b8d9,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const ringGeo1 = new THREE.TorusGeometry(7.5, 0.08, 16, 80);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    ringGroup.add(ring1);

    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x7c3aed,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const ringGeo2 = new THREE.TorusGeometry(9.2, 0.06, 16, 80);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ringGroup.add(ring2);

    // Floating Geometric Wireframe Cubes
    const cubesGroup = new THREE.Group();
    scene.add(cubesGroup);

    const cubeMat = new THREE.MeshBasicMaterial({
      color: 0x2776d2,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });
    const cubeGeo = new THREE.BoxGeometry(1.6, 1.6, 1.6);

    const cubes: THREE.Mesh[] = [];
    const cubeCoords = [
      [-9, 4, -4],
      [9, -3, -5],
      [-7, -5, -3],
      [8, 5, -6],
    ];

    cubeCoords.forEach(([x, y, z]) => {
      const cube = new THREE.Mesh(cubeGeo, cubeMat);
      cube.position.set(x, y, z);
      cubesGroup.add(cube);
      cubes.push(cube);
    });

    // Mouse tracking for subtle parallax
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.5;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 1.5;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Window resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Render loop with software-WebGL guard
    let animationFrameId = 0;
    let timeoutId = 0;
    const startTime = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          timeoutId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          timeoutId = window.setTimeout(cb, 60);
        }
      };
      timeoutId = window.setTimeout(poll, 6);
    }

    const animate = () => {
      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Smooth mouse damping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      camera.position.x = mouseX * 1.5;
      camera.position.y = -mouseY * 1.5;
      camera.lookAt(0, 0, 0);

      // Rotate starfield slowly
      starField.rotation.y = elapsedTime * 0.02;
      starField.rotation.x = elapsedTime * 0.01;

      // Rotate rings
      ring1.rotation.z = elapsedTime * 0.05;
      ring2.rotation.z = -elapsedTime * 0.04;
      ringGroup.rotation.x = Math.sin(elapsedTime * 0.2) * 0.1;

      // Animate floating cubes
      cubes.forEach((cube, index) => {
        cube.rotation.x = elapsedTime * (0.15 + index * 0.05);
        cube.rotation.y = elapsedTime * (0.2 + index * 0.04);
        cube.position.y += Math.sin(elapsedTime * 1.2 + index) * 0.003;
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(animate);
      } else {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      if (timeoutId) clearTimeout(timeoutId);

      // Clean up geometries and materials
      starGeometry.dispose();
      starMaterial.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      cubeGeo.dispose();
      cubeMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};
