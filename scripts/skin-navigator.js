/**
 * EDUCATIONAL SKIN CONCERN EXPLORER (NON-DIAGNOSTIC)
 * Matches verified clinic services with general patient concerns
 * Advance Dermatology & Laser Medical Center — Dr. Nita Patel, MD
 */

(function () {
  'use strict';

  const NavigatorState = window.NavigatorState = {
    step: 1,
    selectedConcernId: null,
    selectedArea: 'Face & Neck',
    selectedSchedule: 'Minimal to Zero Downtime'
  };

  window.renderSkinConcernNavigator = function (container) {
    if (!container) return;
    const concerns = window.CLINIC_DATA.skinConcerns;

    function render() {
      if (NavigatorState.step === 1) {
        container.innerHTML = `
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:18px;">
              <span class="badge badge-teal">Step 1 of 3 · Primary Interest</span>
              <span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--ink-muted);">Educational Navigation Only</span>
            </div>
            <h3 style="font-size:1.55rem; margin-bottom:8px;">What would you like to explore today?</h3>
            <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:22px;">
              Select a general dermatological area to review relevant clinical services prior to consulting Dr. Patel.
            </p>
            <div class="cards-grid-3" style="gap:14px;">
              ${concerns.map(c => `
                <button type="button" class="choice-tile ${NavigatorState.selectedConcernId === c.id ? 'selected' : ''}"
                        onclick="window.selectConcern('${c.id}')">
                  <strong style="display:block; font-size:0.98rem; color:var(--ink-obsidian); margin-bottom:6px;">${c.title}</strong>
                  <span style="display:block; font-size:0.82rem; color:var(--ink-muted); line-height:1.5; margin-bottom:10px;">${c.desc}</span>
                  <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--teal); text-transform:uppercase;">${c.recoveryProfile}</span>
                </button>
              `).join('')}
            </div>
            <div style="margin-top:24px; display:flex; justify-content:flex-end;">
              <button type="button" class="btn btn-primary" ${!NavigatorState.selectedConcernId ? 'disabled' : ''} onclick="window.nextNavigatorStep()">
                Continue &rarr;
              </button>
            </div>
          </div>
        `;
      } else if (NavigatorState.step === 2) {
        container.innerHTML = `
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px;">
              <span class="badge badge-teal">Step 2 of 3 · Region &amp; Downtime Preference</span>
              <button type="button" class="btn btn-sm btn-outline" onclick="window.prevNavigatorStep()">&larr; Back</button>
            </div>
            <h3 style="font-size:1.55rem; margin-bottom:8px;">Area of focus and recovery preference</h3>
            <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:22px;">
              Dr. Patel tailors medical and laser protocols around anatomical region and your schedule.
            </p>
            <div class="cards-grid-2">
              <div class="form-field">
                <label for="nav-area-select" class="form-label">Anatomical Area</label>
                <select id="nav-area-select" class="form-select" onchange="NavigatorState.selectedArea=this.value">
                  ${['Face & Neck', 'Body & Chest', 'Arms, Hands & Legs', 'Full-Body Skin Check', 'Scalp or Nails'].map(a => `<option value="${a}" ${NavigatorState.selectedArea === a ? 'selected' : ''}>${a}</option>`).join('')}
                </select>
              </div>
              <div class="form-field">
                <label for="nav-sched-select" class="form-label">Preferred Recovery Profile</label>
                <select id="nav-sched-select" class="form-select" onchange="NavigatorState.selectedSchedule=this.value">
                  ${['Minimal to Zero Downtime', '1 – 3 Days Light Recovery', 'Flexible Schedule for Best Clinical Fit'].map(s => `<option value="${s}" ${NavigatorState.selectedSchedule === s ? 'selected' : ''}>${s}</option>`).join('')}
                </select>
              </div>
            </div>
            <div style="margin-top:24px; display:flex; justify-content:flex-end;">
              <button type="button" class="btn btn-primary" onclick="window.nextNavigatorStep()">View Educational Summary &rarr;</button>
            </div>
          </div>
        `;
      } else {
        const concern = concerns.find(c => c.id === NavigatorState.selectedConcernId) || concerns[0];
        const matched = window.CLINIC_DATA.treatments.filter(t => concern.treatments.includes(t.id));
        container.innerHTML = `
          <div>
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:18px;">
              <span class="badge badge-teal">Educational Pathway Summary</span>
              <button type="button" class="btn btn-sm btn-outline" onclick="window.resetNavigator()">Start Over</button>
            </div>
            <h3 style="font-size:1.65rem; margin-bottom:10px;">${concern.title}</h3>
            <div style="background:var(--bg-ice); border:1px solid var(--hairline); border-left:3px solid var(--teal); padding:14px 16px; border-radius:4px; font-size:0.84rem; color:var(--ink-graphite); margin-bottom:20px;">
              <strong>Non-Diagnostic Notice:</strong> This summary is purely informational and does not diagnose any condition. Individual candidacy is determined in person by Dr. Nita Patel, MD.
            </div>
            <p style="font-size:0.94rem; color:var(--ink-graphite); line-height:1.65; margin-bottom:8px;">
              ${concern.clinicalAdvice}
            </p>
            <div style="font-family:var(--font-mono); font-size:0.74rem; color:var(--ink-muted); margin-bottom:22px;">
              Focus: ${NavigatorState.selectedArea} &middot; Preference: ${NavigatorState.selectedSchedule}
            </div>
            <div class="cards-grid-3" style="gap:14px; margin-bottom:24px;">
              ${matched.map(t => `
                <div style="background:var(--bg-white); border:1px solid var(--hairline); border-radius:6px; padding:18px; display:flex; flex-direction:column; justify-content:space-between; gap:12px;">
                  <div>
                    <strong style="display:block; font-size:0.95rem; color:var(--ink-obsidian); margin-bottom:6px;">${t.title}</strong>
                    <p style="font-size:0.82rem; color:var(--ink-muted); line-height:1.5;">${t.headline}</p>
                  </div>
                  <div style="display:flex; gap:8px; flex-wrap:wrap;">
                    <a href="#treatment/${t.id}" class="btn btn-sm btn-outline">Details</a>
                    <a href="#booking/${t.id}" class="btn btn-sm btn-primary">Request Visit</a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
    }

    window.selectConcern = function (id) {
      NavigatorState.selectedConcernId = id;
      render();
    };
    window.nextNavigatorStep = function () {
      if (NavigatorState.step < 3) { NavigatorState.step++; render(); }
    };
    window.prevNavigatorStep = function () {
      if (NavigatorState.step > 1) { NavigatorState.step--; render(); }
    };
    window.resetNavigator = function () {
      NavigatorState.step = 1;
      NavigatorState.selectedConcernId = null;
      render();
    };

    render();
  };
})();
