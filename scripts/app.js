/**
 * ADVANCE DERMATOLOGY & LASER MEDICAL CENTER, INC.
 * MASTER EDITORIAL SPA ROUTER & INTERACTIVE EXPERIENCE ENGINE
 * Dr. Nita Patel, MD — Marina Del Rey, California
 */

(function () {
  'use strict';

  const AppState = {
    currentPage: 'home',
    currentParam: null,
    mobileMenuOpen: false,
    selectedServiceFilter: 'all',
    faqQuery: '',
    faqCategory: 'all'
  };

  const DOM = {
    mainContent: document.getElementById('app-main'),
    mobileDrawer: document.getElementById('mobile-drawer'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    closeMobileBtn: document.getElementById('close-mobile-btn'),
    modalRoot: document.getElementById('treatment-modal-root')
  };

  /* --------------------------------------------------------------------------
     TOAST NOTIFICATIONS
     -------------------------------------------------------------------------- */
  window.showToast = function (message, type = 'info') {
    let tc = document.getElementById('toast-container');
    if (!tc) {
      tc = document.createElement('div');
      tc.id = 'toast-container';
      tc.setAttribute('aria-live', 'polite');
      tc.style.cssText = 'position:fixed;top:24px;right:24px;z-index:10080;display:flex;flex-direction:column;gap:8px;pointer-events:none;';
      document.body.appendChild(tc);
    }

    const toast = document.createElement('div');
    toast.style.cssText = `
      background: ${type === 'success' ? '#1B5E5A' : type === 'warning' ? '#854D0E' : '#121417'};
      color: #FAF8F4;
      padding: 12px 18px;
      border-radius: 4px;
      font-size: 0.85rem;
      font-weight: 500;
      box-shadow: 0 12px 28px rgba(18,20,23,0.22);
      pointer-events: auto;
      opacity: 0;
      transform: translateY(-6px);
      transition: opacity 0.25s ease, transform 0.25s ease;
    `;
    toast.textContent = message;
    tc.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 250);
    }, 4200);
  };

  /* --------------------------------------------------------------------------
     DYNAMIC SEO TITLE & META UPDATER
     -------------------------------------------------------------------------- */
  const PAGE_TITLES = {
    'home': 'Dr. Nita Patel, MD — Advance Dermatology & Laser Medical Center | Marina del Rey, CA',
    'about-doctor': 'Dr. Nita Patel, MD — Biography & Board Certifications | Advance Dermatology',
    'about-clinic': 'Clinic & Care Team — Advance Dermatology & Laser Medical Center',
    'services': 'Verified Dermatology Services — Advance Dermatology | Marina del Rey',
    'medical-dermatology': 'Medical Dermatology & Skin Cancer Care — Dr. Nita Patel, MD',
    'cosmetic-dermatology': 'Cosmetic Dermatology — BOTOX®, JUVÉDERM® XC, Kybella® | Dr. Nita Patel, MD',
    'laser-treatments': 'Laser Dermatology — PicoSure®, REGENLITE®, Aurora KTP, SculpSure®',
    'skin-health': 'Skin Health & Patient Preparation — Advance Dermatology',
    'technology': 'Laser Technology & 3D Cutaneous Anatomy — Advance Dermatology',
    'gallery': 'Clinical Gallery & Visual Comparisons — Advance Dermatology',
    'faq': 'Frequently Asked Questions — Advance Dermatology & Laser Medical Center',
    'patient-portal': 'Patient Portal Concept — Advance Dermatology',
    'admin': 'Operations Command Center Concept — Advance Dermatology',
    'booking': 'Request Consultation — Advance Dermatology | (310) 577-7544',
    'contact': 'Contact Clinic — 4560 Admiralty Way, Suite 101 | Marina del Rey, CA',
    'location': 'Location & Office Hours — Marina Del Rey, CA 90292',
    'privacy': 'Privacy & HIPAA Notice — Advance Dermatology',
    'terms': 'Terms of Use — Advance Dermatology',
    'accessibility': 'Accessibility Statement (WCAG 2.2 AA) — Advance Dermatology'
  };

  function updateDocumentSeo(page) {
    document.title = PAGE_TITLES[page] || PAGE_TITLES.home;
  }

  /* --------------------------------------------------------------------------
     CLIENT HASH ROUTER
     -------------------------------------------------------------------------- */
  function handleRoute() {
    const hash = window.location.hash.replace('#', '') || 'home';
    const parts = hash.split('/');
    const page = parts[0];
    const param = parts[1] || null;

    AppState.currentPage = page;
    AppState.currentParam = param;

    document.querySelectorAll('.nav-link').forEach(link => {
      const target = link.getAttribute('data-route');
      const isServiceRoute = ['medical-dermatology', 'cosmetic-dermatology', 'laser-treatments', 'skin-health', 'treatment'].includes(page);
      const isPracticeRoute = ['about-doctor', 'about-clinic', 'location'].includes(page);
      const isPortalRoute = ['patient-portal', 'faq', 'gallery'].includes(page);
      const active = target === page
        || (target === 'services' && isServiceRoute)
        || (target === 'about-doctor' && isPracticeRoute)
        || (target === 'patient-portal' && isPortalRoute);
      link.classList.toggle('active', !!active);
    });

    closeMobileDrawer();
    window.closeTreatmentModal();
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateDocumentSeo(page);
    renderPage(page, param);
  }

  function renderPage(page, param) {
    if (!DOM.mainContent) return;
    if (window.disposeSignature3D) window.disposeSignature3D();
    if (window.disposeSkin3DExperience) window.disposeSkin3DExperience();
    if (window.disposeVisualUpgrades) window.disposeVisualUpgrades();

    switch (page) {
      case 'home':
        renderHome();
        break;
      case 'about-doctor':
        renderAboutDoctor();
        break;
      case 'about-clinic':
        renderAboutClinic();
        break;
      case 'services':
        renderServicesHub();
        break;
      case 'medical-dermatology':
        renderDepartmentPage('medical');
        break;
      case 'cosmetic-dermatology':
        renderDepartmentPage('cosmetic');
        break;
      case 'laser-treatments':
        renderDepartmentPage('lasers');
        break;
      case 'skin-health':
      case 'skin-rejuvenation':
      case 'patient-resources':
      case 'new-patients':
        renderDepartmentPage('skin-health');
        break;
      case 'treatment':
        renderTreatmentDetail(param);
        break;
      case 'technology':
        renderTechnologyPage();
        break;
      case 'gallery':
        renderGalleryPage();
        break;
      case 'faq':
        renderFaqPage();
        break;
      case 'patient-portal':
        if (window.renderPatientPortalConcept) window.renderPatientPortalConcept(DOM.mainContent);
        break;
      case 'admin':
        if (window.renderAdminDashboard) window.renderAdminDashboard(DOM.mainContent);
        break;
      case 'booking':
        if (window.renderBookingWizard) window.renderBookingWizard(DOM.mainContent, param);
        break;
      case 'contact':
        renderContactPage();
        break;
      case 'location':
        renderLocationPage();
        break;
      case 'privacy':
        renderPrivacyPage();
        break;
      case 'terms':
        renderTermsPage();
        break;
      case 'accessibility':
        renderAccessibilityPage();
        break;
      default:
        renderHome();
        break;
    }

    if (window.applyVisualUpgrades) {
      setTimeout(() => window.applyVisualUpgrades(), 60);
    }
  }

  function subpageHero(eyebrow, title, subtitle) {
    return `
      <section class="subpage-hero">
        <div class="container">
          <span class="eyebrow">${eyebrow}</span>
          <h1>${title}</h1>
          <p>${subtitle}</p>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     1. ULTRA-LUXURY MINIMALIST HOMEPAGE (8 RESTRAINED SECTIONS)
     -------------------------------------------------------------------------- */
  function renderHome() {
    const data = window.CLINIC_DATA;
    const doc = data.doctorProfile;
    const brand = data.brand;

    DOM.mainContent.innerHTML = `
      <!-- 1. HERO: Authentic Portrait + Restrained Editorial Typography -->
      <section class="editorial-hero">
        <div class="container">
          <div class="hero-layout">
            <div class="hero-animate-left">
              <span class="eyebrow">Marina Del Rey, California &middot; Board-Certified Dermatology</span>
              <h1 class="hero-headline">
                Medical rigor.<br />
                <em>Quietly restorative</em> dermatology.
              </h1>
              <p class="hero-lead">
                Advance Dermatology &amp; Laser Medical Center, Inc. unites board-certified medical diagnosis, skin cancer vigilance, and physician-led laser and aesthetic care under Dr. Nita Patel, MD.
              </p>
              <div class="hero-cta-group">
                <a href="#booking" class="btn btn-primary btn-lg">Request Consultation</a>
                <a href="#contact" class="btn btn-outline btn-lg">Contact Clinic</a>
              </div>
              <div class="hero-credential-strip">
                <div>
                  <span class="credential-stat-label">Medical Education</span>
                  <span class="credential-stat-value">David Geffen School of Medicine at UCLA</span>
                </div>
                <div>
                  <span class="credential-stat-label">Board Certification</span>
                  <span class="credential-stat-value">American Board of Dermatology</span>
                </div>
                <div>
                  <span class="credential-stat-label">Marina Del Rey Clinic</span>
                  <span class="credential-stat-value">4560 Admiralty Way, Suite 101</span>
                </div>
              </div>
            </div>

            <div class="hero-animate-right">
              <div class="hero-portrait-frame">
                <div class="hero-portrait-media">
                  <img src="${doc.portrait}" alt="${doc.portraitAlt}" fetchpriority="high" decoding="async" />
                </div>
                <div class="hero-portrait-caption">
                  <strong>Dr. Nita Patel, MD</strong>
                  <span>Founder &amp; Dermatologist</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. DOCTOR INTRODUCTION -->
      <section class="section section-porcelain hairline-bottom reveal-section">
        <div class="container">
          <div class="split-editorial">
            <div class="editorial-image-frame parallax-frame">
              <img src="assets/authentic/clinic-medical-care.jpg" alt="Dr. Nita Patel performing a dermatological procedure in her Marina Del Rey office" style="height:390px; object-fit:cover;" loading="lazy" decoding="async" />
              <div class="editorial-image-caption">
                <span>Advance Dermatology &amp; Laser Medical Center</span>
                <span>Marina Del Rey, CA</span>
              </div>
            </div>
            <div>
              <span class="eyebrow">Physician Leadership</span>
              <h2 style="font-size:clamp(2rem,3.2vw,2.75rem); margin-bottom:20px;">
                Board-certified expertise grounded in UCLA clinical training.
              </h2>
              <p style="font-size:0.98rem; color:var(--ink-graphite); margin-bottom:16px; line-height:1.72;">
                After graduating <em>Magna Cum Laude</em> from UC Irvine in 1987, Dr. Nita Patel earned her medical degree from the David Geffen School of Medicine at UCLA (1991) and completed her dermatology residency at UCLA and VA West Los Angeles Medical Centers (1995).
              </p>
              <p style="font-size:0.95rem; color:var(--ink-muted); margin-bottom:26px; line-height:1.72;">
                As a Diplomate of the American Board of Dermatology, Fellow of the AAD and ASDS, and holder of a Board Certificate in Laser Surgery and Medicine, Dr. Patel approaches medical dermatology, skin cancer surgery, cosmetic injectables, and laser procedures with measured clinical care.
              </p>
              <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
                <a href="#about-doctor" class="btn-link">Read Full Biography &amp; Credentials &rarr;</a>
                <a href="#about-clinic" class="btn-link">Meet Care Team (Sarah Storniolo, NP)</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. MEDICAL EXPERTISE (4 VERIFIED PILLARS) -->
      <section class="section section-ivory hairline-bottom reveal-section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Clinical Disciplines</span>
              <h2 class="section-head-title">Comprehensive care across four medical pillars.</h2>
            </div>
            <p class="section-head-desc">
              Every service listed reflects verified clinical care offered at Advance Dermatology &amp; Laser Medical Center, Inc.
            </p>
          </div>

          <div class="discipline-grid">
            ${data.departments.map(dept => `
              <article class="discipline-cell">
                <div>
                  <span class="discipline-num">${dept.num} &middot; ${dept.badge}</span>
                  <h3>${dept.name}</h3>
                  <p>${dept.desc}</p>
                </div>
                <div>
                  <ul class="discipline-list">
                    ${dept.highlights.map(h => `<li>&bull; ${h}</li>`).join('')}
                  </ul>
                  <div style="margin-top:16px;">
                    <a href="#${dept.route}" class="btn-link">Explore Department &rarr;</a>
                  </div>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 4. SELECTED TREATMENTS (INTERACTIVE EXPLORER + AUTHENTIC COMPARISON) -->
      <section class="section section-porcelain hairline-bottom reveal-section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Treatment Discovery</span>
              <h2 class="section-head-title">Interactive protocol explorer.</h2>
            </div>
            <p class="section-head-desc">
              Filter verified treatments by discipline and inspect clinical indications, preparation, and expected recovery in place.
            </p>
          </div>

          <div class="explorer-container" style="margin-bottom:56px;">
            <div class="explorer-nav" role="tablist" aria-label="Dermatology Categories">
              ${data.departments.map((dept, idx) => `
                <button type="button" role="tab" aria-selected="${idx === 0 ? 'true' : 'false'}"
                        class="explorer-tab ${idx === 0 ? 'active' : ''}" data-dept="${dept.id}"
                        onclick="window.selectExplorerCategory('${dept.id}')">
                  <span class="explorer-tab-meta">${dept.num} &middot; ${dept.badge}</span>
                  <span class="explorer-tab-title">${dept.name}</span>
                  <span class="explorer-tab-desc">${dept.desc}</span>
                </button>
              `).join('')}
            </div>
            <div class="explorer-panel" id="home-explorer-stage" role="tabpanel">
              <!-- Populated by selectExplorerCategory -->
            </div>
          </div>

          <!-- Authentic BOTOX Cosmetic Gallery Comparison -->
          <div class="split-editorial" style="padding-top:24px; border-top:1px solid var(--hairline);">
            <div>
              <span class="eyebrow">Clinical Gallery</span>
              <h3 style="font-size:2rem; margin-bottom:14px;">Natural expression preservation.</h3>
              <p style="font-size:0.95rem; color:var(--ink-muted); line-height:1.7; margin-bottom:16px;">
                Drag or use arrow keys on the comparison slider to review an authentic BOTOX® Cosmetic frown-line case from Dr. Nita Patel's clinical gallery.
              </p>
              <p style="font-size:0.8rem; color:var(--ink-subtle); font-style:italic; margin-bottom:22px;">
                Clinical Disclosure: Authentic practice gallery photography courtesy of Advance Dermatology &amp; Laser Medical Center. Individual patient results vary and depend on in-person medical evaluation.
              </p>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#treatment/botox-cosmetic" class="btn btn-outline btn-sm">BOTOX® Protocol</a>
                <a href="#gallery" class="btn-link">View Full Gallery &rarr;</a>
              </div>
            </div>
            <div class="ba-frame">
              <div class="ba-container" id="ba-home-slider">
                <img src="assets/authentic/botox-ba-1-before.jpg" class="ba-image" alt="Authentic clinic before BOTOX Cosmetic glabella photo" />
                <div class="ba-after-wrapper" id="ba-home-after">
                  <img src="assets/authentic/botox-ba-1-after.jpg" class="ba-image" alt="Authentic clinic after BOTOX Cosmetic glabella photo" />
                </div>
                <button type="button" class="ba-fullscreen-btn" onclick="window.openBAFullscreen('assets/authentic/botox-ba-1-before.jpg', 'assets/authentic/botox-ba-1-after.jpg', 'BOTOX® Cosmetic Clinical Gallery')" aria-label="Open fullscreen comparison">
                  Fullscreen
                </button>
                <div class="ba-handle" id="ba-home-handle" tabindex="0" role="slider" aria-label="Before and after comparison slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
                  <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. LASER TECHNOLOGY & INTERACTIVE 3D CUTANEOUS ANATOMY -->
      <section class="section section-obsidian" id="skin-3d-section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Three.js Cutaneous Visualization</span>
              <h2 class="section-head-title">Laser precision by anatomical depth.</h2>
            </div>
            <p class="section-head-desc">
              Rotate, zoom, or select any cutaneous layer to see how PicoSure®, REGENLITE®, Aurora KTP, and SculpSure® operate at calibrated tissue depths.
            </p>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:22px;">
            <div class="skin-layer-pills" role="group" aria-label="Cutaneous Layer Controls">
              <button type="button" class="skin-layer-btn active" data-layer="all" onclick="window.select3DSkinLayer('all')">Complete Model</button>
              <button type="button" class="skin-layer-btn" data-layer="epidermis" onclick="window.select3DSkinLayer('epidermis')">01. Epidermis</button>
              <button type="button" class="skin-layer-btn" data-layer="dermis" onclick="window.select3DSkinLayer('dermis')">02. Dermis</button>
              <button type="button" class="skin-layer-btn" data-layer="hypodermis" onclick="window.select3DSkinLayer('hypodermis')">03. Hypodermis</button>
            </div>
            <a href="#technology" class="btn btn-sm btn-outline-light">Laser Platform Specifications &rarr;</a>
          </div>

          <div class="skin-lab-grid">
            <div class="skin-3d-stage">
              <div class="skin-3d-toolbar">
                <span style="font-family:var(--font-mono); font-size:0.7rem; color:#A9B1BC;">Drag to orbit &middot; Click layer to inspect &middot; Scroll to zoom</span>
                <span class="badge badge-demo">Educational 3D Anatomy</span>
              </div>
              <div class="skin-3d-canvas-wrap">
                <div class="skin-3d-controls-bar">
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.zoomSkin3D(-0.5)" aria-label="Zoom in">+ Zoom</button>
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.zoomSkin3D(0.5)" aria-label="Zoom out">&minus;</button>
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.resetSkin3DView()" aria-label="Reset view">Reset</button>
                </div>
                <div id="skin-3d-canvas-container" style="width:100%; height:100%;"></div>
              </div>
            </div>

            <div class="skin-info-panel" id="skin-3d-info-card">
              <!-- Synced by scripts/skin-3d.js -->
            </div>
          </div>

          <p style="font-size:0.78rem; color:#A9B1BC; margin-top:20px; text-align:center;">
            Educational Visualization: Demonstrates cutaneous tissue architecture and general laser target depths. Non-diagnostic; treatment selection occurs during physician examination.
          </p>
        </div>
      </section>

      <!-- 6. CLINICAL APPROACH & SKIN CANCER CARE -->
      <section class="section section-porcelain hairline-bottom reveal-section">
        <div class="container">
          <div class="split-editorial">
            <div>
              <span class="eyebrow">Clinical Approach</span>
              <h2 style="font-size:clamp(2rem,3.2vw,2.75rem); margin-bottom:18px;">
                Prevention-first diagnosis and non-surgical precision.
              </h2>
              <p style="font-size:0.96rem; color:var(--ink-graphite); line-height:1.72; margin-bottom:16px;">
                Every dermatological plan begins with careful medical evaluation. From annual skin cancer checks and non-invasive DermTech genomic testing to Image-Guided Superficial Radiotherapy (SRT) for appropriate basal and squamous cell skin cancers, treatment decisions prioritize safety and clarity.
              </p>
              <div style="border-top:1px solid var(--hairline); padding-top:18px; margin-top:20px; display:flex; flex-direction:column; gap:10px; font-size:0.9rem;">
                <div><strong>&bull; Direct Clinician Care:</strong> Consultations with Dr. Nita Patel, MD and Sarah Storniolo, NP.</div>
                <div><strong>&bull; Image-Guided SRT:</strong> Non-surgical ultrasound-guided radiotherapy for select skin cancers.</div>
                <div><strong>&bull; Transparent Expectations:</strong> Clear pre-care checklists and medical vs. cosmetic clarity.</div>
              </div>
              <div style="margin-top:26px; display:flex; gap:14px; flex-wrap:wrap;">
                <a href="#skin-health" class="btn btn-outline">Skin Health &amp; ABCDE Guide</a>
                <a href="#treatment/superficial-radiation-therapy" class="btn-link">About Image-Guided SRT &rarr;</a>
              </div>
            </div>

            <div class="editorial-image-frame parallax-frame">
              <img src="assets/authentic/clinic-picosure.jpg" alt="Dr. Nita Patel operating the PicoSure laser in a Marina Del Rey treatment room" style="height:360px; object-fit:cover;" loading="lazy" decoding="async" />
              <div class="editorial-image-caption">
                <span>Cynosure PicoSure® Laser Suite</span>
                <span>Marina Del Rey Office</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 7. PATIENT EXPERIENCE (CONCERN EXPLORER + PORTAL CONCEPT + NITA AI) -->
      <section class="section section-ice hairline-bottom reveal-section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Digital Patient Hospitality</span>
              <h2 class="section-head-title">Prepared before you arrive.</h2>
            </div>
            <p class="section-head-desc">
              Explore relevant clinical pathways, preview our Patient Portal concept, or consult NITA AI for clinic hours and visit preparation.
            </p>
          </div>

          <div style="background:var(--bg-porcelain); border:1px solid var(--hairline); border-radius:8px; padding:clamp(22px,3.5vw,38px); margin-bottom:28px; box-shadow:var(--shadow-subtle);">
            <div id="home-skin-navigator-container"></div>
          </div>

          <div class="cards-grid-2">
            <div class="editorial-card">
              <div>
                <span class="badge badge-demo" style="margin-bottom:10px;">Frontend Concept UI</span>
                <h3>Patient Portal Experience</h3>
                <p style="font-size:0.9rem; color:var(--ink-muted);">
                  Preview appointment request tracking, preparation checklists for skin exams and lasers, and clinic contact details in a calm patient interface.
                </p>
              </div>
              <div class="editorial-card-meta">
                <a href="#patient-portal" class="btn btn-outline btn-sm">Open Patient Portal Concept &rarr;</a>
              </div>
            </div>

            <div class="editorial-card">
              <div>
                <span class="badge badge-teal" style="margin-bottom:10px;">Informational Assistant</span>
                <h3>NITA AI Clinic Concierge</h3>
                <p style="font-size:0.9rem; color:var(--ink-muted);">
                  Ask general questions about verified medical, cosmetic, and laser services, office logistics, or preparation steps anytime.
                </p>
              </div>
              <div class="editorial-card-meta">
                <button type="button" onclick="window.launchNitaAssistant()" class="btn btn-teal btn-sm">Launch NITA AI &rarr;</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. CLINIC LOCATION & APPOINTMENT CTA -->
      <section class="section section-porcelain reveal-section">
        <div class="container">
          <div class="split-editorial">
            <div>
              <span class="eyebrow">Visit Our Practice</span>
              <h2 style="font-size:clamp(2rem,3.2vw,2.75rem); margin-bottom:18px;">
                Marina Del Rey, California.
              </h2>
              <p style="font-size:1.05rem; font-weight:600; color:var(--ink-obsidian); margin-bottom:6px;">
                ${brand.name}
              </p>
              <p style="font-size:0.96rem; color:var(--ink-muted); margin-bottom:20px;">
                ${brand.addressLine1}<br />
                ${brand.addressLine2}<br />
                Telephone: <a href="${brand.phoneHref}" style="color:var(--teal); font-weight:600;">${brand.phone}</a> &middot; Email: <a href="mailto:${brand.email}" style="color:var(--teal);">${brand.email}</a>
              </p>

              <div style="border-top:1px solid var(--hairline); padding-top:16px; margin-bottom:26px; max-width:380px;">
                ${brand.hoursDetailed.map(h => `
                  <div style="display:flex; justify-content:space-between; font-size:0.88rem; padding:7px 0; border-bottom:1px solid var(--hairline);">
                    <span style="color:var(--ink-muted);">${h.day}</span>
                    <strong style="color:var(--ink-obsidian);">${h.time}</strong>
                  </div>
                `).join('')}
              </div>

              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#booking" class="btn btn-primary btn-lg">Request Consultation</a>
                <a href="${brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-lg">Directions (Google Maps)</a>
              </div>
            </div>

            <div class="editorial-image-frame">
              <img src="assets/authentic/marina-harbor.webp" alt="Aerial view of Marina Del Rey Harbor near 4560 Admiralty Way" style="height:340px; object-fit:cover;" loading="lazy" decoding="async" />
              <div class="editorial-image-caption">
                <span>4560 Admiralty Way, Suite 101</span>
                <span>Marina Del Rey, CA 90292</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    initBeforeAfterSlider('ba-home-slider', 'ba-home-after', 'ba-home-handle');
    if (window.selectExplorerCategory) window.selectExplorerCategory('medical');
    if (window.renderSkinConcernNavigator) window.renderSkinConcernNavigator(document.getElementById('home-skin-navigator-container'));
    if (window.initSkin3DExperience) setTimeout(() => window.initSkin3DExperience('skin-3d-canvas-container'), 80);
    if (window.initSignature3D) setTimeout(() => window.initSignature3D(), 40);
  }

  /* --------------------------------------------------------------------------
     2. ABOUT DR. NITA PATEL, MD
     -------------------------------------------------------------------------- */
  function renderAboutDoctor() {
    const doc = window.CLINIC_DATA.doctorProfile;
    DOM.mainContent.innerHTML = `
      ${subpageHero('Physician Profile', 'Dr. Nita Patel, MD', 'Board-Certified Dermatologist & Founder · Advance Dermatology & Laser Medical Center, Inc.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-asym" style="margin-bottom:56px;">
            <div>
              <span class="eyebrow">Verified Biography</span>
              <h2 style="font-size:2.2rem; margin-bottom:20px;">Education, training, and clinical stewardship.</h2>
              ${doc.biography.map(p => `<p style="font-size:0.98rem; color:var(--ink-graphite); line-height:1.75; margin-bottom:18px;">${p}</p>`).join('')}

              <h3 style="font-size:1.45rem; margin:32px 0 16px;">Academic &amp; Residency Training</h3>
              <div style="border-top:1px solid var(--hairline);">
                ${doc.education.map(ed => `
                  <div style="display:grid; grid-template-columns:80px 1fr; gap:16px; padding:16px 0; border-bottom:1px solid var(--hairline);">
                    <span style="font-family:var(--font-mono); font-size:0.82rem; color:var(--teal);">${ed.period}</span>
                    <div>
                      <strong style="display:block; color:var(--ink-obsidian);">${ed.title}</strong>
                      <span style="font-size:0.9rem; color:var(--ink-muted);">${ed.detail}</span>
                    </div>
                  </div>
                `).join('')}
              </div>

              <h3 style="font-size:1.45rem; margin:32px 0 16px;">Board Certifications &amp; Societies</h3>
              <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; margin-bottom:32px;">
                ${doc.certifications.map(c => `<li style="font-size:0.95rem; color:var(--ink-graphite);">&bull; ${c}</li>`).join('')}
              </ul>

              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="#booking" class="btn btn-primary">Request Consultation</a>
                <a href="#about-clinic" class="btn btn-outline">Clinic &amp; Sarah Storniolo, NP</a>
              </div>
            </div>

            <div>
              <div class="hero-portrait-frame" style="margin-bottom:24px;">
                <div class="hero-portrait-media">
                  <img src="${doc.portrait}" alt="${doc.portraitAlt}" />
                </div>
                <div class="hero-portrait-caption">
                  <strong>Nita Patel, MD</strong>
                  <span>Diplomate, ABD</span>
                </div>
              </div>
              <div class="editorial-card">
                <span class="credential-stat-label">Core Practice Areas</span>
                <ul style="list-style:none; display:flex; flex-direction:column; gap:8px; margin-top:8px; font-size:0.9rem;">
                  ${doc.practiceAreas.map(area => `<li>&#10003; ${area}</li>`).join('')}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     3. ABOUT CLINIC & CARE TEAM (SARAH STORNIOLO, NP)
     -------------------------------------------------------------------------- */
  function renderAboutClinic() {
    const doc = window.CLINIC_DATA.doctorProfile;
    const np = doc.associateProvider;
    const brand = window.CLINIC_DATA.brand;

    DOM.mainContent.innerHTML = `
      ${subpageHero('The Practice', 'Advance Dermatology & Laser Medical Center', 'A calm Marina Del Rey clinical environment built around unhurried, evidence-based skin care.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-editorial" style="margin-bottom:64px;">
            <div>
              <span class="eyebrow">Marina Del Rey Practice</span>
              <h2 style="font-size:2.15rem; margin-bottom:18px;">Medical integrity and modern laser suites.</h2>
              <p style="color:var(--ink-graphite); line-height:1.75; margin-bottom:16px;">
                Located at ${brand.location}, Advance Dermatology &amp; Laser Medical Center, Inc. serves patients across Marina Del Rey and West Los Angeles with medical dermatology, skin cancer screening and surgical care, cosmetic injectables, and targeted laser platforms.
              </p>
              <p style="color:var(--ink-muted); line-height:1.75; margin-bottom:24px;">
                Need an appointment sooner or prefer phone scheduling? Call our front desk directly at <a href="${brand.phoneHref}" style="color:var(--teal); font-weight:600;">${brand.phone}</a>.
              </p>
              <a href="#location" class="btn btn-outline">View Location &amp; Office Hours</a>
            </div>
            <div class="editorial-image-frame">
              <img src="assets/authentic/clinic-laser-room.jpg" alt="Dr. Nita Patel beside a laser platform inside the Marina Del Rey treatment room" style="height:360px; object-fit:cover;" />
            </div>
          </div>

          <div class="split-editorial" style="padding-top:48px; border-top:1px solid var(--hairline);">
            <div class="hero-portrait-frame" style="max-width:420px;">
              <div class="hero-portrait-media">
                <img src="${np.portrait}" alt="${np.portraitAlt}" />
              </div>
              <div class="hero-portrait-caption">
                <strong>${np.name}</strong>
                <span>Nurse Practitioner</span>
              </div>
            </div>
            <div>
              <span class="eyebrow">Care Team</span>
              <h2 style="font-size:2.1rem; margin-bottom:12px;">${np.name}</h2>
              <p style="font-family:var(--font-mono); font-size:0.78rem; color:var(--teal); text-transform:uppercase; margin-bottom:16px;">${np.role}</p>
              <p style="color:var(--ink-graphite); line-height:1.75; margin-bottom:18px;">${np.bio}</p>
              <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:24px;">${np.schedulingNote}</p>
              <a href="${brand.phoneHref}" class="btn btn-primary">Call ${brand.phone} to Schedule</a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     4. VERIFIED SERVICES HUB + DEPARTMENT PAGES + TREATMENT DETAIL MODAL/PAGE
     -------------------------------------------------------------------------- */
  function renderServicesHub() {
    const data = window.CLINIC_DATA;
    DOM.mainContent.innerHTML = `
      ${subpageHero('Verified Services Directory', 'Medical, Cosmetic, Laser & Skin Health', 'Explore treatments confirmed at Advance Dermatology & Laser Medical Center, Inc.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="filter-bar" role="group" aria-label="Filter treatments by category">
            <button type="button" class="filter-pill ${AppState.selectedServiceFilter === 'all' ? 'active' : ''}" onclick="window.filterAllServices('all')">All Services</button>
            ${data.departments.map(d => `
              <button type="button" class="filter-pill ${AppState.selectedServiceFilter === d.id ? 'active' : ''}" onclick="window.filterAllServices('${d.id}')">${d.name}</button>
            `).join('')}
          </div>

          <div class="cards-grid-3" id="services-hub-grid">
            ${renderTreatmentCards(AppState.selectedServiceFilter)}
          </div>
        </div>
      </section>
    `;
  }

  function renderTreatmentCards(category) {
    const list = category === 'all'
      ? window.CLINIC_DATA.treatments
      : window.CLINIC_DATA.treatments.filter(t => t.dept === category);

    return list.map(t => `
      <article class="editorial-card">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
            <span class="badge badge-teal">${t.dept.replace('-', ' ')}</span>
            <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--ink-muted);">${t.duration}</span>
          </div>
          <h3>${t.title}</h3>
          <p style="font-size:0.89rem; color:var(--ink-muted); line-height:1.6;">${t.desc}</p>
        </div>
        <div class="editorial-card-meta">
          <button type="button" class="btn-link" onclick="window.openTreatmentModal('${t.id}')">Quick Inspect</button>
          <div style="display:flex; gap:8px;">
            <a href="#treatment/${t.id}" class="btn btn-sm btn-outline">Full Page</a>
            <a href="#booking/${t.id}" class="btn btn-sm btn-primary">Request</a>
          </div>
        </div>
      </article>
    `).join('');
  }

  window.filterAllServices = function (cat) {
    AppState.selectedServiceFilter = cat;
    const grid = document.getElementById('services-hub-grid');
    if (grid) {
      grid.innerHTML = renderTreatmentCards(cat);
      document.querySelectorAll('.filter-pill').forEach(pill => {
        const text = pill.textContent.toLowerCase();
        const match = (cat === 'all' && text.includes('all'))
          || (cat === 'medical' && text.includes('medical'))
          || (cat === 'cosmetic' && text.includes('cosmetic'))
          || (cat === 'lasers' && text.includes('laser'))
          || (cat === 'skin-health' && text.includes('skin health'));
        pill.classList.toggle('active', match);
      });
    } else {
      renderServicesHub();
    }
  };

  function renderDepartmentPage(deptId) {
    const dept = window.CLINIC_DATA.departments.find(d => d.id === deptId) || window.CLINIC_DATA.departments[0];
    const items = window.CLINIC_DATA.treatments.filter(t => t.dept === dept.id);

    DOM.mainContent.innerHTML = `
      ${subpageHero(`${dept.num} · ${dept.badge}`, dept.name, dept.desc)}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-editorial" style="margin-bottom:48px; padding-bottom:40px; border-bottom:1px solid var(--hairline);">
            <div>
              <h2 style="font-size:2rem; margin-bottom:14px;">Verified ${dept.name} Offerings</h2>
              <p style="color:var(--ink-muted); line-height:1.7; margin-bottom:20px;">
                All treatments below are confirmed services at Advance Dermatology &amp; Laser Medical Center, Inc. Select any protocol for candidacy, downtime, and preparation details.
              </p>
              <a href="#booking" class="btn btn-primary">Request Consultation</a>
            </div>
            <div class="editorial-image-frame">
              <img src="${dept.image}" alt="${dept.imageAlt}" style="height:280px; object-fit:cover;" />
            </div>
          </div>

          <div class="cards-grid-3">
            ${items.map(t => `
              <article class="editorial-card">
                <div>
                  <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--teal);">${t.duration}</span>
                  <h3 style="margin-top:6px;">${t.title}</h3>
                  <p style="font-size:0.89rem; color:var(--ink-muted); line-height:1.6; margin-bottom:14px;">${t.desc}</p>
                  <div style="font-size:0.82rem; color:var(--ink-graphite); background:var(--bg-ivory); padding:10px 12px; border-radius:4px;">
                    <strong>Recovery:</strong> ${t.downtime}
                  </div>
                </div>
                <div class="editorial-card-meta">
                  <a href="#treatment/${t.id}" class="btn-link">Protocol Details &rarr;</a>
                  <a href="#booking/${t.id}" class="btn btn-sm btn-primary">Request</a>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderTreatmentDetail(id) {
    const t = window.CLINIC_DATA.treatments.find(item => item.id === id) || window.CLINIC_DATA.treatments[0];
    DOM.mainContent.innerHTML = `
      ${subpageHero(`Clinical Protocol · ${t.dept.replace('-', ' ')}`, t.title, t.headline)}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-asym">
            <div>
              <h2 style="font-size:2rem; margin-bottom:16px;">Clinical Overview</h2>
              <p style="font-size:1rem; color:var(--ink-graphite); line-height:1.75; margin-bottom:26px;">${t.desc}</p>

              <h3 style="font-size:1.45rem; margin-bottom:14px;">Key Clinical Considerations</h3>
              <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; margin-bottom:28px;">
                ${t.benefits.map(b => `<li style="display:flex; gap:10px; font-size:0.95rem;"><span style="color:var(--teal); font-weight:700;">&#10003;</span><span>${b}</span></li>`).join('')}
              </ul>

              <div style="background:var(--bg-ice); border:1px solid var(--hairline); border-radius:6px; padding:22px; margin-bottom:26px;">
                <h4 style="font-size:1.25rem; margin-bottom:8px;">Preparation &amp; Candidacy</h4>
                <p style="font-size:0.9rem; color:var(--ink-graphite); margin-bottom:10px;"><strong>Candidacy:</strong> ${t.candidacy}</p>
                <p style="font-size:0.9rem; color:var(--ink-graphite);"><strong>Preparation:</strong> ${t.preparation}</p>
              </div>

              <a href="#services" class="btn-link">&larr; Back to All Verified Services</a>
            </div>

            <aside class="editorial-card" style="position:sticky; top:98px;">
              <h3 style="font-size:1.45rem; border-bottom:1px solid var(--hairline); padding-bottom:12px;">Protocol Summary</h3>
              <div style="display:flex; flex-direction:column; gap:14px; font-size:0.9rem;">
                <div><span class="credential-stat-label">Typical Duration</span><strong>${t.duration}</strong></div>
                <div><span class="credential-stat-label">Expected Recovery</span><strong>${t.downtime}</strong></div>
                <div><span class="credential-stat-label">Schedule</span><strong>${t.sessions}</strong></div>
                <div><span class="credential-stat-label">Comfort / Anesthesia</span><strong>${t.anesthesia}</strong></div>
                <div><span class="credential-stat-label">Coverage Note</span><strong>${t.costEstimate}</strong></div>
              </div>
              <div style="display:flex; flex-direction:column; gap:10px; margin-top:10px;">
                <a href="#booking/${t.id}" class="btn btn-primary" style="width:100%;">Request This Consultation</a>
                <button type="button" onclick="window.launchNitaAssistant('Tell me about ${t.title.replace(/'/g, '')}')" class="btn btn-outline" style="width:100%;">Ask NITA AI</button>
              </div>
            </aside>
          </div>
        </div>
      </section>
    `;
  }

  window.openTreatmentModal = function (id) {
    const t = window.CLINIC_DATA.treatments.find(item => item.id === id);
    if (!t || !DOM.modalRoot) return;
    DOM.modalRoot.innerHTML = `
      <div class="modal-backdrop" id="treatment-detail-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-treat-title">
        <div class="modal-panel">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin-bottom:16px;">
            <div>
              <span class="badge badge-teal" style="margin-bottom:8px;">${t.dept.replace('-', ' ')}</span>
              <h2 id="modal-treat-title" style="font-size:1.85rem;">${t.title}</h2>
            </div>
            <button type="button" onclick="window.closeTreatmentModal()" aria-label="Close modal" style="background:none; border:1px solid var(--hairline); width:36px; height:36px; border-radius:4px; font-size:1.4rem; cursor:pointer;">&times;</button>
          </div>
          <p style="font-size:0.96rem; color:var(--ink-graphite); line-height:1.7; margin-bottom:18px;">${t.desc}</p>
          <div class="cards-grid-2" style="background:var(--bg-ivory); padding:16px; border-radius:4px; border:1px solid var(--hairline); margin-bottom:18px; font-size:0.86rem;">
            <div><span class="credential-stat-label">Duration</span><strong>${t.duration}</strong></div>
            <div><span class="credential-stat-label">Downtime</span><strong>${t.downtime}</strong></div>
            <div><span class="credential-stat-label">Preparation</span><span>${t.preparation}</span></div>
            <div><span class="credential-stat-label">Candidacy</span><span>${t.candidacy}</span></div>
          </div>
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
            <a href="#treatment/${t.id}" class="btn btn-outline">Open Full Protocol Page</a>
            <a href="#booking/${t.id}" class="btn btn-primary">Request Consultation &rarr;</a>
          </div>
        </div>
      </div>
    `;
    const backdrop = document.getElementById('treatment-detail-backdrop');
    if (backdrop) {
      backdrop.onclick = (e) => { if (e.target === backdrop) window.closeTreatmentModal(); };
    }
  };

  window.closeTreatmentModal = function () {
    if (DOM.modalRoot) DOM.modalRoot.innerHTML = '';
  };

  /* --------------------------------------------------------------------------
     5. LASER TECHNOLOGY & 3D ANATOMY PAGE
     -------------------------------------------------------------------------- */
  function renderTechnologyPage() {
    const techs = window.CLINIC_DATA.technologies;
    DOM.mainContent.innerHTML = `
      ${subpageHero('Laser Science & Equipment', 'Verified Energy & Diagnostic Platforms', 'Explore the medical lasers, body contouring, and non-invasive skin cancer technologies used at Advance Dermatology.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="cards-grid-2" style="margin-bottom:56px;">
            ${techs.map(tech => `
              <article class="editorial-card">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:10px;">
                    <span class="badge badge-teal">${tech.wavelengthNm}</span>
                    <span style="font-family:var(--font-mono); font-size:0.7rem; color:var(--ink-muted);">${tech.maker}</span>
                  </div>
                  <h3>${tech.name}</h3>
                  <p style="font-family:var(--font-mono); font-size:0.74rem; color:var(--teal); margin-bottom:10px;">${tech.specs}</p>
                  <p style="font-size:0.9rem; color:var(--ink-muted); line-height:1.65; margin-bottom:14px;">${tech.description}</p>
                  <div style="display:flex; flex-wrap:wrap; gap:6px;">
                    ${tech.indications.map(ind => `<span class="badge badge-ice">${ind}</span>`).join('')}
                  </div>
                </div>
                <div class="editorial-card-meta">
                  <a href="#treatment/${tech.id === 'srt-dermtech' ? 'superficial-radiation-therapy' : tech.id}" class="btn-link">View Clinical Protocol &rarr;</a>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section section-obsidian" id="skin-3d-section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">3D Cutaneous Model</span>
              <h2 class="section-head-title">Inspect target depths in 3D.</h2>
            </div>
            <div class="skin-layer-pills">
              <button type="button" class="skin-layer-btn active" data-layer="all" onclick="window.select3DSkinLayer('all')">Complete Model</button>
              <button type="button" class="skin-layer-btn" data-layer="epidermis" onclick="window.select3DSkinLayer('epidermis')">01. Epidermis</button>
              <button type="button" class="skin-layer-btn" data-layer="dermis" onclick="window.select3DSkinLayer('dermis')">02. Dermis</button>
              <button type="button" class="skin-layer-btn" data-layer="hypodermis" onclick="window.select3DSkinLayer('hypodermis')">03. Hypodermis</button>
            </div>
          </div>

          <div class="skin-lab-grid">
            <div class="skin-3d-stage">
              <div class="skin-3d-canvas-wrap">
                <div class="skin-3d-controls-bar">
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.zoomSkin3D(-0.5)">+ Zoom</button>
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.zoomSkin3D(0.5)">&minus;</button>
                  <button type="button" class="skin-3d-ctrl-btn" onclick="window.resetSkin3DView()">Reset</button>
                </div>
                <div id="tech-skin-3d-canvas" style="width:100%; height:100%;"></div>
              </div>
            </div>
            <div class="skin-info-panel" id="skin-3d-info-card"></div>
          </div>
        </div>
      </section>
    `;
    if (window.initSkin3DExperience) setTimeout(() => window.initSkin3DExperience('tech-skin-3d-canvas'), 80);
  }

  /* --------------------------------------------------------------------------
     6. GALLERY, FAQs, CONTACT, LOCATION, LEGAL
     -------------------------------------------------------------------------- */
  function renderGalleryPage() {
    DOM.mainContent.innerHTML = `
      ${subpageHero('Clinical Gallery', 'Authentic Practice Photography', 'Real clinical suites and verified treatment gallery from Advance Dermatology & Laser Medical Center.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-editorial" style="margin-bottom:52px;">
            <div>
              <span class="eyebrow">BOTOX® Cosmetic Gallery</span>
              <h2 style="font-size:2rem; margin-bottom:14px;">Glabellar frown line softening</h2>
              <p style="color:var(--ink-muted); line-height:1.7; margin-bottom:18px;">
                Authentic patient comparison image from drpatellaser.com. Drag the divider or use left/right arrow keys to inspect before and after photographs. Individual results vary.
              </p>
              <a href="#booking/botox-cosmetic" class="btn btn-primary">Request Cosmetic Consultation</a>
            </div>
            <div class="ba-frame">
              <div class="ba-container" id="ba-gallery-slider">
                <img src="assets/authentic/botox-ba-1-before.jpg" class="ba-image" alt="Before BOTOX Cosmetic" />
                <div class="ba-after-wrapper" id="ba-gallery-after">
                  <img src="assets/authentic/botox-ba-1-after.jpg" class="ba-image" alt="After BOTOX Cosmetic" />
                </div>
                <button type="button" class="ba-fullscreen-btn" onclick="window.openBAFullscreen('assets/authentic/botox-ba-1-before.jpg', 'assets/authentic/botox-ba-1-after.jpg', 'BOTOX® Cosmetic Gallery')">Fullscreen</button>
                <div class="ba-handle" id="ba-gallery-handle" tabindex="0" role="slider" aria-label="Before and after slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
                  <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
                </div>
              </div>
            </div>
          </div>

          <h3 style="font-size:1.75rem; margin-bottom:20px;">Clinic &amp; Treatment Suites</h3>
          <div class="cards-grid-3">
            ${[
              { img: 'assets/authentic/clinic-medical-care.jpg', title: 'Medical Dermatology Exam' },
              { img: 'assets/authentic/clinic-cosmetic-care.jpg', title: 'Cosmetic Consultation Room' },
              { img: 'assets/authentic/clinic-picosure.jpg', title: 'Cynosure PicoSure® Laser Suite' },
              { img: 'assets/authentic/clinic-sculpsure.jpg', title: 'SculpSure® Body Contouring' },
              { img: 'assets/authentic/clinic-skin-cancer.webp', title: 'Skin Cancer Evaluation' },
              { img: 'assets/authentic/clinic-srt-device.webp', title: 'Image-Guided SRT Suite' }
            ].map(item => `
              <figure class="editorial-image-frame">
                <img src="${item.img}" alt="${item.title}" style="height:220px; object-fit:cover;" />
                <figcaption class="editorial-image-caption"><strong>${item.title}</strong><span>drpatellaser.com</span></figcaption>
              </figure>
            `).join('')}
          </div>
        </div>
      </section>
    `;
    initBeforeAfterSlider('ba-gallery-slider', 'ba-gallery-after', 'ba-gallery-handle');
  }

  function renderFaqPage() {
    const faqs = window.CLINIC_DATA.faqs;
    const cats = ['all', ...new Set(faqs.map(f => f.category))];

    function getFilteredFaqs() {
      const q = AppState.faqQuery.toLowerCase();
      return faqs.filter(f => {
        const catOk = AppState.faqCategory === 'all' || f.category === AppState.faqCategory;
        const textOk = !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q);
        return catOk && textOk;
      });
    }

    DOM.mainContent.innerHTML = `
      ${subpageHero('Patient Guidance', 'Frequently Asked Questions', 'Clear, verified answers regarding appointments, preparation, skin cancer care, and laser treatments.')}
      <section class="section section-porcelain">
        <div class="container" style="max-width:920px;">
          <div class="form-field">
            <label for="faq-search" class="form-label">Search Questions</label>
            <input type="search" id="faq-search" class="form-input" placeholder="Search hours, PicoSure, DermTech, preparation..." value="${AppState.faqQuery}" />
          </div>
          <div class="filter-bar">
            ${cats.map(c => `
              <button type="button" class="filter-pill ${AppState.faqCategory === c ? 'active' : ''}" onclick="window.setFaqCategory('${c}')">
                ${c === 'all' ? 'All Topics' : c}
              </button>
            `).join('')}
          </div>
          <div id="faq-list" style="display:flex; flex-direction:column; gap:12px;"></div>
        </div>
      </section>
    `;

    function drawList() {
      const listEl = document.getElementById('faq-list');
      if (!listEl) return;
      const items = getFilteredFaqs();
      listEl.innerHTML = items.length ? items.map(f => `
        <details class="editorial-card" style="padding:20px;">
          <summary style="cursor:pointer; font-family:var(--font-serif); font-size:1.3rem; font-weight:600; color:var(--ink-obsidian); list-style:none;">
            ${f.q}
          </summary>
          <p style="margin-top:12px; font-size:0.94rem; color:var(--ink-muted); line-height:1.7;">${f.a}</p>
        </details>
      `).join('') : '<p style="color:var(--ink-muted);">No matching questions found.</p>';
    }

    drawList();
    const searchInput = document.getElementById('faq-search');
    if (searchInput) {
      searchInput.oninput = (e) => {
        AppState.faqQuery = e.target.value;
        drawList();
      };
    }
    window.setFaqCategory = function (cat) {
      AppState.faqCategory = cat;
      renderFaqPage();
    };
  }

  function renderContactPage() {
    const brand = window.CLINIC_DATA.brand;
    DOM.mainContent.innerHTML = `
      ${subpageHero('Concierge & Scheduling', 'Contact Advance Dermatology', 'Reach our Marina Del Rey office by phone, email, or non-medical web inquiry.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-editorial split-editorial--top">
            <div>
              <h2 style="font-size:2rem; margin-bottom:18px;">Marina Del Rey Office</h2>
              <div style="display:flex; flex-direction:column; gap:16px; margin-bottom:28px; font-size:0.96rem;">
                <div><span class="credential-stat-label">Practice Address</span><strong>${brand.name}</strong><br />${brand.addressLine1}<br />${brand.addressLine2}</div>
                <div><span class="credential-stat-label">Telephone</span><a href="${brand.phoneHref}" style="color:var(--teal); font-weight:600;">${brand.phone}</a></div>
                <div><span class="credential-stat-label">Email</span><a href="mailto:${brand.email}" style="color:var(--teal);">${brand.email}</a></div>
                <div><span class="credential-stat-label">Office Hours</span>Monday: 8:30 AM – 12:00 PM<br />Tuesday – Friday: 8:30 AM – 5:00 PM<br />Saturday &amp; Sunday: Closed</div>
              </div>
              <div style="background:var(--bg-ice); border:1px solid var(--hairline); padding:16px; border-radius:4px; font-size:0.84rem; color:var(--ink-graphite);">
                <strong>Emergency Notice:</strong> For urgent medical emergencies, call 911 or proceed to the nearest emergency room. Do not submit protected health information via online forms.
              </div>
            </div>

            <div class="editorial-card">
              <h3 style="font-size:1.55rem;">Send a Non-Medical Inquiry</h3>
              <div id="contact-form-feedback" style="display:none; padding:12px 14px; border-radius:4px; font-size:0.88rem;"></div>
              <form id="demo-contact-form" onsubmit="window.handleContactSubmit(event)">
                <div class="form-field">
                  <label for="contact-name" class="form-label">Full Name *</label>
                  <input type="text" id="contact-name" class="form-input" required minlength="2" placeholder="Your Full Name" />
                </div>
                <div class="form-field">
                  <label for="contact-email" class="form-label">Email Address *</label>
                  <input type="email" id="contact-email" class="form-input" required placeholder="name@example.com" />
                </div>
                <div class="form-field">
                  <label for="contact-interest" class="form-label">Topic</label>
                  <select id="contact-interest" class="form-select">
                    <option value="Medical Dermatology">Medical Dermatology</option>
                    <option value="Skin Cancer Screening / SRT">Skin Cancer Screening / SRT</option>
                    <option value="Cosmetic Dermatology">Cosmetic Dermatology</option>
                    <option value="Laser Treatments">Laser Treatments (PicoSure / REGENLITE / KTP / SculpSure)</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="contact-msg" class="form-label">Non-Medical Message *</label>
                  <textarea id="contact-msg" class="form-textarea" rows="4" required minlength="5" placeholder="Please include non-medical questions only..."></textarea>
                </div>
                <button type="submit" id="contact-submit-btn" class="btn btn-primary btn-lg" style="width:100%;">Submit Inquiry</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  window.handleContactSubmit = async function (e) {
    e.preventDefault();
    const form = document.getElementById('demo-contact-form');
    const btn = document.getElementById('contact-submit-btn');
    const fb = document.getElementById('contact-form-feedback');
    if (!form || !btn) return;

    const payload = {
      name: document.getElementById('contact-name').value.trim(),
      email: document.getElementById('contact-email').value.trim(),
      interest: document.getElementById('contact-interest').value,
      message: document.getElementById('contact-msg').value.trim()
    };

    btn.disabled = true;
    btn.textContent = 'Sending...';
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) throw new Error('Static');
      const data = await res.json();
      if (fb) {
        fb.style.display = 'block';
        fb.style.background = 'var(--status-success-bg)';
        fb.style.color = 'var(--status-success)';
        fb.textContent = `Inquiry recorded (${data.referenceCode}). Our office will respond during business hours.`;
      }
      form.reset();
      window.showToast(`Inquiry ${data.referenceCode} saved`, 'success');
    } catch (err) {
      if (fb) {
        fb.style.display = 'block';
        fb.style.background = 'var(--bg-ice)';
        fb.style.color = 'var(--ink-obsidian)';
        fb.textContent = 'Frontend preview submitted. For live office inquiries, please call (310) 577-7544 or email info@drpatellaser.com.';
      }
      form.reset();
      window.showToast('Preview inquiry recorded', 'info');
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit Inquiry';
    }
  };

  function renderLocationPage() {
    const brand = window.CLINIC_DATA.brand;
    DOM.mainContent.innerHTML = `
      ${subpageHero('Directions & Hours', '4560 Admiralty Way, Suite 101', 'Marina Del Rey, CA 90292 · Serving Marina Del Rey, Venice, Santa Monica, Playa Vista & West Los Angeles.')}
      <section class="section section-porcelain">
        <div class="container">
          <div class="split-editorial">
            <div>
              <h2 style="font-size:2rem; margin-bottom:16px;">Office Coordinates</h2>
              <p style="font-size:1rem; font-weight:600; margin-bottom:6px;">${brand.name}</p>
              <p style="color:var(--ink-muted); margin-bottom:20px;">${brand.location}<br />Phone: <a href="${brand.phoneHref}" style="color:var(--teal);">${brand.phone}</a> &middot; Email: ${brand.email}</p>
              <div style="border-top:1px solid var(--hairline); margin-bottom:24px;">
                ${brand.hoursDetailed.map(h => `
                  <div style="display:flex; justify-content:space-between; padding:9px 0; border-bottom:1px solid var(--hairline); font-size:0.92rem;">
                    <span>${h.day}</span><strong>${h.time}</strong>
                  </div>
                `).join('')}
              </div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <a href="${brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">Open in Google Maps &rarr;</a>
                <a href="#booking" class="btn btn-outline">Request Consultation</a>
              </div>
            </div>
            <div class="editorial-image-frame">
              <img src="assets/authentic/marina-harbor.webp" alt="Marina Del Rey coastal harbor aerial view" style="height:340px; object-fit:cover;" />
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderPrivacyPage() {
    DOM.mainContent.innerHTML = `
      ${subpageHero('Privacy & Data Minimization', 'Privacy & HIPAA Notice', 'Transparent handling of patient inquiries and frontend demonstration states.')}
      <section class="section section-porcelain">
        <div class="container" style="max-width:840px;">
          <div class="editorial-card">
            <h2 style="font-size:1.75rem;">Data Minimization &amp; Portal Notice</h2>
            <p style="color:var(--ink-muted); line-height:1.75;">
              Online inquiry forms collect only basic contact details for scheduling coordination. Please do not transmit medical histories, clinical photographs, or protected health information (PHI) through web forms or NITA AI. Interactive Patient Portal and Command Center views are clearly labeled frontend demonstration concepts that do not store real patient medical records.
            </p>
          </div>
        </div>
      </section>
    `;
  }

  function renderTermsPage() {
    DOM.mainContent.innerHTML = `
      ${subpageHero('Legal Notice', 'Terms of Use & Medical Disclaimer', 'Important clinical disclaimers for Advance Dermatology & Laser Medical Center, Inc.')}
      <section class="section section-porcelain">
        <div class="container" style="max-width:840px;">
          <div class="editorial-card">
            <h2 style="font-size:1.75rem;">Educational Content Only</h2>
            <p style="color:var(--ink-muted); line-height:1.75;">
              Information presented across this website—including treatment summaries, 3D cutaneous visualizations, and NITA AI responses—is strictly educational and does not constitute medical advice, diagnosis, or a doctor-patient relationship. Always consult Dr. Nita Patel, MD or a licensed physician regarding medical care.
            </p>
          </div>
        </div>
      </section>
    `;
  }

  function renderAccessibilityPage() {
    DOM.mainContent.innerHTML = `
      ${subpageHero('Digital Inclusion', 'Accessibility Statement (WCAG 2.2 AA)', 'Committed to accessible healthcare information for all visitors.')}
      <section class="section section-porcelain">
        <div class="container" style="max-width:840px;">
          <div class="editorial-card">
            <h2 style="font-size:1.75rem;">Accessibility Commitments</h2>
            <ul style="list-style:none; display:flex; flex-direction:column; gap:10px; color:var(--ink-graphite);">
              <li>&#10003; High-contrast ivory, porcelain, obsidian, and restrained teal color palette meeting WCAG 2.2 AA contrast targets</li>
              <li>&#10003; Full keyboard navigation, focus-visible indicators, Escape-to-close dialogs, and skip-to-content landmark</li>
              <li>&#10003; Semantic HTML headings, ARIA roles/labels, and descriptive alt text on authentic photography</li>
              <li>&#10003; Respects <code>prefers-reduced-motion</code> across GSAP and Three.js animations</li>
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  /* --------------------------------------------------------------------------
     TREATMENT EXPLORER CONTROLLER
     -------------------------------------------------------------------------- */
  window.selectExplorerCategory = function (deptId) {
    const data = window.CLINIC_DATA;
    const dept = data.departments.find(d => d.id === deptId) || data.departments[0];
    const treatments = data.treatments.filter(t => t.dept === dept.id);

    document.querySelectorAll('.explorer-tab').forEach(tab => {
      const match = tab.getAttribute('data-dept') === dept.id;
      tab.classList.toggle('active', match);
      tab.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    const stage = document.getElementById('home-explorer-stage');
    if (!stage) return;

    stage.innerHTML = `
      <div style="animation:fadeIn 0.25s ease; display:flex; flex-direction:column; justify-content:space-between; height:100%; gap:20px;">
        <div class="explorer-panel-hero">
          <div>
            <span class="badge badge-teal" style="margin-bottom:8px;">${dept.num} &middot; ${dept.badge}</span>
            <h3 style="font-size:1.75rem; margin-bottom:8px;">${dept.name}</h3>
            <p style="font-size:0.92rem; color:var(--ink-muted); line-height:1.6;">${dept.desc}</p>
          </div>
          <div class="explorer-panel-img">
            <img src="${dept.image}" alt="${dept.imageAlt}" />
          </div>
        </div>

        <div>
          <span class="credential-stat-label" style="margin-bottom:10px;">Verified Protocols — Click to Inspect</span>
          <div class="treatment-chip-grid">
            ${treatments.map(t => `
              <button type="button" class="treatment-chip" onclick="window.openTreatmentModal('${t.id}')">
                <span>${t.title}</span>
                <span style="color:var(--teal); flex-shrink:0;">&rarr;</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; border-top:1px solid var(--hairline); padding-top:16px;">
          <a href="#${dept.route}" class="btn btn-outline btn-sm">Open ${dept.name} Page &rarr;</a>
          <a href="#booking" class="btn btn-primary btn-sm">Request Consultation</a>
        </div>
      </div>
    `;
  };

  /* --------------------------------------------------------------------------
     BEFORE / AFTER SLIDER & FULLSCREEN MODAL
     -------------------------------------------------------------------------- */
  window.openBAFullscreen = function (beforeSrc, afterSrc, title) {
    const existing = document.getElementById('ba-fullscreen-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'ba-fullscreen-modal';
    modal.className = 'modal-backdrop';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="modal-panel" style="max-width:860px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; gap:12px;">
          <div>
            <span class="badge badge-teal" style="margin-bottom:4px;">Authentic Practice Gallery</span>
            <h3 style="font-size:1.45rem;">${title}</h3>
          </div>
          <button type="button" id="ba-fs-close" aria-label="Close fullscreen view" style="background:none; border:1px solid var(--hairline); width:36px; height:36px; border-radius:4px; font-size:1.4rem; cursor:pointer;">&times;</button>
        </div>
        <div class="ba-frame">
          <div class="ba-container" id="ba-fs-slider" style="max-width:100%;">
            <img src="${beforeSrc}" class="ba-image" alt="Before treatment" />
            <div class="ba-after-wrapper" id="ba-fs-after">
              <img src="${afterSrc}" class="ba-image" alt="After treatment" />
            </div>
            <div class="ba-handle" id="ba-fs-handle" tabindex="0" role="slider" aria-label="Fullscreen comparison slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </div>
          </div>
        </div>
        <p style="font-size:0.78rem; color:var(--ink-muted); margin-top:12px;">
          Clinical gallery image courtesy of Advance Dermatology &amp; Laser Medical Center (drpatellaser.com). Individual results vary.
        </p>
      </div>
    `;
    document.body.appendChild(modal);
    initBeforeAfterSlider('ba-fs-slider', 'ba-fs-after', 'ba-fs-handle');
    document.getElementById('ba-fs-close').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  };

  function initBeforeAfterSlider(containerId, afterId, handleId) {
    const container = document.getElementById(containerId);
    const after = document.getElementById(afterId);
    const handle = document.getElementById(handleId);
    if (!container || !after || !handle) return;

    function syncAfterWidth() {
      const afterImg = after.querySelector('.ba-image');
      if (afterImg && container.offsetWidth > 0) {
        afterImg.style.width = `${container.offsetWidth}px`;
      }
    }
    syncAfterWidth();
    window.addEventListener('resize', syncAfterWidth);

    let isDragging = false;
    let currentPct = 50;

    function applyPct(pct) {
      currentPct = Math.max(0, Math.min(100, pct));
      after.style.width = `${currentPct}%`;
      handle.style.left = `${currentPct}%`;
      handle.setAttribute('aria-valuenow', Math.round(currentPct));
    }

    function setPosition(x) {
      if (x == null) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width) return;
      applyPct(((x - rect.left) / rect.width) * 100);
    }

    function onPointerDown(e) {
      if (e.target && e.target.closest('.ba-fullscreen-btn')) return;
      isDragging = true;
      setPosition(e.clientX || (e.touches && e.touches[0].clientX));
    }

    function onPointerMove(e) {
      if (!isDragging) return;
      setPosition(e.clientX || (e.touches && e.touches[0].clientX));
    }

    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); applyPct(currentPct - 5); }
      if (e.key === 'ArrowRight') { e.preventDefault(); applyPct(currentPct + 5); }
    });

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', () => { isDragging = false; });
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
  }

  /* --------------------------------------------------------------------------
     MOBILE DRAWER & KEYBOARD CONTROLS
     -------------------------------------------------------------------------- */
  function openMobileDrawer() {
    if (!DOM.mobileDrawer) return;
    DOM.mobileDrawer.classList.add('open');
    DOM.mobileDrawer.setAttribute('aria-hidden', 'false');
    if (DOM.mobileMenuBtn) DOM.mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    AppState.mobileMenuOpen = true;
    if (DOM.closeMobileBtn) DOM.closeMobileBtn.focus();
  }

  function closeMobileDrawer() {
    if (!DOM.mobileDrawer) return;
    DOM.mobileDrawer.classList.remove('open');
    DOM.mobileDrawer.setAttribute('aria-hidden', 'true');
    if (DOM.mobileMenuBtn) DOM.mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    AppState.mobileMenuOpen = false;
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      window.closeTreatmentModal();
      const fs = document.getElementById('ba-fullscreen-modal');
      if (fs) fs.remove();
    }
  });

  function init() {
    window.addEventListener('hashchange', handleRoute);
    if (DOM.mobileMenuBtn) DOM.mobileMenuBtn.addEventListener('click', openMobileDrawer);
    if (DOM.closeMobileBtn) DOM.closeMobileBtn.addEventListener('click', closeMobileDrawer);
    handleRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
