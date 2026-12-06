/**
 * CUSTOM PATIENT PORTAL UI CONCEPT (FRONTEND DEMONSTRATION ONLY)
 * Displays patient welcome view, request status, preparation checklists & clinic contact.
 * Clearly labeled as unconnected concept UI — stores no real PHI.
 */

(function () {
  'use strict';

  const PortalState = {
    activeTab: 'overview',
    selectedChecklistId: 'skin-exam'
  };

  function getSessionDemoRequests() {
    try {
      return JSON.parse(sessionStorage.getItem('clinic_demo_requests') || '[]');
    } catch (e) {
      return [];
    }
  }

  window.renderPatientPortalConcept = function (container) {
    if (!container) return;
    const demo = window.CLINIC_DATA.patientPortalDemo;
    const brand = window.CLINIC_DATA.brand;
    const sessionRequests = getSessionDemoRequests();

    function render() {
      container.innerHTML = `
        <section class="subpage-hero">
          <div class="container">
            <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px;">
              <div>
                <span class="eyebrow">Patient Experience Concept</span>
                <h1>Patient Portal Concept</h1>
                <p>An architectural preview of patient appointment tracking, preparation guidance, and clinic communication.</p>
              </div>
              <span class="badge badge-demo">Frontend Concept Demo · Not Connected to Live EHR / PHI</span>
            </div>
          </div>
        </section>

        <section class="section section-ivory">
          <div class="container">
            <div class="portal-shell">
              <aside class="portal-nav-card" aria-label="Patient Portal Sections">
                <div style="padding-bottom:14px; margin-bottom:14px; border-bottom:1px solid var(--hairline);">
                  <span class="credential-stat-label">Sample Patient Profile</span>
                  <strong style="font-size:1rem; color:var(--ink-obsidian); display:block;">${demo.samplePatientName}</strong>
                  <span style="font-family:var(--font-mono); font-size:0.72rem; color:var(--ink-muted);">${demo.sampleMemberId}</span>
                </div>

                <div style="display:flex; flex-direction:column; gap:4px;">
                  ${[
                    { id: 'overview', label: 'Welcome & Overview' },
                    { id: 'requests', label: 'Request Status' },
                    { id: 'prep', label: 'Preparation Instructions' },
                    { id: 'resources', label: 'Clinic Resources & Contact' }
                  ].map(tab => `
                    <button type="button" class="portal-nav-btn ${PortalState.activeTab === tab.id ? 'active' : ''}"
                            onclick="window.switchPortalTab('${tab.id}')">
                      <span>${tab.label}</span>
                      <span>&rarr;</span>
                    </button>
                  `).join('')}
                </div>

                <div style="margin-top:20px; padding-top:16px; border-top:1px solid var(--hairline); font-size:0.78rem; color:var(--ink-muted); line-height:1.5;">
                  <strong>Demo Notice:</strong> Unconnected UI concept. Do not enter protected medical data.
                </div>
              </aside>

              <div>
                ${renderPortalPane()}
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderPortalPane() {
      if (PortalState.activeTab === 'overview') {
        const latest = sessionRequests[0] || demo.upcomingSampleVisit;
        return `
          <div style="display:flex; flex-direction:column; gap:20px;">
            <div class="editorial-card" style="background:var(--bg-porcelain);">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
                <div>
                  <span class="badge badge-teal" style="margin-bottom:10px;">Sample Welcome View</span>
                  <h2 style="font-size:2rem; margin-bottom:6px;">Welcome to Advance Dermatology</h2>
                  <p style="font-size:0.92rem; color:var(--ink-muted);">Marina Del Rey Practice · Dr. Nita Patel, MD &amp; Sarah Storniolo, NP</p>
                </div>
                <a href="#booking" class="btn btn-primary btn-sm">New Appointment Request</a>
              </div>
            </div>

            <div class="cards-grid-2">
              <div class="editorial-card">
                <div>
                  <span class="credential-stat-label">${sessionRequests.length ? 'Your Session Inquiry' : 'Sample Request Status'}</span>
                  <h3>${latest.treatmentName || latest.type}</h3>
                  <p style="font-size:0.88rem; color:var(--ink-muted); margin-bottom:14px;">
                    Ref: <span style="font-family:var(--font-mono);">${latest.referenceCode || latest.reference}</span><br />
                    Timing: ${latest.preferredDate} ${latest.preferredWindow ? '· ' + latest.preferredWindow : ''}
                  </p>
                </div>
                <div class="editorial-card-meta">
                  <span class="badge badge-ice">${sessionRequests.length ? 'Pending Office Confirmation' : latest.status}</span>
                  <button type="button" class="btn-link" onclick="window.switchPortalTab('requests')">Track Status</button>
                </div>
              </div>

              <div class="editorial-card">
                <div>
                  <span class="credential-stat-label">Before Your Visit</span>
                  <h3>Preparation Checklist</h3>
                  <p style="font-size:0.88rem; color:var(--ink-muted); margin-bottom:14px;">
                    Review skin exam, laser, and injectable preparation instructions prior to arriving at Suite 101.
                  </p>
                </div>
                <div class="editorial-card-meta">
                  <span class="badge badge-teal">3 Clinical Guides</span>
                  <button type="button" class="btn-link" onclick="window.switchPortalTab('prep')">Open Checklists</button>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (PortalState.activeTab === 'requests') {
        const rows = sessionRequests.length ? sessionRequests : [{
          referenceCode: demo.upcomingSampleVisit.reference,
          treatmentName: demo.upcomingSampleVisit.type,
          preferredDate: 'Sample Request',
          preferredWindow: 'Pending Clinic Review',
          status: 'DEMO_SAMPLE_ONLY'
        }];

        return `
          <div class="editorial-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
              <div>
                <h2 style="font-size:1.75rem;">Appointment Request Status</h2>
                <p style="font-size:0.88rem; color:var(--ink-muted);">Tracks inquiries submitted in this browser session alongside sample concept status.</p>
              </div>
              <a href="#booking" class="btn btn-sm btn-primary">Submit Request</a>
            </div>
            ${rows.map(r => `
              <div style="padding:18px; border:1px solid var(--hairline); border-radius:4px; background:var(--bg-white); margin-bottom:12px;">
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                  <strong style="font-family:var(--font-mono); color:var(--teal);">${r.referenceCode}</strong>
                  <span class="badge badge-ice">${r.status.replace(/_/g, ' ')}</span>
                </div>
                <div style="font-weight:600; color:var(--ink-obsidian); margin-bottom:4px;">${r.treatmentName}</div>
                <div style="font-size:0.85rem; color:var(--ink-muted);">${r.preferredDate} &middot; ${r.preferredWindow || ''}</div>
              </div>
            `).join('')}
          </div>
        `;
      }

      if (PortalState.activeTab === 'prep') {
        const current = demo.prepChecklists.find(c => c.id === PortalState.selectedChecklistId) || demo.prepChecklists[0];
        return `
          <div class="editorial-card">
            <h2 style="font-size:1.75rem; margin-bottom:8px;">Patient Preparation Instructions</h2>
            <p style="font-size:0.9rem; color:var(--ink-muted); margin-bottom:20px;">Select your upcoming visit category to review standard preparation steps.</p>

            <div class="filter-bar">
              ${demo.prepChecklists.map(c => `
                <button type="button" class="filter-pill ${c.id === current.id ? 'active' : ''}"
                        onclick="window.selectPortalChecklist('${c.id}')">${c.title.split('(')[0].trim()}</button>
              `).join('')}
            </div>

            <div style="background:var(--bg-white); border:1px solid var(--hairline); border-radius:6px; padding:24px;">
              <h3 style="font-size:1.35rem; margin-bottom:14px;">${current.title}</h3>
              <ul style="list-style:none; display:flex; flex-direction:column; gap:10px;">
                ${current.items.map(item => `
                  <li style="display:flex; gap:10px; align-items:flex-start; font-size:0.92rem; color:var(--ink-graphite);">
                    <span style="color:var(--teal); font-weight:700;">&#10003;</span>
                    <span>${item}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          </div>
        `;
      }

      return `
        <div class="editorial-card">
          <h2 style="font-size:1.75rem; margin-bottom:12px;">Clinic Contact &amp; Resources</h2>
          <div class="cards-grid-2" style="margin-top:10px;">
            <div>
              <span class="credential-stat-label">Office Address</span>
              <p style="font-weight:600; margin-bottom:12px;">${brand.addressLine1}<br />${brand.addressLine2}</p>
              <span class="credential-stat-label">Telephone &amp; Email</span>
              <p><a href="${brand.phoneHref}" style="color:var(--teal); font-weight:600;">${brand.phone}</a><br />${brand.email}</p>
            </div>
            <div>
              <span class="credential-stat-label">Clinic Hours</span>
              ${brand.hoursDetailed.map(h => `
                <div style="display:flex; justify-content:space-between; font-size:0.88rem; padding:6px 0; border-bottom:1px solid var(--hairline);">
                  <span>${h.day}</span><strong>${h.time}</strong>
                </div>
              `).join('')}
              <div style="margin-top:16px;">
                <a href="${brand.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">Open Directions &rarr;</a>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    window.switchPortalTab = function (tabId) {
      PortalState.activeTab = tabId;
      render();
    };
    window.selectPortalChecklist = function (id) {
      PortalState.selectedChecklistId = id;
      render();
    };

    render();
  };
})();
