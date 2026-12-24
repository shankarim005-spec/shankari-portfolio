import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const SEGMENTS = 26;
const RADIAL = 8;

const VERT_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAG_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uTime;
  uniform float uOpacity;
  uniform float uIsHalo;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float t = vUv.x;
    // Gentle flowing gradient strictly between Royal Amethyst (#3B0A6B) and Electric Cyan (#00E5FF)
    float flow = sin(t * 4.2 - uTime * 1.45) * 0.5 + 0.5;
    vec3 baseCol = mix(uColorA, uColorB, smoothstep(0.08, 0.85, t * 0.72 + flow * 0.28));

    float ndotv = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float rim = pow(1.0 - ndotv, uIsHalo > 0.5 ? 1.5 : 2.2);
    float core = pow(ndotv, uIsHalo > 0.5 ? 1.8 : 2.8);

    // Soft rounded head fade and delicate tail taper
    float headFade = smoothstep(0.0, 0.1, t);
    float tailFade = pow(1.0 - t, uIsHalo > 0.5 ? 1.55 : 1.35);
    float alpha = headFade * tailFade * uOpacity;

    vec3 finalCol;
    if (uIsHalo > 0.5) {
      finalCol = baseCol * (0.45 + core * 0.35);
      alpha *= (0.18 + core * 0.24);
    } else {
      // Soft neon glow with zero bright white highlights
      finalCol = baseCol * (0.68 + rim * 0.34 + core * 0.18);
      alpha *= (0.48 + rim * 0.28 + core * 0.2);
    }

    gl_FragColor = vec4(finalCol, clamp(alpha, 0.0, 1.0));
  }
