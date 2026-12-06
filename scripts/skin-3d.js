/**
 * 3D REALISTIC ANATOMICAL SKIN HISTOLOGY & LASER DEPTH VISUALIZATION
 * Three.js WebGL • Procedural Epidermal Micro-Relief • Vascular Capillary Plexus
 * Hair Follicle + Sebaceous Gland + Eccrine Sweat Gland + Golden Adipose Lobules
 * Advance Dermatology & Laser Medical Center — Dr. Nita Patel, MD
 */

(function () {
  'use strict';

  const Skin3D = {
    container: null,
    scene: null,
    camera: null,
    renderer: null,
    rootGroup: null,
    laserBeamGroup: null,
    laserBeamMesh: null,
    laserRingMesh: null,
    layers: {},
    layerMaterials: {},
    raycastMeshes: [],
    activeLayer: 'all',
    isDragging: false,
    pointerMoved: false,
    pointerDownPos: { x: 0, y: 0 },
    previousMousePosition: { x: 0, y: 0 },
    targetRotation: { x: 0.26, y: 0.58 },
    currentRotation: { x: 0.26, y: 0.58 },
    targetZoom: 5.5,
    currentZoom: 5.5,
    targetLookY: 0,
    currentLookY: 0,
    animFrameId: null,
    isVisible: true,
    observer: null,
    cleanupFns: [],
    hasReducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };

  const LAYER_DATA = {
    all: {
      badge: "Complete Cross-Section",
      name: "Cutaneous Architecture & Laser Depth",
      depth: "0.05 mm – 10.0+ mm",
      cellularProfile: "A living three-tier anatomical block uniting the stratified epidermis, the vascularized collagen-rich dermis (with hair follicle, sebaceous gland, and capillary loops), and the golden adipose hypodermis.",
      clinicalRole: "Dermatologic lasers and injectables target specific chromophores at exact tissue depths—melanin in the epidermis, hemoglobin and collagen in the dermis, and adipocytes in the hypodermis.",
      laserTarget: "Aurora KTP (532nm) · REGENLITE® (585nm) · PicoSure® (755nm) · SculpSure® (1060nm)",
      beamTargetY: 0.0,
      beamOpacity: 0.0,
      treatments: [
        { name: "Cynosure PicoSure® with Focus™ Lens", link: "#treatment/picosure" },
        { name: "REGENLITE® Non-Ablative Laser", link: "#treatment/regenlite" },
        { name: "Skin Cancer Screening & Image-Guided SRT", link: "#treatment/skin-cancer" }
      ],
      camLookY: 0.0,
      camZoom: 5.5
    },
    epidermis: {
      badge: "01 · Surface Barrier",
      name: "Epidermis & Basal Junction",
      depth: "0.05 mm – 0.15 mm",
      cellularProfile: "Stratified keratinocytes, basal melanocytes along the undulating dermal papillae junction, and a protective stratum corneum with natural micro-ridges and pores.",
      clinicalRole: "Primary barrier against UV radiation and moisture loss. Surface solar lentigines, actinic keratoses, and epidermal pigment reside in this layer.",
      laserTarget: "PicoSure® 755nm PressureWave™ · Medical Chemical Peels · DermTech Screening",
      beamTargetY: 1.05,
      beamOpacity: 0.5,
      treatments: [
        { name: "Cynosure PicoSure® (Pigment & Texture)", link: "#treatment/picosure" },
        { name: "Chemical Peels & Wrinkle Rejuvenation", link: "#treatment/chemical-peels" },
        { name: "Actinic Keratosis & Lesion Exam", link: "#treatment/actinic-lesions" }
      ],
      camLookY: 0.72,
      camZoom: 4.55
    },
    dermis: {
      badge: "02 · Vascular & Collagen Matrix",
      name: "Papillary & Reticular Dermis",
      depth: "1.5 mm – 3.0 mm",
      cellularProfile: "Dense pink-rose connective matrix of Type I & III collagen fibers, elastin, hair follicle bulb, sebaceous gland, coiled eccrine sweat gland, and arteriolar-venular capillary loops.",
      clinicalRole: "Provides tensile strength, bounce, and microvascular nourishment. Vascular and non-ablative lasers heat hemoglobin or stimulate fibroblasts for collagen renewal.",
      laserTarget: "REGENLITE® Biostimulation · Aurora KTP Vascular Laser · Acne & Rosacea Care",
      beamTargetY: 0.0,
      beamOpacity: 0.55,
      treatments: [
        { name: "REGENLITE® Non-Ablative Laser", link: "#treatment/regenlite" },
        { name: "Aurora KTP Vascular Laser", link: "#treatment/aurora-ktp" },
        { name: "Acne & Rosacea Medical Protocols", link: "#treatment/acne-rosacea" }
      ],
      camLookY: 0.0,
      camZoom: 4.55
    },
    hypodermis: {
      badge: "03 · Subcutaneous Adipose Plane",
      name: "Hypodermis & Adipose Lobules",
      depth: "3.0 mm – 10.0+ mm",
      cellularProfile: "Clustered golden-yellow adipose lobules separated by fibrous connective septa and deep vascular supply, cushioning skin above deeper facial and body musculature.",
      clinicalRole: "Provides thermal insulation, contour, and structural support. Deep 1060nm hyperthermic lasers and subdermal contour procedures act at this level.",
      laserTarget: "SculpSure® 1060nm Lipolysis · JUVÉDERM® XC · Kybella® Contouring",
      beamTargetY: -1.02,
      beamOpacity: 0.52,
      treatments: [
        { name: "SculpSure® Non-Invasive Body Contouring", link: "#treatment/sculpsure" },
        { name: "JUVÉDERM® XC Injectable Gel", link: "#treatment/juvederm-xc" },
        { name: "Kybella® Submental Contouring", link: "#treatment/kybella" }
      ],
      camLookY: -0.76,
      camZoom: 4.65
    }
  };

  // Procedural Epidermal Surface Micro-Relief & Pore Texture
  function createEpidermisSurfaceTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Warm living human skin undertone
    ctx.fillStyle = '#DFAD8C';
    ctx.fillRect(0, 0, size, size);

    // Subtle organic skin tone mottling
    for (let i = 0; i < 160; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 10 + Math.random() * 28;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, i % 2 === 0 ? 'rgba(236, 194, 165, 0.25)' : 'rgba(196, 138, 108, 0.20)');
      g.addColorStop(1, 'rgba(223, 173, 140, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine dermatoglyphic skin lines (criss-cross micro-grooves)
    ctx.strokeStyle = 'rgba(164, 108, 78, 0.22)';
    ctx.lineWidth = 1;
    for (let i = -size; i < size * 2; i += 22) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size * 0.45, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + size * 0.45, 0);
      ctx.stroke();
    }

    // Subtle natural pores
    for (let p = 0; p < 120; p++) {
      const px = Math.random() * size;
      const py = Math.random() * size;
      ctx.fillStyle = 'rgba(145, 92, 66, 0.32)';
      ctx.beginPath();
      ctx.arc(px, py, 1.3 + Math.random() * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Procedural Bump Map for Epidermis Micro-Texture
  function createSkinBumpTexture() {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = '#555555';
    ctx.lineWidth = 1.2;
    for (let i = -size; i < size * 2; i += 14) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + size * 0.45, size);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i, size);
      ctx.lineTo(i + size * 0.45, 0);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Procedural Vascularized Dermal Connective Texture
  function createDermisTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const baseGrad = ctx.createLinearGradient(0, 0, 0, size);
    baseGrad.addColorStop(0, '#D68982');
    baseGrad.addColorStop(0.5, '#C8726B');
    baseGrad.addColorStop(1, '#BA635E');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);

    // Woven collagen bundle striations
    for (let i = 0; i < 240; i++) {
      const y = Math.random() * size;
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(244, 210, 200, 0.22)' : 'rgba(150, 72, 68, 0.18)';
      ctx.lineWidth = 1.5 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(size * 0.33, y + (Math.random() - 0.5) * 28, size * 0.66, y + (Math.random() - 0.5) * 28, size, y);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Procedural Subcutaneous Adipose Matrix Texture
  function createHypodermisTexture() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#B8745B';
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 95; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = 14 + Math.random() * 22;
      const g = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, 2, x, y, r);
      g.addColorStop(0, '#F7DC88');
      g.addColorStop(0.7, '#E2B44C');
      g.addColorStop(1, 'rgba(175, 108, 78, 0.6)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  function createOrganicSlabGeometry(width, height, depth, segX, segZ, topAmp, bottomAmp, freq) {
    const geo = new THREE.BoxGeometry(width, height, depth, segX, 4, segZ);
    const pos = geo.attributes.position;
    const halfH = height / 2;

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      const waveTop = Math.sin(x * freq) * Math.cos(z * freq) * topAmp + Math.sin((x + z) * freq * 0.65) * (topAmp * 0.35);
      const waveBot = Math.sin(x * freq + 0.7) * Math.cos(z * freq + 0.4) * bottomAmp;

      const t = (y + halfH) / height;
      const offset = waveBot * (1 - t) + waveTop * t;
      pos.setY(i, y + offset);
    }

    geo.computeVertexNormals();
    return geo;
  }

  window.disposeSkin3DExperience = function () {
    if (Skin3D.animFrameId) {
      cancelAnimationFrame(Skin3D.animFrameId);
      Skin3D.animFrameId = null;
    }
    if (Skin3D.observer) {
      Skin3D.observer.disconnect();
      Skin3D.observer = null;
    }
    Skin3D.cleanupFns.forEach(fn => { try { fn(); } catch (e) {} });
    Skin3D.cleanupFns = [];
    if (Skin3D.renderer) {
      Skin3D.renderer.dispose();
      Skin3D.renderer = null;
    }
    Skin3D.layers = {};
    Skin3D.layerMaterials = {};
    Skin3D.raycastMeshes = [];
    Skin3D.laserBeamGroup = null;
  };

  function renderFallbackDiagram(container) {
    container.innerHTML = `
      <div style="height:100%; display:flex; flex-direction:column; justify-content:center; align-items:center; padding:24px; gap:12px;">
        <span style="font-family:var(--font-mono); font-size:0.72rem; color:#72B5B0; text-transform:uppercase; letter-spacing:0.1em;">Anatomical Layer Selector</span>
        <button type="button" onclick="window.select3DSkinLayer('epidermis')" style="width:100%; max-width:340px; padding:14px 16px; border-radius:6px; background:rgba(223,173,140,0.22); border:1px solid #DFAD8C; color:#FAF8F4; cursor:pointer; text-align:left;">
          <strong>01. Epidermis</strong> <span style="display:block; font-size:0.78rem; color:#D2D7DF;">0.05mm – 0.15mm · Surface Barrier &amp; Melanocytes</span>
        </button>
        <button type="button" onclick="window.select3DSkinLayer('dermis')" style="width:100%; max-width:340px; padding:16px; border-radius:6px; background:rgba(200,114,107,0.25); border:1px solid #D68982; color:#FAF8F4; cursor:pointer; text-align:left;">
          <strong>02. Dermis</strong> <span style="display:block; font-size:0.78rem; color:#D2D7DF;">1.5mm – 3.0mm · Collagen, Follicles &amp; Capillaries</span>
        </button>
        <button type="button" onclick="window.select3DSkinLayer('hypodermis')" style="width:100%; max-width:340px; padding:14px 16px; border-radius:6px; background:rgba(226,180,76,0.22); border:1px solid #E2B44C; color:#FAF8F4; cursor:pointer; text-align:left;">
          <strong>03. Hypodermis</strong> <span style="display:block; font-size:0.78rem; color:#D2D7DF;">3.0mm – 10.0mm+ · Subcutaneous Adipose Lobules</span>
        </button>
      </div>
    `;
    window.select3DSkinLayer('all');
  }

  window.initSkin3DExperience = function (containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!window.THREE) {
      renderFallbackDiagram(container);
      return;
    }

    window.disposeSkin3DExperience();
    Skin3D.container = container;
    Skin3D.container.innerHTML = '';

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 440;

    const scene = new THREE.Scene();
    Skin3D.scene = scene;

    const camera = new THREE.PerspectiveCamera(39, width / height, 0.1, 100);
    Skin3D.currentZoom = 5.5;
    Skin3D.targetZoom = 5.5;
    Skin3D.currentLookY = 0;
    Skin3D.targetLookY = 0;
    Skin3D.currentRotation = { x: 0.26, y: 0.58 };
    Skin3D.targetRotation = { x: 0.26, y: 0.58 };
    camera.position.set(0, 1.15, Skin3D.currentZoom);
    camera.lookAt(0, 0, 0);
    Skin3D.camera = camera;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) {
      renderFallbackDiagram(container);
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.maxWidth = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);
    Skin3D.renderer = renderer;

    // Warm Medical Studio Lighting (enhances organic tissue colors & subsurface warmth)
    const hemiLight = new THREE.HemisphereLight(0xFFF6EC, 0x3D1F1B, 0.92);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xFFF8F0, 1.25);
    keyLight.position.set(4.5, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xFFD9C7, 0.55);
    fillLight.position.set(-5, 2, 4);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xE8F2F2, 0.5);
    rimLight.position.set(-4, 4, -5);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.rotation.set(Skin3D.currentRotation.x, Skin3D.currentRotation.y, 0);
    scene.add(rootGroup);
    Skin3D.rootGroup = rootGroup;

    const w = 2.45;
    const d = 2.45;

    const epiTex = createEpidermisSurfaceTexture();
    const epiBump = createSkinBumpTexture();
    const dermTex = createDermisTexture();
    const hypoTex = createHypodermisTexture();

    // -----------------------------------------------------------------------
    // 1. EPIDERMIS (Living Skin Tone + Stratum Corneum + Basal Melanocytes)
    // -----------------------------------------------------------------------
    const epiGroup = new THREE.Group();
    epiGroup.position.y = 0.72;
    const epiGeo = createOrganicSlabGeometry(w, 0.30, d, 28, 28, 0.025, 0.075, 4.5);
    const epiMat = new THREE.MeshPhysicalMaterial({
      color: 0xF5D2BA,
      map: epiTex,
      bumpMap: epiBump,
      bumpScale: 0.015,
      roughness: 0.48,
      metalness: 0.0,
      clearcoat: 0.18,
      clearcoatRoughness: 0.55,
      transparent: true,
      opacity: 0.98,
      emissive: new THREE.Color(0x5A2E1E),
      emissiveIntensity: 0.05
    });
    const epiMesh = new THREE.Mesh(epiGeo, epiMat);
    epiMesh.userData.layerKey = 'epidermis';
    epiGroup.add(epiMesh);
    Skin3D.raycastMeshes.push(epiMesh);

    // Thin Stratum Corneum Translucent Top Membrane
    const scGeo = createOrganicSlabGeometry(w + 0.01, 0.045, d + 0.01, 20, 20, 0.025, 0.025, 4.5);
    const scMat = new THREE.MeshStandardMaterial({
      color: 0xF3DFCF,
      roughness: 0.55,
      transparent: true,
      opacity: 0.45
    });
    const scMesh = new THREE.Mesh(scGeo, scMat);
    scMesh.position.y = 0.155;
    scMesh.userData.layerKey = 'epidermis';
    epiGroup.add(scMesh);

    // Basal Melanocytes nestled at the dermal-epidermal junction
    const melanoGeo = new THREE.SphereGeometry(0.032, 10, 10);
    const melanoMat = new THREE.MeshStandardMaterial({ color: 0x7A4728, roughness: 0.5, transparent: true, opacity: 0.92 });
    for (let gx = -0.86; gx <= 0.86; gx += 0.43) {
      for (let gz = -0.86; gz <= 0.86; gz += 0.43) {
        const mel = new THREE.Mesh(melanoGeo, melanoMat);
        const waveY = Math.sin(gx * 4.5 + 0.7) * Math.cos(gz * 4.5 + 0.4) * 0.075;
        mel.position.set(gx, -0.14 + waveY, gz);
        epiGroup.add(mel);
      }
    }

    // Natural Curved Hair Shaft emerging above surface
    const hairUpperCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.38, -0.15, 0.35),
      new THREE.Vector3(-0.32, 0.22, 0.31),
      new THREE.Vector3(-0.22, 0.58, 0.26)
    ]);
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x241B17, roughness: 0.38, transparent: true, opacity: 0.96 });
    epiGroup.add(new THREE.Mesh(new THREE.TubeGeometry(hairUpperCurve, 16, 0.022, 8, false), hairMat));

    rootGroup.add(epiGroup);
    Skin3D.layers.epidermis = epiGroup;
    Skin3D.layerMaterials.epidermis = [epiMat, scMat, melanoMat, hairMat];

    // -----------------------------------------------------------------------
    // 2. DERMIS (Vascular Rose Tissue + Follicle Bulb + Sebaceous + Sweat Gland + Capillaries)
    // -----------------------------------------------------------------------
    const dermGroup = new THREE.Group();
    dermGroup.position.y = 0.0;
    const dermGeo = createOrganicSlabGeometry(w, 0.92, d, 28, 28, 0.075, 0.045, 4.5);
    const dermMat = new THREE.MeshPhysicalMaterial({
      color: 0xE69A92,
      map: dermTex,
      roughness: 0.58,
      metalness: 0.0,
      clearcoat: 0.12,
      transparent: true,
      opacity: 0.78,
      emissive: new THREE.Color(0x6E2622),
      emissiveIntensity: 0.06
    });
    const dermMesh = new THREE.Mesh(dermGeo, dermMat);
    dermMesh.userData.layerKey = 'dermis';
    dermGroup.add(dermMesh);
    Skin3D.raycastMeshes.push(dermMesh);

    const dermExtras = [];

    // Hair Follicle Root Sheath & Dermal Papilla Bulb inside Dermis
    const rootCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.46, -0.36, 0.42),
      new THREE.Vector3(-0.42, 0.05, 0.39),
      new THREE.Vector3(-0.38, 0.48, 0.35)
    ]);
    const follicleMat = new THREE.MeshStandardMaterial({ color: 0x4A2B20, roughness: 0.45, transparent: true, opacity: 0.94 });
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xB85D55, roughness: 0.4, transparent: true, opacity: 0.92 });
    dermExtras.push(follicleMat, bulbMat);
    dermGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rootCurve, 14, 0.032, 8, false), follicleMat));
    const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), bulbMat);
    bulbMesh.scale.set(1, 1.35, 1);
    bulbMesh.position.set(-0.46, -0.37, 0.42);
    dermGroup.add(bulbMesh);

    // Lobular Sebaceous Gland attached to Follicle
    const sebMat = new THREE.MeshStandardMaterial({ color: 0xE8C882, roughness: 0.42, transparent: true, opacity: 0.92 });
    dermExtras.push(sebMat);
    [[-0.31, 0.14, 0.34, 0.065], [-0.27, 0.09, 0.40, 0.055], [-0.33, 0.06, 0.30, 0.05]].forEach(([sx, sy, sz, sr]) => {
      const lobe = new THREE.Mesh(new THREE.SphereGeometry(sr, 10, 10), sebMat);
      lobe.position.set(sx, sy, sz);
      dermGroup.add(lobe);
    });

    // Coiled Eccrine Sweat Gland + Ascending Duct
    const sweatPts = [];
    for (let a = 0; a <= 18; a++) {
      const ang = a * 1.1;
      sweatPts.push(new THREE.Vector3(0.55 + Math.cos(ang) * 0.08, -0.32 + (a / 18) * 0.16, -0.35 + Math.sin(ang) * 0.08));
    }
    sweatPts.push(new THREE.Vector3(0.55, 0.12, -0.35), new THREE.Vector3(0.57, 0.48, -0.33));
    const sweatMat = new THREE.MeshStandardMaterial({ color: 0xC49AB8, roughness: 0.4, transparent: true, opacity: 0.9 });
    dermExtras.push(sweatMat);
    dermGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(sweatPts), 36, 0.017, 7, false), sweatMat));

    // Woven Collagen Fiber Strands
    const collagenMat = new THREE.MeshStandardMaterial({ color: 0xF3DDD5, roughness: 0.42, transparent: true, opacity: 0.82 });
    dermExtras.push(collagenMat);
    for (let c = -2; c <= 2; c++) {
      const pts = [];
      for (let s = 0; s <= 12; s++) {
        pts.push(new THREE.Vector3(-0.98 + (s / 12) * 1.96, Math.sin(s * 0.85 + c) * 0.16, c * 0.38 + Math.cos(s * 0.75) * 0.12));
      }
      const fib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 22, 0.016, 6, false), collagenMat);
      fib.userData.layerKey = 'dermis';
      dermGroup.add(fib);
    }

    // Arterial (Crimson) & Venous (Deep Blue-Teal) Capillary Loops reaching Papillary Dermis
    const artMat = new THREE.MeshStandardMaterial({ color: 0xC62828, roughness: 0.35, transparent: true, opacity: 0.94 });
    const venMat = new THREE.MeshStandardMaterial({ color: 0x26547C, roughness: 0.35, transparent: true, opacity: 0.94 });
    dermExtras.push(artMat, venMat);
    [-0.58, 0.12, 0.65].forEach((zOff, idx) => {
      const mat = idx % 2 === 0 ? artMat : venMat;
      const vCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.02, -0.34, zOff),
        new THREE.Vector3(-0.42, 0.24, zOff + 0.08),
        new THREE.Vector3(0.05, 0.34, zOff - 0.04),
        new THREE.Vector3(0.52, 0.22, zOff + 0.06),
        new THREE.Vector3(1.02, -0.30, zOff)
      ]);
      const vMesh = new THREE.Mesh(new THREE.TubeGeometry(vCurve, 26, 0.021, 8, false), mat);
      vMesh.userData.layerKey = 'dermis';
      dermGroup.add(vMesh);
    });

    rootGroup.add(dermGroup);
    Skin3D.layers.dermis = dermGroup;
    Skin3D.layerMaterials.dermis = [dermMat, ...dermExtras];

    // -----------------------------------------------------------------------
    // 3. HYPODERMIS (Subcutaneous Fascia + Golden-Amber Adipose Lobules)
    // -----------------------------------------------------------------------
    const hypoGroup = new THREE.Group();
    hypoGroup.position.y = -0.82;
    const hypoGeo = createOrganicSlabGeometry(w, 0.62, d, 24, 24, 0.045, 0.03, 3.8);
    const hypoMat = new THREE.MeshPhysicalMaterial({
      color: 0xC98874,
      map: hypoTex,
      roughness: 0.56,
      metalness: 0.0,
      transparent: true,
      opacity: 0.72,
      emissive: new THREE.Color(0x5C3326),
      emissiveIntensity: 0.05
    });
    const hypoMesh = new THREE.Mesh(hypoGeo, hypoMat);
    hypoMesh.userData.layerKey = 'hypodermis';
    hypoGroup.add(hypoMesh);
    Skin3D.raycastMeshes.push(hypoMesh);

    // Rich Natural Golden-Yellow Adipocyte Fat Lobules
    const adipoMat = new THREE.MeshPhysicalMaterial({
      color: 0xEAB949,
      roughness: 0.32,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
      transparent: true,
      opacity: 0.94,
      emissive: new THREE.Color(0x704F10),
      emissiveIntensity: 0.06
    });
    for (let ax = -0.86; ax <= 0.86; ax += 0.33) {
      for (let az = -0.86; az <= 0.86; az += 0.33) {
        const r = 0.115 + ((Math.abs(ax * az) * 7) % 0.045);
        const sp = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), adipoMat);
        sp.scale.set(1.18, 0.85, 1.12);
        sp.position.set(
          ax + Math.sin(az * 5) * 0.045,
          Math.cos(ax * 4 + az * 3) * 0.09,
          az + Math.cos(ax * 5) * 0.045
        );
        sp.userData.layerKey = 'hypodermis';
        hypoGroup.add(sp);
        Skin3D.raycastMeshes.push(sp);
      }
    }

    // Deep Subcutaneous Vessels
    const deepArt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.05, -0.18, -0.2),
      new THREE.Vector3(0.0, -0.12, 0.15),
      new THREE.Vector3(1.05, -0.18, 0.25)
    ]), 18, 0.026, 8, false), artMat);
    hypoGroup.add(deepArt);

    rootGroup.add(hypoGroup);
    Skin3D.layers.hypodermis = hypoGroup;
    Skin3D.layerMaterials.hypodermis = [hypoMat, adipoMat];

    // -----------------------------------------------------------------------
    // 4. OPTICAL LASER DEPTH INDICATOR (Subtle Medical Teal Beam + Focal Ring)
    // -----------------------------------------------------------------------
    const beamGroup = new THREE.Group();
    const beamMat = new THREE.MeshBasicMaterial({ color: 0x72B5B0, transparent: true, opacity: 0.0 });
    const beamMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 2.2, 12), beamMat);
    beamMesh.position.set(0.32, 0.9, 0.25);
    beamGroup.add(beamMesh);

    const ringMat = new THREE.MeshBasicMaterial({ color: 0xFAF8F4, transparent: true, opacity: 0.0, side: THREE.DoubleSide });
    const ringMesh = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.19, 32), ringMat);
    ringMesh.rotation.x = Math.PI / 2;
    ringMesh.position.set(0.32, 0.0, 0.25);
    beamGroup.add(ringMesh);

    rootGroup.add(beamGroup);
    Skin3D.laserBeamGroup = beamGroup;
    Skin3D.laserBeamMesh = beamMesh;
    Skin3D.laserRingMesh = ringMesh;

    // 5. POINTER & RAYCAST CONTROLS
    const domElem = renderer.domElement;
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    function getClientXY(e) {
      if (e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      return { x: e.clientX, y: e.clientY };
    }

    function onPointerDown(e) {
      const pt = getClientXY(e);
      Skin3D.isDragging = true;
      Skin3D.pointerMoved = false;
      Skin3D.pointerDownPos = { x: pt.x, y: pt.y };
      Skin3D.previousMousePosition = { x: pt.x, y: pt.y };
    }

    function onPointerMove(e) {
      if (!Skin3D.isDragging) return;
      const pt = getClientXY(e);
      const dx = pt.x - Skin3D.previousMousePosition.x;
      const dy = pt.y - Skin3D.previousMousePosition.y;

      if (Math.hypot(pt.x - Skin3D.pointerDownPos.x, pt.y - Skin3D.pointerDownPos.y) > 5) {
        Skin3D.pointerMoved = true;
      }

      Skin3D.targetRotation.y += dx * 0.007;
      Skin3D.targetRotation.x = Math.max(-0.5, Math.min(0.68, Skin3D.targetRotation.x + dy * 0.005));
      Skin3D.previousMousePosition = { x: pt.x, y: pt.y };
    }

    function onPointerUp(e) {
      if (!Skin3D.isDragging) return;
      Skin3D.isDragging = false;

      if (!Skin3D.pointerMoved && e.type === 'mouseup') {
        const rect = domElem.getBoundingClientRect();
        pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(Skin3D.raycastMeshes, false);
        if (hits.length > 0 && hits[0].object.userData.layerKey) {
          window.select3DSkinLayer(hits[0].object.userData.layerKey);
        }
      }
    }

    function onWheel(e) {
      e.preventDefault();
      Skin3D.targetZoom = Math.max(3.8, Math.min(7.5, Skin3D.targetZoom + e.deltaY * 0.003));
    }

    domElem.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElem.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);
    domElem.addEventListener('wheel', onWheel, { passive: false });

    function onResize() {
      if (!Skin3D.container || !Skin3D.camera || !Skin3D.renderer) return;
      Skin3D.renderer.domElement.style.width = '100%';
      const nw = Skin3D.container.clientWidth || 320;
      const nh = Skin3D.container.clientHeight || 320;
      Skin3D.camera.aspect = nw / nh;
      Skin3D.camera.updateProjectionMatrix();
      Skin3D.renderer.setSize(nw, nh);
    }
    window.addEventListener('resize', onResize);

    Skin3D.cleanupFns.push(() => {
      domElem.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElem.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      domElem.removeEventListener('wheel', onWheel);
      window.removeEventListener('resize', onResize);
    });

    if ('IntersectionObserver' in window) {
      Skin3D.observer = new IntersectionObserver((entries) => {
        Skin3D.isVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      Skin3D.observer.observe(container);
    }

    function animate() {
      Skin3D.animFrameId = requestAnimationFrame(animate);
      if (!Skin3D.isVisible) return;

      if (!Skin3D.isDragging && !Skin3D.hasReducedMotion) {
        Skin3D.targetRotation.y += 0.0014;
      }

      Skin3D.currentRotation.x += (Skin3D.targetRotation.x - Skin3D.currentRotation.x) * 0.09;
      Skin3D.currentRotation.y += (Skin3D.targetRotation.y - Skin3D.currentRotation.y) * 0.09;
      rootGroup.rotation.set(Skin3D.currentRotation.x, Skin3D.currentRotation.y, 0);

      Skin3D.currentZoom += (Skin3D.targetZoom - Skin3D.currentZoom) * 0.08;
      Skin3D.currentLookY += (Skin3D.targetLookY - Skin3D.currentLookY) * 0.08;
      camera.position.set(0, 1.05 + Skin3D.currentLookY * 0.6, Skin3D.currentZoom);
      camera.lookAt(0, Skin3D.currentLookY, 0);

      updateLayerTransitions();
      renderer.render(scene, camera);
    }
    animate();

    window.select3DSkinLayer('all');
  };

  function updateLayerTransitions() {
    const active = Skin3D.activeLayer;
    const activeInfo = LAYER_DATA[active] || LAYER_DATA.all;

    const targets = {
      all:        { epi: 0.72, derm: 0.0,  hypo: -0.82 },
      epidermis:  { epi: 1.08, derm: -0.1, hypo: -1.04 },
      dermis:     { epi: 1.08, derm: 0.0,  hypo: -1.10 },
      hypodermis: { epi: 0.98, derm: 0.1,  hypo: -1.10 }
    }[active];

    if (Skin3D.layers.epidermis) {
      Skin3D.layers.epidermis.position.y += (targets.epi - Skin3D.layers.epidermis.position.y) * 0.1;
    }
    if (Skin3D.layers.dermis) {
      Skin3D.layers.dermis.position.y += (targets.derm - Skin3D.layers.dermis.position.y) * 0.1;
    }
    if (Skin3D.layers.hypodermis) {
      Skin3D.layers.hypodermis.position.y += (targets.hypo - Skin3D.layers.hypodermis.position.y) * 0.1;
    }

    if (Skin3D.laserBeamMesh && Skin3D.laserRingMesh) {
      const targetRingY = activeInfo.beamTargetY;
      Skin3D.laserRingMesh.position.y += (targetRingY - Skin3D.laserRingMesh.position.y) * 0.12;
      const topY = 1.65;
      const beamHeight = Math.max(0.25, topY - Skin3D.laserRingMesh.position.y);
      Skin3D.laserBeamMesh.scale.y = beamHeight / 2.2;
      Skin3D.laserBeamMesh.position.y = Skin3D.laserRingMesh.position.y + beamHeight / 2;

      const targetOp = activeInfo.beamOpacity;
      Skin3D.laserBeamMesh.material.opacity += (targetOp - Skin3D.laserBeamMesh.material.opacity) * 0.1;
      Skin3D.laserRingMesh.material.opacity += ((targetOp * 1.4) - Skin3D.laserRingMesh.material.opacity) * 0.1;
    }

    const baseOpacities = {
      epidermis: [0.98, 0.45, 0.92, 0.96],
      dermis: [0.78, 0.94, 0.92, 0.92, 0.9, 0.82, 0.94, 0.94],
      hypodermis: [0.72, 0.94]
    };

    ['epidermis', 'dermis', 'hypodermis'].forEach(key => {
      const mats = Skin3D.layerMaterials[key] || [];
      const isSelected = active === 'all' || active === key;
      mats.forEach((mat, idx) => {
        const fullOp = (baseOpacities[key] && baseOpacities[key][idx]) || 0.88;
        const targetOp = isSelected ? fullOp : fullOp * 0.24;
        mat.opacity += (targetOp - mat.opacity) * 0.12;
        if ('emissiveIntensity' in mat) {
          const targetEmissive = active === key ? 0.14 : 0.05;
          mat.emissiveIntensity += (targetEmissive - mat.emissiveIntensity) * 0.1;
        }
      });
    });
  }

  window.zoomSkin3D = function (delta) {
    Skin3D.targetZoom = Math.max(3.8, Math.min(7.5, Skin3D.targetZoom + delta));
  };

  window.resetSkin3DView = function () {
    Skin3D.targetRotation = { x: 0.26, y: 0.58 };
    window.select3DSkinLayer('all');
  };

  window.select3DSkinLayer = function (layerKey) {
    if (!LAYER_DATA[layerKey]) return;
    Skin3D.activeLayer = layerKey;
    const data = LAYER_DATA[layerKey];

    Skin3D.targetLookY = data.camLookY;
    Skin3D.targetZoom = data.camZoom;

    document.querySelectorAll('.skin-layer-btn').forEach(btn => {
      const match = btn.getAttribute('data-layer') === layerKey;
      btn.classList.toggle('active', match);
      btn.setAttribute('aria-pressed', match ? 'true' : 'false');
    });

    const infoContainer = document.getElementById('skin-3d-info-card');
    if (infoContainer) {
      infoContainer.innerHTML = `
        <div style="animation: fadeIn 0.28s ease;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; gap: 8px; flex-wrap: wrap;">
            <span class="badge badge-teal" style="background:rgba(114,181,176,0.14); color:#72B5B0; border-color:rgba(114,181,176,0.32);">${data.badge}</span>
            <span style="font-family:var(--font-mono); font-size:0.76rem; color:#A9B1BC;">Depth: ${data.depth}</span>
          </div>
          <h3 style="color: #FAF8F4; font-size: 1.7rem; margin-bottom: 14px;">${data.name}</h3>

          <div style="margin-bottom: 14px;">
            <span style="font-family:var(--font-mono); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:#72B5B0; display:block; margin-bottom:4px;">Cellular Architecture</span>
            <p style="color:#D2D7DF; font-size:0.88rem; line-height:1.6;">${data.cellularProfile}</p>
          </div>

          <div style="margin-bottom: 14px;">
            <span style="font-family:var(--font-mono); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:#A9B1BC; display:block; margin-bottom:4px;">Clinical Relevance</span>
            <p style="color:#D2D7DF; font-size:0.88rem; line-height:1.6;">${data.clinicalRole}</p>
          </div>

          <div style="margin-bottom: 18px; padding: 10px 12px; border: 1px solid rgba(250,248,244,0.14); border-radius: 4px; background: rgba(255,255,255,0.03);">
            <span style="font-family:var(--font-mono); font-size:0.68rem; text-transform:uppercase; letter-spacing:0.08em; color:#A9B1BC; display:block; margin-bottom:3px;">Calibrated Clinical Modalities</span>
            <span style="font-size:0.82rem; color:#FAF8F4;">${data.laserTarget}</span>
          </div>

          <div style="border-top: 1px solid rgba(250,248,244,0.12); padding-top: 16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-family:var(--font-mono); font-size:0.7rem; text-transform:uppercase; letter-spacing:0.08em; color:#A9B1BC;">Matched Clinic Protocols</span>
              ${layerKey !== 'all' ? `<button type="button" onclick="window.select3DSkinLayer('all')" style="background:none; border:none; color:#72B5B0; font-size:0.78rem; cursor:pointer;">Reset Layers &crarr;</button>` : ''}
            </div>
            <div style="display:flex; flex-direction:column; gap:8px;">
              ${data.treatments.map(t => `
                <a href="${t.link}" class="btn btn-sm btn-outline-light" style="justify-content:space-between; font-size:0.83rem;">
                  <span>${t.name}</span>
                  <span style="color:#72B5B0;">&rarr;</span>
                </a>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }
  };
})();
