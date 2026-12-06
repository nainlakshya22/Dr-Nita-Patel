/**
 * SIGNATURE SCROLL-DRIVEN 3D ORGANIC EXPERIENCE
 * Translucent biological cellular-collagen membrane & suspended micro-pearls
 * Choreographed via GSAP ScrollTrigger across homepage narrative sections.
 * Automatically pauses when offscreen or while #skin-3d-section is active.
 */

(function () {
  'use strict';

  const Sig3D = {
    host: null,
    scene: null,
    camera: null,
    renderer: null,
    group: null,
    membrane: null,
    wireOverlay: null,
    ribbons: [],
    pearls: [],
    animId: null,
    clock: null,
    scrollState: {
      progress: 0,
      posX: 1.95,
      posY: 0.12,
      scale: 1.0,
      rotX: 0.25,
      rotY: 0.4,
      rotZ: 0.08,
      opacity: 0.78
    },
    mouse: { tx: 0, ty: 0, cx: 0, cy: 0 },
    isPausedBySkinLab: false,
    isHomeActive: false,
    hasReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    isMobile: window.innerWidth <= 768,
    cleanupFns: [],
    memBasePos: null,
    memGeo: null
  };

  function renderStaticFallback(host) {
    host.innerHTML = `
      <div class="signature-3d-fallback" aria-hidden="true">
        <div class="fallback-orb fallback-orb--teal"></div>
        <div class="fallback-orb fallback-orb--champagne"></div>
        <div class="fallback-ring"></div>
      </div>
    `;
  }

  function isWebGLAvailable() {
    try {
      const canvas = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
    } catch (e) {
      return false;
    }
  }

  window.disposeSignature3D = function () {
    Sig3D.isHomeActive = false;
    if (Sig3D.animId) {
      cancelAnimationFrame(Sig3D.animId);
      Sig3D.animId = null;
    }
    Sig3D.cleanupFns.forEach(fn => { try { fn(); } catch (e) {} });
    Sig3D.cleanupFns = [];
    if (Sig3D.renderer) {
      Sig3D.renderer.dispose();
      Sig3D.renderer = null;
    }
    if (Sig3D.host) {
      Sig3D.host.innerHTML = '';
    }
  };

  window.initSignature3D = function () {
    const host = document.getElementById('signature-3d-stage');
    if (!host) return;
    Sig3D.host = host;
    Sig3D.isMobile = window.innerWidth <= 768;
    Sig3D.isHomeActive = true;

    if (!window.THREE || !isWebGLAvailable()) {
      renderStaticFallback(host);
      return;
    }

    window.disposeSignature3D();
    Sig3D.isHomeActive = true;
    Sig3D.isPausedBySkinLab = false;

    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;

    const scene = new THREE.Scene();
    Sig3D.scene = scene;

    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 100);
    camera.position.set(0, 0, Sig3D.isMobile ? 7.1 : 7.2);
    Sig3D.camera = camera;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !Sig3D.isMobile, alpha: true, powerPreference: 'high-performance' });
    } catch (err) {
      renderStaticFallback(host);
      return;
    }
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, Sig3D.isMobile ? 1.5 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block;pointer-events:none;';
    host.appendChild(renderer.domElement);
    Sig3D.renderer = renderer;

    // Rich Editorial Studio Lighting (Medical Teal + Ice Blue + Warm Champagne Rim)
    const hemi = new THREE.HemisphereLight(0xFFFDF9, 0x1B5E5A, 1.05);
    scene.add(hemi);

    const key = new THREE.DirectionalLight(0xFFF8EE, 1.35);
    key.position.set(5, 6, 6);
    scene.add(key);

    const tealRim = new THREE.PointLight(0x1B5E5A, 2.1, 20);
    tealRim.position.set(-4, -2, 4);
    scene.add(tealRim);

    const champagneRim = new THREE.PointLight(0xC5A880, 1.6, 18);
    champagneRim.position.set(4, 3, 2);
    scene.add(champagneRim);

    const group = new THREE.Group();
    const initialX = Sig3D.isMobile ? 0.35 : 1.95;
    const initialY = Sig3D.isMobile ? -0.15 : 0.12;
    Sig3D.scrollState.posX = initialX;
    Sig3D.scrollState.posY = initialY;
    Sig3D.scrollState.opacity = Sig3D.isMobile ? 0.68 : 0.84;
    group.position.set(initialX, initialY, 0);
    scene.add(group);
    Sig3D.group = group;

    // A. Signature Organic Translucent Cellular Membrane (Deep Ice-Teal & Pearl Sheen)
    const detail = Sig3D.isMobile ? 3 : 5;
    const memGeo = new THREE.IcosahedronGeometry(Sig3D.isMobile ? 1.52 : 1.44, detail);
    Sig3D.memGeo = memGeo;
    Sig3D.memBasePos = new Float32Array(memGeo.attributes.position.array);

    const memMat = new THREE.MeshPhysicalMaterial({
      color: 0x9BC3C8,
      roughness: 0.22,
      metalness: 0.06,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
      transparent: true,
      opacity: Sig3D.isMobile ? 0.64 : 0.62,
      emissive: new THREE.Color(0x1B5E5A),
      emissiveIntensity: 0.18
    });
    const membrane = new THREE.Mesh(memGeo, memMat);
    group.add(membrane);
    Sig3D.membrane = membrane;

    // Crisp Medical Teal & Champagne Lattice Wireframe Shell
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x164E4A,
      wireframe: true,
      transparent: true,
      opacity: Sig3D.isMobile ? 0.26 : 0.20
    });
    const wireOverlay = new THREE.Mesh(memGeo, wireMat);
    wireOverlay.scale.setScalar(1.035);
    group.add(wireOverlay);
    Sig3D.wireOverlay = wireOverlay;

    // B. Two Sweeping Organic Collagen Ribbons (Restrained Teal + Warm Champagne)
    Sig3D.ribbons = [];
    const ribbonConfigs = [
      { radius: 1.92, tiltX: 0.72, tiltZ: 0.28, color: 0x1B5E5A, op: Sig3D.isMobile ? 0.62 : 0.52 },
      { radius: 2.22, tiltX: -0.58, tiltZ: -0.34, color: 0xB89B72, op: Sig3D.isMobile ? 0.52 : 0.44 }
    ];
    ribbonConfigs.forEach((cfg) => {
      const pts = [];
      const steps = Sig3D.isMobile ? 28 : 44;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 1.65;
        const r = cfg.radius + Math.sin(a * 3) * 0.14;
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a * 2) * 0.28, Math.sin(a) * r));
      }
      const tubeGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), steps, Sig3D.isMobile ? 0.032 : 0.026, 8, false);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.3,
        metalness: 0.12,
        transparent: true,
        opacity: cfg.op
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      mesh.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      group.add(mesh);
      Sig3D.ribbons.push(mesh);
    });

    // C. Suspended Cellular Micro-Pearls (Warm Champagne & Porcelain)
    Sig3D.pearls = [];
    const pearlCount = Sig3D.isMobile ? 5 : 8;
    const pearlGeo = new THREE.SphereGeometry(Sig3D.isMobile ? 0.085 : 0.072, 12, 12);
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xC5A880,
      roughness: 0.22,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.82
    });
    for (let i = 0; i < pearlCount; i++) {
      const ang = (i / pearlCount) * Math.PI * 2;
      const rad = 1.7 + (i % 3) * 0.32;
      const p = new THREE.Mesh(pearlGeo, pearlMat);
      const bx = Math.cos(ang) * rad;
      const by = Math.sin(ang * 2) * 0.65;
      const bz = Math.sin(ang) * rad;
      p.position.set(bx, by, bz);
      p.userData = { bx, by, bz, phase: i * 0.9 };
      group.add(p);
      Sig3D.pearls.push(p);
    }

    // Pause Signature 3D while interactive 3D Histology Lab is visible on screen
    const skinLabEl = document.getElementById('skin-3d-section');
    if (skinLabEl && 'IntersectionObserver' in window) {
      const labObs = new IntersectionObserver((entries) => {
        Sig3D.isPausedBySkinLab = entries[0].isIntersecting;
      }, { threshold: 0.15 });
      labObs.observe(skinLabEl);
      Sig3D.cleanupFns.push(() => labObs.disconnect());
    }

    // Subtle cursor parallax on desktop
    if (!Sig3D.isMobile) {
      const onMouse = (e) => {
        Sig3D.mouse.tx = ((e.clientX / window.innerWidth) * 2 - 1) * 0.22;
        Sig3D.mouse.ty = ((e.clientY / window.innerHeight) * 2 - 1) * 0.16;
      };
      window.addEventListener('mousemove', onMouse, { passive: true });
      Sig3D.cleanupFns.push(() => window.removeEventListener('mousemove', onMouse));
    }

    const onResize = () => {
      if (!Sig3D.renderer || !Sig3D.camera) return;
      const nw = window.innerWidth || 1280;
      const nh = window.innerHeight || 800;
      Sig3D.isMobile = nw <= 768;
      Sig3D.camera.aspect = nw / nh;
      Sig3D.camera.position.z = Sig3D.isMobile ? 8.8 : 7.4;
      Sig3D.camera.updateProjectionMatrix();
      Sig3D.renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);
    Sig3D.cleanupFns.push(() => window.removeEventListener('resize', onResize));

    // GSAP ScrollTrigger Choreography across Homepage Sections
    setupScrollChoreography();

    Sig3D.clock = new THREE.Clock();

    function renderLoop() {
      if (!Sig3D.isHomeActive) return;
      Sig3D.animId = requestAnimationFrame(renderLoop);

      // Pause GPU work when dark 3D Histology Lab covers viewport
      const targetStageOp = Sig3D.isPausedBySkinLab ? 0.0 : Sig3D.scrollState.opacity;
      host.style.opacity = targetStageOp.toFixed(3);
      if (Sig3D.isPausedBySkinLab && targetStageOp < 0.02) return;

      const t = Sig3D.clock.getElapsedTime();

      // Gentle organic wave displacement on membrane vertices
      if (!Sig3D.hasReducedMotion && Sig3D.memGeo && Sig3D.memBasePos) {
        const pos = Sig3D.memGeo.attributes.position;
        const base = Sig3D.memBasePos;
        const amp = Sig3D.isMobile ? 0.075 : 0.11;
        for (let i = 0; i < pos.count; i++) {
          const bx = base[i * 3];
          const by = base[i * 3 + 1];
          const bz = base[i * 3 + 2];
          const wave = Math.sin(bx * 1.9 + t * 0.75) * Math.cos(by * 1.9 + t * 0.6) * amp
            + Math.sin(bz * 2.2 - t * 0.55) * (amp * 0.55);
          const factor = 1 + wave;
          pos.setXYZ(i, bx * factor, by * factor, bz * factor);
        }
        pos.needsUpdate = true;
        Sig3D.memGeo.computeVertexNormals();
      }

      Sig3D.mouse.cx += (Sig3D.mouse.tx - Sig3D.mouse.cx) * 0.05;
      Sig3D.mouse.cy += (Sig3D.mouse.ty - Sig3D.mouse.cy) * 0.05;

      const s = Sig3D.scrollState;
      group.position.x += ((s.posX + Sig3D.mouse.cx) - group.position.x) * 0.08;
      group.position.y += ((s.posY - Sig3D.mouse.cy) - group.position.y) * 0.08;
      const curScale = group.scale.x + (s.scale - group.scale.x) * 0.08;
      group.scale.setScalar(curScale);

      const ambientSpin = Sig3D.hasReducedMotion ? 0 : t * 0.12;
      group.rotation.x += (s.rotX - group.rotation.x) * 0.08;
      group.rotation.y += ((s.rotY + ambientSpin) - group.rotation.y) * 0.08;
      group.rotation.z += (s.rotZ - group.rotation.z) * 0.08;

      if (!Sig3D.hasReducedMotion) {
        Sig3D.ribbons.forEach((rb, idx) => {
          rb.rotation.y = t * (0.14 - idx * 0.06);
        });
        Sig3D.pearls.forEach(p => {
          const { bx, by, bz, phase } = p.userData;
          p.position.set(bx, by + Math.sin(t * 0.85 + phase) * 0.12, bz);
        });
      }

      renderer.render(scene, camera);
    }
    renderLoop();
  };

  function setupScrollChoreography() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const s = Sig3D.scrollState;
    const isMob = Sig3D.isMobile;

    // Master continuous scroll timeline across the entire homepage
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '#app-main',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.9
      }
    });

    tl.to(s, {
      // Stage 1 -> 2: Hero into Doctor Introduction (drifts smoothly across screen)
      posX: isMob ? -0.45 : -1.75,
      posY: isMob ? 0.1 : -0.05,
      rotY: 1.35,
      rotX: 0.42,
      scale: isMob ? 0.96 : 1.06,
      opacity: isMob ? 0.52 : 0.56,
      duration: 1.2
    })
    .to(s, {
      // Stage 3: Clinical Disciplines & Treatment Explorer
      posX: isMob ? 0.42 : 1.35,
      posY: 0.05,
      rotY: 2.4,
      rotZ: -0.18,
      scale: isMob ? 0.92 : 1.18,
      opacity: isMob ? 0.44 : 0.42,
      duration: 1.5
    })
    .to(s, {
      // Stage 4 -> 5: Clinical Approach & Patient Hospitality
      posX: isMob ? -0.38 : -1.4,
      posY: 0.08,
      rotY: 3.6,
      rotX: 0.18,
      scale: isMob ? 0.88 : 0.96,
      opacity: isMob ? 0.48 : 0.48,
      duration: 1.5
    })
    .to(s, {
      // Stage 6: Final Marina del Rey Location & CTA (serene fade accent)
      posX: isMob ? 0.15 : 1.65,
      posY: -0.1,
      rotY: 4.5,
      scale: 0.86,
      opacity: isMob ? 0.36 : 0.34,
      duration: 1.0
    });
  }
})();
