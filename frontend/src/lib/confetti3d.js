const CONFETTI_COUNT = 160;
const SMILEY_COUNT = 24;
const HEARTS_COUNT = 90;
const DURATION_SEC = 3.0;
const FADE_START_SEC = 2.4;

let isPlaying = false;
let activeCleanup = null;

function pickConfettiColor(r) {
  if (r < 0.35) return 0xff7a3d; // ember 35%
  if (r < 0.65) return 0xf4efe4; // paper 30%
  if (r < 0.90) return 0x9cc9a4; // sage 25%
  return 0xf5b841; // amber 10%
}

function pickHeartColor(r) {
  if (r < 0.70) return 0xff5c6c; // rose 70%
  if (r < 0.85) return 0xff7a3d; // ember 15%
  return 0xd63b4b; // deeper rose derived from #FF5C6C 15%
}

function isElementVisible(el) {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

function createHeartGeometry(THREE) {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.25);
  shape.bezierCurveTo(0, 0.55, -0.45, 0.55, -0.45, 0.2);
  shape.bezierCurveTo(-0.45, -0.1, -0.1, -0.32, 0, -0.5);
  shape.bezierCurveTo(0.1, -0.32, 0.45, -0.1, 0.45, 0.2);
  shape.bezierCurveTo(0.45, 0.55, 0, 0.55, 0, 0.25);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.12,
    bevelSize: 0.1,
    bevelSegments: 6,
    curveSegments: 24,
  });

  geo.center();
  geo.scale(0.85, 0.85, 0.85);
  geo.computeVertexNormals();
  return geo;
}

function createConfettiGeometry(THREE) {
  const geo = new THREE.PlaneGeometry(0.72, 0.36, 4, 1);
  const posAttr = geo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    posAttr.setZ(i, Math.sin((x / 0.36) * Math.PI * 0.5) * 0.05);
  }
  geo.computeVertexNormals();
  return geo;
}

function createSmileyTexture(THREE) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 4;

  // Amber face fill
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#F5B841';
  ctx.fill();

  // Subtle ember rim for depth
  ctx.lineWidth = size * 0.035;
  ctx.strokeStyle = '#FF7A3D';
  ctx.stroke();

  // Soft ember cheeks (25% opacity)
  ctx.fillStyle = 'rgba(255, 122, 61, 0.25)';
  ctx.beginPath();
  ctx.arc(size * 0.31, size * 0.56, size * 0.075, 0, Math.PI * 2);
  ctx.arc(size * 0.69, size * 0.56, size * 0.075, 0, Math.PI * 2);
  ctx.fill();

  // Two round ink eyes (~9% diameter)
  ctx.fillStyle = '#0E1210';
  const eyeRadius = size * 0.045;
  ctx.beginPath();
  ctx.arc(size * 0.38, size * 0.42, eyeRadius, 0, Math.PI * 2);
  ctx.arc(size * 0.62, size * 0.42, eyeRadius, 0, Math.PI * 2);
  ctx.fill();

  // Smile arc (~56% width, round cap, ~7% stroke)
  ctx.strokeStyle = '#0E1210';
  ctx.lineWidth = size * 0.068;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(cx, size * 0.50, size * 0.28, 0.18 * Math.PI, 0.82 * Math.PI);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Triggers a 3-second full-viewport 3D celebration ('confetti' with 3D smileys, or 'hearts').
 * Lazy-loads Three.js via dynamic import() and disposes all GPU resources at 3.0s.
 */
