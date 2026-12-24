import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function BackgroundScene({ mouseRef }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x050505, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 3.8, 12.2);
    camera.lookAt(0, -1.6, 0);

    // Helper for soft glowing round particle texture
    const createDotTexture = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.28, 'rgba(255, 255, 255, 0.85)');
      grad.addColorStop(0.65, 'rgba(255, 255, 255, 0.18)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
      const tex = new THREE.CanvasTexture(c);
      tex.needsUpdate = true;
      return tex;
    };

    const dotTexture = createDotTexture();

    // 1. Dotted 3D Wave Terrain along lower canvas (luxury futuristic waves)
    const cols = 108;
    const rows = 36;
    const count = cols * rows;
    const wavePositions = new Float32Array(count * 3);
    const waveColors = new Float32Array(count * 3);
    const baseXZ = new Float32Array(count * 2);

    const colorAmethyst = new THREE.Color('#9D4EDD');
    const colorDeepPurple = new THREE.Color('#3B0A6B');
    const colorCyan = new THREE.Color('#00E5FF');
    const tmpColor = new THREE.Color();

    let idx = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c / (cols - 1) - 0.5) * 32;
        const z = (r / (rows - 1) - 0.5) * 14 + 1.8;
        baseXZ[idx * 2] = x;
        baseXZ[idx * 2 + 1] = z;

        wavePositions[idx * 3] = x;
        wavePositions[idx * 3 + 1] = -3.4;
        wavePositions[idx * 3 + 2] = z;

        // Alternate amethyst left/peaks and electric cyan right/valleys
        const t = c / (cols - 1);
        const ridgeMix = 0.5 + 0.5 * Math.sin(x * 0.42 + z * 0.55);
        tmpColor.copy(colorDeepPurple).lerp(colorAmethyst, ridgeMix * 0.9);
        const cyanFactor = Math.max(0, Math.min(1, t * 0.72 + Math.sin(x * 0.25) * 0.25));
        tmpColor.lerp(colorCyan, cyanFactor * 0.72);

        waveColors[idx * 3] = tmpColor.r;
        waveColors[idx * 3 + 1] = tmpColor.g;
        waveColors[idx * 3 + 2] = tmpColor.b;
        idx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 0.145,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    scene.add(wavePoints);

    // 2. Ambient floating purple & cyan particles across the viewport
    const dustCount = 130;
    const dustPos = new Float32Array(dustCount * 3);
    const dustCol = new Float32Array(dustCount * 3);
    const dustSpeed = new Float32Array(dustCount);

    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 26;
      dustPos[i * 3 + 1] = (Math.random() - 0.25) * 14;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
      dustSpeed[i] = 0.18 + Math.random() * 0.35;

      const isCyan = Math.random() > 0.48;
      const c = isCyan ? colorCyan : colorAmethyst;
      dustCol[i * 3] = c.r;
      dustCol[i * 3 + 1] = c.g;
      dustCol[i * 3 + 2] = c.b;
    }

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(dustCol, 3));

    const dustMat = new THREE.PointsMaterial({
      size: 0.16,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    let frameId = null;
    const clock = new THREE.Clock();
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let smoothX = 0;
    let smoothY = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      const targetX = mouseRef?.current?.x || 0;
      const targetY = mouseRef?.current?.y || 0;
      smoothX += (targetX - smoothX) * 0.04;
      smoothY += (targetY - smoothY) * 0.04;

      // Subtle mouse-responsive camera parallax
      camera.position.x = smoothX * 0.85;
      camera.position.y = 3.8 + smoothY * 0.32;
      camera.lookAt(0, -1.55, 0);

      // Update wave elevation
      const posAttr = waveGeo.attributes.position;
      const arr = posAttr.array;
      for (let i = 0; i < count; i++) {
        const x = baseXZ[i * 2];
        const z = baseXZ[i * 2 + 1];
        const edgeLift = Math.pow(Math.abs(x) / 14, 1.55) * 1.4;
        const w1 = Math.sin(x * 0.36 + t * 0.55) * 0.72;
        const w2 = Math.cos(z * 0.52 - t * 0.42 + x * 0.16) * 0.58;
        const w3 = Math.sin((x + z) * 0.25 + t * 0.32) * 0.35;
        arr[i * 3 + 1] = -3.65 + edgeLift + w1 + w2 + w3;
      }
      posAttr.needsUpdate = true;

      // Update drifting ambient particles
      const dAttr = dustGeo.attributes.position;
      const dArr = dAttr.array;
      for (let i = 0; i < dustCount; i++) {
        dArr[i * 3 + 1] += 0.004 * dustSpeed[i];
        dArr[i * 3] += Math.sin(t * 0.35 + i) * 0.0018;
        if (dArr[i * 3 + 1] > 8.5) {
          dArr[i * 3 + 1] = -3.5;
        }
      }
      dAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (frameId) cancelAnimationFrame(frameId);
      waveGeo.dispose();
      waveMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      dotTexture.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouseRef]);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none bg-[#050505]"
      aria-hidden="true"
    >
      {/* Subtle futuristic grid */}
      <div className="absolute inset-0 futuristic-grid opacity-55" />

      {/* Deep ambient radial glows strictly in Royal Amethyst & Electric Cyan */}
      <div
        className="absolute -top-40 -left-32 w-[620px] h-[620px] rounded-full opacity-45 blur-[130px] animate-pulse-glow"
        style={{
          background:
            'radial-gradient(circle, rgba(91, 26, 158, 0.72) 0%, rgba(59, 10, 107, 0.38) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-[10%] right-[4%] w-[640px] h-[640px] rounded-full opacity-40 blur-[140px]"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 229, 255, 0.32) 0%, rgba(59, 10, 107, 0.36) 52%, transparent 78%)',
        }}
      />
      <div
        className="absolute -bottom-36 left-[28%] w-[760px] h-[420px] rounded-full opacity-35 blur-[130px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(59, 10, 107, 0.85) 0%, rgba(0, 229, 255, 0.22) 55%, transparent 80%)',
        }}
      />

      {/* Elegant SVG purple & cyan light trails */}
      <svg
        className="absolute inset-0 w-full h-full opacity-35"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bg-trail-1" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B0A6B" stopOpacity="0" />
            <stop offset="35%" stopColor="#9C4DFF" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#00E5FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bg-trail-2" x1="1440" y1="100" x2="0" y2="850" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0" />
            <stop offset="45%" stopColor="#00E5FF" stopOpacity="0.35" />
            <stop offset="75%" stopColor="#8B3DFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#3B0A6B" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80 640 C260 480, 520 790, 940 520 C1180 365, 1340 430, 1520 260"
          stroke="url(#bg-trail-1)"
          strokeWidth="1.25"
          className="orbit-dash"
        />
        <path
          d="M1520 180 C1220 340, 940 90, 620 320 C360 505, 140 310, -80 480"
          stroke="url(#bg-trail-2)"
          strokeWidth="1"
          className="orbit-dash-reverse"
        />
      </svg>

      {/* Three.js Dotted 3D Wave Terrain + Ambient Particles */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle vignette so center typography always reads with crisp luxury contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 92% 88% at 50% 45%, transparent 45%, rgba(5, 5, 5, 0.72) 100%)',
        }}
      />
    </div>
  );
}