`;

// Four thin, subtle braided tubes using ONLY Royal Amethyst (#3B0A6B) and Electric Cyan (#00E5FF)
const TUBE_CONFIGS = [
  {
    colorA: '#00E5FF',
    colorB: '#3B0A6B',
    radius: 0.028,
    stiffness: 0.2,
    follow: 0.36,
    twistSpeed: 1.55,
    twistAmp: 0.042,
    phase: 0.0,
    zOffset: 0.08,
  },
  {
    colorA: '#3B0A6B',
    colorB: '#00E5FF',
    radius: 0.023,
    stiffness: 0.16,
    follow: 0.33,
    twistSpeed: 1.35,
    twistAmp: 0.055,
    phase: Math.PI * 0.55,
    zOffset: 0.02,
  },
  {
    colorA: '#00E5FF',
    colorB: '#3B0A6B',
    radius: 0.019,
    stiffness: 0.13,
    follow: 0.3,
    twistSpeed: 1.2,
    twistAmp: 0.064,
    phase: Math.PI * 1.1,
    zOffset: -0.04,
  },
  {
    colorA: '#3B0A6B',
    colorB: '#00E5FF',
    radius: 0.016,
    stiffness: 0.11,
    follow: 0.27,
    twistSpeed: 1.65,
    twistAmp: 0.072,
    phase: Math.PI * 1.6,
    zOffset: -0.08,
  },
];

function createTubeGeometry() {
  const ringCount = SEGMENTS;
  const vertCount = ringCount * (RADIAL + 1);
  const positions = new Float32Array(vertCount * 3);
  const normals = new Float32Array(vertCount * 3);
  const uvs = new Float32Array(vertCount * 2);
  const indices = [];

  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1);
    for (let j = 0; j <= RADIAL; j++) {
      const idx = i * (RADIAL + 1) + j;
      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = j / RADIAL;
    }
  }

  for (let i = 0; i < ringCount - 1; i++) {
    for (let j = 0; j < RADIAL; j++) {
      const a = i * (RADIAL + 1) + j;
      const b = (i + 1) * (RADIAL + 1) + j;
      const c = (i + 1) * (RADIAL + 1) + (j + 1);
      const d = i * (RADIAL + 1) + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

export default function FluidTubesCursor() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    // Respect reduced motion & disable on touch-only devices
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer =
      window.matchMedia &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (prefersReduced || !isFinePointer) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let width = window.innerWidth;
    let height = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8;

    const getWorldHalfSize = () => {
      const halfH =
        Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      return { halfW: halfH * camera.aspect, halfH };
    };
    let { halfW, halfH } = getWorldHalfSize();

    const tangent = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const binormal = new THREE.Vector3();
    const worldUp = new THREE.Vector3(0, 0, 1);
    const altUp = new THREE.Vector3(0, 1, 0);

    const tubes = TUBE_CONFIGS.map((cfg) => {
      const points = Array.from(
        { length: SEGMENTS },
        () => new THREE.Vector3(0, 0, cfg.zOffset)
      );

      const coreGeo = createTubeGeometry();
      const haloGeo = createTubeGeometry();

      const coreMat = new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColorA: { value: new THREE.Color(cfg.colorA) },
          uColorB: { value: new THREE.Color(cfg.colorB) },
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uIsHalo: { value: 0 },
        },
      });

      const haloMat = new THREE.ShaderMaterial({
        vertexShader: VERT_SHADER,
        fragmentShader: FRAG_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: {
          uColorA: { value: new THREE.Color(cfg.colorA) },
          uColorB: { value: new THREE.Color(cfg.colorB) },
          uTime: { value: 0 },
          uOpacity: { value: 0 },
          uIsHalo: { value: 1 },
        },
      });

      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      coreMesh.frustumCulled = false;
      haloMesh.frustumCulled = false;
      scene.add(haloMesh);
      scene.add(coreMesh);

      return { cfg, points, coreGeo, haloGeo, coreMat, haloMat };
    });

    const target = new THREE.Vector2(0, 0);
    const prevTarget = new THREE.Vector2(0, 0);
    let cursorSpeed = 0;
    let hasMoved = false;
    let lastMoveTime = 0;
    let globalOpacity = 0;

    const updateGeometry = (tube, time, speedBoost) => {
      const { points, coreGeo, haloGeo, cfg } = tube;
      const corePos = coreGeo.attributes.position.array;
      const coreNorm = coreGeo.attributes.normal.array;
      const haloPos = haloGeo.attributes.position.array;
      const haloNorm = haloGeo.attributes.normal.array;

      const baseR = cfg.radius * (1.0 + Math.min(speedBoost * 0.08, 0.14));

      for (let i = 0; i < SEGMENTS; i++) {
        const t = i / (SEGMENTS - 1);
        const p = points[i];

        if (i === 0) {
          tangent.subVectors(points[1], points[0]);
        } else if (i === SEGMENTS - 1) {
          tangent.subVectors(points[i], points[i - 1]);
        } else {
          tangent.subVectors(points[i + 1], points[i - 1]);
        }

        if (tangent.lengthSq() < 1e-6) {
          tangent.set(1, 0, 0);
        } else {
          tangent.normalize();
        }

        const upRef = Math.abs(tangent.z) > 0.9 ? altUp : worldUp;
        normal.crossVectors(tangent, upRef).normalize();
        binormal.crossVectors(tangent, normal).normalize();

        const profile = Math.sin(Math.pow(1 - t, 0.7) * Math.PI * 0.92);
        const rCore = Math.max(baseR * (0.18 + profile * 0.85) * (1 - t * 0.68), 0.0025);
        const rHalo = rCore * 2.0;

        const twistAngle = t * 3.0 - time * 1.4 + cfg.phase;

        for (let j = 0; j <= RADIAL; j++) {
          const theta = (j / RADIAL) * Math.PI * 2 + twistAngle;
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);

          const nx = normal.x * cos + binormal.x * sin;
          const ny = normal.y * cos + binormal.y * sin;
          const nz = normal.z * cos + binormal.z * sin;

          const idx = (i * (RADIAL + 1) + j) * 3;
          coreNorm[idx] = nx;
          coreNorm[idx + 1] = ny;
          coreNorm[idx + 2] = nz;
          corePos[idx] = p.x + nx * rCore;
          corePos[idx + 1] = p.y + ny * rCore;
          corePos[idx + 2] = p.z + nz * rCore;

          haloNorm[idx] = nx;
          haloNorm[idx + 1] = ny;
          haloNorm[idx + 2] = nz;
          haloPos[idx] = p.x + nx * rHalo;
          haloPos[idx + 1] = p.y + ny * rHalo;
          haloPos[idx + 2] = p.z + nz * rHalo;
        }
      }

      coreGeo.attributes.position.needsUpdate = true;
      coreGeo.attributes.normal.needsUpdate = true;
      haloGeo.attributes.position.needsUpdate = true;
      haloGeo.attributes.normal.needsUpdate = true;
    };

    const handlePointerMove = (e) => {
      const nx = (e.clientX / width) * 2 - 1;
      const ny = -(e.clientY / height) * 2 + 1;
      const wx = nx * halfW;
      const wy = ny * halfH;

      if (!hasMoved) {
        hasMoved = true;
        target.set(wx, wy);
        prevTarget.set(wx, wy);
        tubes.forEach(({ points, cfg }) => {
          points.forEach((p) => p.set(wx, wy, cfg.zOffset));
        });
      } else {
        target.set(wx, wy);
      }
      lastMoveTime = performance.now();
    };

    const handlePointerLeave = () => {
      lastMoveTime = performance.now() - 4000;
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      const next = getWorldHalfSize();
      halfW = next.halfW;
      halfH = next.halfH;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('resize', handleResize, { passive: true });

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      const t = (now - startTime) * 0.001;

      const dx = target.x - prevTarget.x;
      const dy = target.y - prevTarget.y;
      const instantSpeed = Math.hypot(dx, dy);
      cursorSpeed += (instantSpeed - cursorSpeed) * 0.1;
      prevTarget.lerp(target, 0.2);

      // Subtle 15–25% background opacity that slowly settles and fades when cursor stops
      const idleSeconds = (now - lastMoveTime) * 0.001;
      const fadeOut = hasMoved
        ? THREE.MathUtils.clamp(1.0 - Math.max(idleSeconds - 0.35, 0) * 0.36, 0.0, 1.0)
        : 0;
      const targetOpacity = 0.24 * fadeOut;
      globalOpacity += (targetOpacity - globalOpacity) * 0.055;

      if (globalOpacity < 0.003) {
        renderer.clear();
        return;
      }

      const flowStretch = THREE.MathUtils.clamp(cursorSpeed * 0.35, 0, 0.75);

      tubes.forEach((tube) => {
        const { cfg, points, coreMat, haloMat } = tube;

        const head = points[0];
        const headWaveX =
          Math.cos(t * cfg.twistSpeed + cfg.phase) * cfg.twistAmp * 0.35;
        const headWaveY =
          Math.sin(t * cfg.twistSpeed * 1.1 + cfg.phase) * cfg.twistAmp * 0.35;

        head.x += (target.x + headWaveX - head.x) * cfg.stiffness;
        head.y += (target.y + headWaveY - head.y) * cfg.stiffness;
        head.z += (cfg.zOffset + Math.sin(t * 1.05 + cfg.phase) * 0.05 - head.z) * 0.1;

        const followRate = Math.min(cfg.follow + flowStretch * 0.06, 0.48);
        for (let i = 1; i < SEGMENTS; i++) {
          const prev = points[i - 1];
          const curr = points[i];
          const frac = i / SEGMENTS;

          const waveX =
            Math.sin(t * cfg.twistSpeed - i * 0.3 + cfg.phase) *
            cfg.twistAmp *
            frac *
            (0.55 + flowStretch * 0.35);
          const waveY =
            Math.cos(t * cfg.twistSpeed * 0.9 - i * 0.28 + cfg.phase) *
            cfg.twistAmp *
            frac *
            (0.55 + flowStretch * 0.35);

          curr.x += (prev.x + waveX * 0.18 - curr.x) * followRate;
          curr.y += (prev.y + waveY * 0.18 - curr.y) * followRate;
          curr.z += (prev.z + Math.sin(t * 1.2 - i * 0.3 + cfg.phase) * 0.02 - curr.z) * 0.18;
        }

        updateGeometry(tube, t, flowStretch);

        coreMat.uniforms.uTime.value = t;
        coreMat.uniforms.uOpacity.value = globalOpacity;
        haloMat.uniforms.uTime.value = t;
        haloMat.uniforms.uOpacity.value = globalOpacity * 0.55;
      });

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('resize', handleResize);
      tubes.forEach(({ coreGeo, haloGeo, coreMat, haloMat }) => {
        coreGeo.dispose();
        haloGeo.dispose();
        coreMat.dispose();
        haloMat.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none overflow-hidden"
    />
  );
}