export async function triggerCelebration(originElement, { particleType = 'confetti' } = {}) {
  if (typeof window === 'undefined') return null;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return null;
  if (document.visibilityState === 'hidden') return null;
  if (originElement && !isElementVisible(originElement)) return null;
  if (isPlaying) return null;

  isPlaying = true;
  let disposed = false;

  const THREE = await import('three');
  if (disposed) {
    isPlaying = false;
    return null;
  }

  const isHearts = particleType === 'hearts';
  const count = isHearts ? HEARTS_COUNT : CONFETTI_COUNT;

  // Shared overlay container
  const container = document.createElement('div');
  container.setAttribute('aria-hidden', 'true');
  container.style.cssText =
    'position:fixed;inset:0;pointer-events:none;z-index:45;overflow:hidden;';

  // 0.00s - 0.15s brief soft flash
  const flashEl = document.createElement('div');
  flashEl.style.cssText = isHearts
    ? 'position:absolute;inset:0;background:var(--rose);opacity:0.05;transition:opacity 150ms ease-out;'
    : 'position:absolute;inset:0;background:var(--paper);opacity:0.06;transition:opacity 150ms ease-out;';
  container.appendChild(flashEl);

  if (!isHearts && originElement) {
    const rect = originElement.getBoundingClientRect();
    const cx = Math.round(((rect.left + rect.width / 2) / window.innerWidth) * 100);
    const cy = Math.round(((rect.top + rect.height / 2) / window.innerHeight) * 100);
    const glowEl = document.createElement('div');
    glowEl.style.cssText = `position:absolute;inset:0;background:radial-gradient(420px circle at ${cx}% ${cy}%, rgba(255,122,61,0.08), transparent 70%);opacity:1;transition:opacity 1000ms ease-out;`;
    container.appendChild(glowEl);
    requestAnimationFrame(() => {
      glowEl.style.opacity = '0';
    });
  }

  document.body.appendChild(container);
  requestAnimationFrame(() => {
    flashEl.style.opacity = '0';
  });

  // Shared WebGL Renderer
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
  } catch (err) {
    console.warn('WebGL celebration unavailable:', err);
    container.remove();
    isPlaying = false;
    return null;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 40);
  camera.position.set(0, 0, 12);

  // Lighting
  const dirLight = new THREE.DirectionalLight(0xf4efe4, isHearts ? 1.4 : 1.8);
  dirLight.position.set(-6, 10, 8);
  scene.add(dirLight);

  const hemiLight = new THREE.HemisphereLight(0xf4efe4, 0x151c18, isHearts ? 0.5 : 0.9);
  scene.add(hemiLight);

  if (isHearts) {
    const rimLight = new THREE.PointLight(0xff7a3d, 0.9, 25);
    rimLight.position.set(0, -6, 6);
    scene.add(rimLight);
  } else {
    const ambientLight = new THREE.AmbientLight(0xf4efe4, 0.45);
    scene.add(ambientLight);
  }

  // Primary InstancedMesh (confetti or hearts)
  const geometry = isHearts ? createHeartGeometry(THREE) : createConfettiGeometry(THREE);
  const material = isHearts
    ? new THREE.MeshPhysicalMaterial({
        roughness: 0.25,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.15,
      })
    : new THREE.MeshStandardMaterial({
        roughness: 0.6,
        metalness: 0,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
      });

  const mesh = new THREE.InstancedMesh(geometry, material, count);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);

  // Per-instance physics buffers for primary mesh
  const px = new Float32Array(count);
  const py = new Float32Array(count);
  const pz = new Float32Array(count);
  const vx = new Float32Array(count);
  const vy = new Float32Array(count);
  const rx = new Float32Array(count);
  const ry = new Float32Array(count);
  const rz = new Float32Array(count);
  const vrx = new Float32Array(count);
  const vry = new Float32Array(count);
  const vrz = new Float32Array(count);
  const freq = new Float32Array(count);
  const phase = new Float32Array(count);
  const amp = new Float32Array(count);
  const waveDelay = new Float32Array(count);
  const depthScale = new Float32Array(count);
  const popScale = new Float32Array(count);

  const color = new THREE.Color();
  const halfHeight = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
  const halfWidth = halfHeight * camera.aspect;

  for (let i = 0; i < count; i++) {
    const wave = i % 3;
    waveDelay[i] = (isHearts ? 0.15 : 0.08) + wave * 0.38;
    px[i] = (Math.random() * 2 - 1) * (halfWidth + 0.8);
    pz[i] = -4 + Math.random() * 6;
    depthScale[i] = 0.72 + ((pz[i] + 4) / 6) * 0.48;
    popScale[i] = 1;

    if (isHearts) {
      py[i] = -halfHeight - 0.6 - Math.random() * 1.4;
      vx[i] = (Math.random() - 0.5) * 0.4;
      vy[i] = 2.6 + Math.random() * 2.2;
      amp[i] = 0.2 + Math.random() * 0.4;
      freq[i] = (0.6 + Math.random() * 0.6) * Math.PI * 2;
      phase[i] = Math.random() * Math.PI * 2;
      ry[i] = (Math.random() - 0.5) * 0.5;
      rz[i] = (Math.random() - 0.5) * 0.25;
      color.setHex(pickHeartColor(Math.random()));
    } else {
      py[i] = halfHeight + 0.2 + Math.random() * 1.2;
      vx[i] = (Math.random() - 0.5) * 2.8;
      vy[i] = -(4.8 + Math.random() * 4.2);
      rx[i] = Math.random() * Math.PI * 2;
      ry[i] = Math.random() * Math.PI * 2;
      rz[i] = Math.random() * Math.PI * 2;
      vrx[i] = (Math.random() - 0.5) * 7;
      vry[i] = (Math.random() - 0.5) * 7;
      vrz[i] = (Math.random() - 0.5) * 5;
      freq[i] = (3 + Math.random() * 2) * Math.PI * 2;
      phase[i] = Math.random() * Math.PI * 2;
      color.setHex(pickConfettiColor(Math.random()));
    }
    mesh.setColorAt(i, color);
  }
  if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

  // 24 3D Smiley Discs (confetti mode only)
  let smileyTexture = null;
  let smileyGeo = null;
  let smileyBackGeo = null;
  let smileyMat = null;
  let smileyBackMat = null;
  let smileyMesh = null;
  let smileyBackMesh = null;

  let spx, spy, spz, svx, svy, sbobAmp, sbobFreq, swobbleFreq, sphase, swaveDelay, sdepthScale, spopOut;

  if (!isHearts) {
    smileyTexture = createSmileyTexture(THREE);
    smileyGeo = new THREE.CircleGeometry(0.35, 28); // ~0.7 units across
    smileyBackGeo = new THREE.CircleGeometry(0.335, 24);

    smileyMat = new THREE.MeshStandardMaterial({
      map: smileyTexture,
      roughness: 0.5,
      metalness: 0,
      side: THREE.DoubleSide,
    });
    smileyBackMat = new THREE.MeshStandardMaterial({
      color: 0xd9622b, // darker ember coin backing
      roughness: 0.6,
      metalness: 0,
      side: THREE.DoubleSide,
    });

    smileyMesh = new THREE.InstancedMesh(smileyGeo, smileyMat, SMILEY_COUNT);
    smileyMesh.frustumCulled = false;
    smileyMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(smileyMesh);

    smileyBackMesh = new THREE.InstancedMesh(smileyBackGeo, smileyBackMat, SMILEY_COUNT);
    smileyBackMesh.frustumCulled = false;
    smileyBackMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    scene.add(smileyBackMesh);

    spx = new Float32Array(SMILEY_COUNT);
    spy = new Float32Array(SMILEY_COUNT);
    spz = new Float32Array(SMILEY_COUNT);
    svx = new Float32Array(SMILEY_COUNT);
    svy = new Float32Array(SMILEY_COUNT);
    sbobAmp = new Float32Array(SMILEY_COUNT);
    sbobFreq = new Float32Array(SMILEY_COUNT);
    swobbleFreq = new Float32Array(SMILEY_COUNT);
    sphase = new Float32Array(SMILEY_COUNT);
    swaveDelay = new Float32Array(SMILEY_COUNT);
    sdepthScale = new Float32Array(SMILEY_COUNT);
    spopOut = new Float32Array(SMILEY_COUNT);

    for (let i = 0; i < SMILEY_COUNT; i++) {
      // 4 in wave 1, 10 in wave 2, 10 in wave 3
      const wave = i < 4 ? 0 : i < 14 ? 1 : 2;
      swaveDelay[i] = 0.15 + wave * 0.38;
      spx[i] = (Math.random() * 2 - 1) * (halfWidth * 0.92);
      spy[i] = halfHeight + 0.3 + Math.random() * 0.9;
      spz[i] = -3.5 + Math.random() * 5.5;
      sdepthScale[i] = 0.78 + ((spz[i] + 4) / 6) * 0.44;
      svx[i] = (Math.random() - 0.5) * 1.4;
      svy[i] = -(2.9 + Math.random() * 2.2); // ~60% of confetti speed
      sbobAmp[i] = 0.05 + Math.random() * 0.07;
      sbobFreq[i] = (0.8 + Math.random() * 0.6) * Math.PI * 2;
      swobbleFreq[i] = (0.5 + Math.random() * 0.5) * Math.PI * 2;
      sphase[i] = Math.random() * Math.PI * 2;
      spopOut[i] = 1;
    }
  }

  // Reusable math objects
  const _pos = new THREE.Vector3();
  const _euler = new THREE.Euler();
  const _quat = new THREE.Quaternion();
  const _scale = new THREE.Vector3();
  const _mat = new THREE.Matrix4();

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  };
  window.addEventListener('resize', onResize, { passive: true });

  let pausedAt = 0;
  let totalPausedMs = 0;
  const onVisibilityChange = () => {
    if (document.visibilityState === 'hidden') {
      pausedAt = performance.now();
    } else if (pausedAt > 0) {
      totalPausedMs += performance.now() - pausedAt;
      pausedAt = 0;
      prevTime = performance.now();
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  let rafId = null;
  const startTime = performance.now();
  let prevTime = startTime;

  const cleanup = () => {
    if (disposed) return;
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    window.removeEventListener('resize', onResize);
    document.removeEventListener('visibilitychange', onVisibilityChange);
    geometry.dispose();
    material.dispose();
    if (smileyGeo) smileyGeo.dispose();
    if (smileyBackGeo) smileyBackGeo.dispose();
    if (smileyMat) smileyMat.dispose();
    if (smileyBackMat) smileyBackMat.dispose();
    if (smileyTexture) smileyTexture.dispose();
    renderer.dispose();
    container.remove();
    isPlaying = false;
    if (activeCleanup === cleanup) activeCleanup = null;
  };
  activeCleanup = cleanup;

  const tick = (t) => {
    if (disposed) return;
    if (document.visibilityState === 'hidden') {
      rafId = requestAnimationFrame(tick);
      return;
    }

    const elapsed = (t - startTime - totalPausedMs) / 1000;
    if (elapsed >= DURATION_SEC) {
      cleanup();
      return;
    }

    const dt = Math.min(0.05, Math.max(0, (t - prevTime) / 1000));
    prevTime = t;

    if (elapsed >= FADE_START_SEC) {
      const fadeProgress = (elapsed - FADE_START_SEC) / (DURATION_SEC - FADE_START_SEC);
      container.style.opacity = String(Math.max(0, 1 - fadeProgress));
    }

    // Update primary instances (confetti or hearts)
    for (let i = 0; i < count; i++) {
      if (elapsed < waveDelay[i]) {
        _scale.set(0, 0, 0);
        _pos.set(0, 100, 0);
        _quat.identity();
        _mat.compose(_pos, _quat, _scale);
        mesh.setMatrixAt(i, _mat);
        continue;
      }

      if (isHearts) {
        vy[i] += 1.4 * dt;
        const sway = Math.sin(elapsed * freq[i] + phase[i]) * amp[i];
        px[i] += (vx[i] + sway) * dt;
        py[i] += vy[i] * dt;

        if (py[i] > halfHeight + 0.4) {
          popScale[i] = Math.max(0, popScale[i] - dt * 6.5);
        }

        const wobbleY = Math.sin(elapsed * 1.5 + phase[i]) * 0.44;
        const tiltZ = Math.cos(elapsed * 1.2 + phase[i]) * 0.14;
        const s = depthScale[i] * popScale[i];

        _pos.set(px[i], py[i], pz[i]);
        _euler.set(0, wobbleY, tiltZ);
        _quat.setFromEuler(_euler);
        _scale.set(s, s, s);
      } else {
        vy[i] += -9.8 * 0.75 * dt;
        vy[i] *= 1 - 0.35 * dt;
        const wind = Math.sin(elapsed * 1.4 + phase[i]) * 0.9;
        px[i] += (vx[i] + wind) * dt;
        py[i] += vy[i] * dt;

        rx[i] += vrx[i] * dt;
        ry[i] += vry[i] * dt;
        rz[i] += vrz[i] * dt;

        const flutterWidth = 0.55 + 0.45 * Math.abs(Math.sin(elapsed * freq[i] + phase[i]));
        const s = depthScale[i];

        _pos.set(px[i], py[i], pz[i]);
        _euler.set(rx[i], ry[i], rz[i]);
        _quat.setFromEuler(_euler);
        _scale.set(s * flutterWidth, s, s);
      }

      _mat.compose(_pos, _quat, _scale);
      mesh.setMatrixAt(i, _mat);
    }
    mesh.instanceMatrix.needsUpdate = true;

    // Update 24 3D smiley discs (confetti mode)
    if (smileyMesh && smileyBackMesh) {
      for (let i = 0; i < SMILEY_COUNT; i++) {
        const activeTime = elapsed - swaveDelay[i];
        if (activeTime < 0) {
          _scale.set(0, 0, 0);
          _pos.set(0, 100, 0);
          _quat.identity();
          _mat.compose(_pos, _quat, _scale);
          smileyMesh.setMatrixAt(i, _mat);
          smileyBackMesh.setMatrixAt(i, _mat);
          continue;
        }

        // Pop-in over 180ms with 1.08 overshoot
        let popIn = 1;
        if (activeTime < 0.18) {
          const p = activeTime / 0.18;
          popIn = p < 0.7 ? (p / 0.7) * 1.08 : 1.08 - ((p - 0.7) / 0.3) * 0.08;
        }

        svy[i] += -9.8 * 0.4 * dt;
        svy[i] *= 1 - 0.25 * dt;
        spx[i] += svx[i] * dt;
        spy[i] += svy[i] * dt;

        if (spy[i] < -halfHeight - 0.2 || elapsed >= FADE_START_SEC) {
          spopOut[i] = Math.max(0, spopOut[i] - dt * 6.5);
        }

        const bobY = Math.sin(elapsed * sbobFreq[i] + sphase[i]) * sbobAmp[i];
        const wobbleZ = Math.sin(elapsed * swobbleFreq[i] + sphase[i]) * 0.21; // ±12 deg
        const s = sdepthScale[i] * popIn * spopOut[i];

        _euler.set(0, 0, wobbleZ);
        _quat.setFromEuler(_euler);
        _scale.set(s, s, s);

        // Front face
        _pos.set(spx[i], spy[i] + bobY, spz[i]);
        _mat.compose(_pos, _quat, _scale);
        smileyMesh.setMatrixAt(i, _mat);

        // Coin backing offset -0.03 on Z
        _pos.set(spx[i], spy[i] + bobY, spz[i] - 0.03);
        _mat.compose(_pos, _quat, _scale);
        smileyBackMesh.setMatrixAt(i, _mat);
      }
      smileyMesh.instanceMatrix.needsUpdate = true;
      smileyBackMesh.instanceMatrix.needsUpdate = true;
    }

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
  return cleanup;
}

export function disposeCelebration() {
  activeCleanup?.();
}
