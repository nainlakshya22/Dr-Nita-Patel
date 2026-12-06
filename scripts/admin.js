/**
 * ENTERPRISE CLINIC COMMAND CENTER UI CONCEPT
 * Preserves server.py /api/admin/* endpoints when backend is running,
 * AND provides a clearly labeled Interactive Sample Demo Mode for static deployments.
 */

(function () {
  'use strict';

  const AdminState = window.AdminState = {
    activeTab: 'overview',
    token: sessionStorage.getItem('clinic_admin_token') || '',
    demoMode: false,
    configStatus: null,
    overviewData: null,
    loading: false,
    error: ''
  };

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function getSessionDemoRequests() {
    try {
      return JSON.parse(sessionStorage.getItem('clinic_demo_requests') || '[]');
    } catch (e) {
      return [];
    }
  }

  function buildDemoOverview() {
    const demo = window.CLINIC_DATA.commandCenterDemo;
    const userReqs = getSessionDemoRequests().map(r => ({
      reference_code: r.referenceCode,
      full_name: r.fullName || 'Session Inquiry',
      email: r.email || '',
      phone: r.phone || '',
      treatment_name: r.treatmentName,
      preferred_date: r.preferredDate,
      preferred_window: r.preferredWindow,
      status: r.status || 'PENDING_CLINIC_CONFIRMATION'
    }));
    const baseReqs = demo.sampleAppointments.map(a => ({
      reference_code: a.ref,
      full_name: a.patient,
      email: a.email,
      phone: a.phone,
      treatment_name: a.treatment,
      preferred_date: a.date,
      preferred_window: a.window,
      status: a.status
    }));
    const allReqs = [...userReqs, ...baseReqs];
    const inquiries = demo.sampleInquiries.map(i => ({
      reference_code: i.ref,
      full_name: i.name,
      email: i.email,
      interest: i.interest,
      message: i.message,
      created_at: i.date,
      status: i.status
    }));
    return {
      isDemoSample: true,
      counts: {
        appointmentRequests: allReqs.length,
        contactInquiries: inquiries.length,
        aiAuditEvents: 4
      },
      appointmentRequests: allReqs,
      contactInquiries: inquiries,
      timeline: demo.sampleTimeline,
      configStatus: {
        aiProviderConfigured: false,
        calendarIntegrationConfigured: false,
        adminAuthConfigured: false,
        hipaaClaimed: false
      }
    };
  }

  window.renderAdminDashboard = function (container) {
    if (!container) return;

    async function loadConfigAndData() {
      AdminState.loading = true;
      AdminState.error = '';
      render();

      try {
        const cfgRes = await fetch('/api/admin/config-status');
        const contentType = cfgRes.headers.get('content-type') || '';
        if (!cfgRes.ok || !contentType.includes('application/json')) {
          throw new Error('Static deployment');
        }
        AdminState.configStatus = await cfgRes.json();

        if (AdminState.token) {
          const ovRes = await fetch('/api/admin/overview', {
            headers: { Authorization: `Bearer ${AdminState.token}` }
          });
          if (ovRes.status === 401) {
            AdminState.token = '';
            sessionStorage.removeItem('clinic_admin_token');
            AdminState.overviewData = null;
          } else if (ovRes.ok) {
            AdminState.overviewData = await ovRes.json();
          }
        }
      } catch (err) {
        AdminState.configStatus = { staticMode: true, adminAuthConfigured: false };
      } finally {
        AdminState.loading = false;
        render();
      }
    }

    function renderGateScreen() {
      const cfg = AdminState.configStatus || {};
      const authReady = !!cfg.adminAuthConfigured;

      container.innerHTML = `
        <section class="section section-obsidian" style="min-height:80vh; display:flex; align-items:center;">
          <div class="container" style="max-width:540px;">
            <div class="admin-card" style="padding:36px;">
              <span class="eyebrow">Operations Console</span>
              <h1 style="font-size:2rem; margin-bottom:10px;">Clinic Command Center</h1>
              <p style="font-size:0.9rem; margin-bottom:22px;">
                Sign in when connected to <code>server.py</code>, or launch the interactive frontend concept using clearly labeled sample data.
              </p>

              <div style="background:rgba(114,181,176,0.1); border:1px solid rgba(114,181,176,0.3); padding:14px 16px; border-radius:4px; margin-bottom:22px; font-size:0.84rem; color:#FAF8F4;">
                <strong>Frontend Concept Mode:</strong> Sample operations UI with zero real patient records or backend production connections.
                <div style="margin-top:12px;">
                  <button type="button" class="btn btn-teal btn-sm" onclick="window.enterAdminDemoMode()">
                    Launch Command Center Concept (Sample Data) &rarr;
                  </button>
                </div>
              </div>

              ${authReady ? `
                <form onsubmit="window.submitAdminLogin(event);" style="border-top:1px solid var(--hairline-light); padding-top:20px;">
                  ${AdminState.error ? `<div role="alert" style="color:#FCA5A5; font-size:0.84rem; margin-bottom:12px;">${escapeHtml(AdminState.error)}</div>` : ''}
                  <label for="admin-password-input" style="display:block; font-size:0.8rem; color:#A9B1BC; margin-bottom:6px;">Server Administrator Password</label>
                  <input type="password" id="admin-password-input" required placeholder="Enter server ADMIN_PASSWORD"
                         style="width:100%; padding:11px 14px; background:#121417; color:#FAF8F4; border:1px solid var(--hairline-light); border-radius:4px; margin-bottom:14px;" />
                  <button type="submit" class="btn btn-outline-light" style="width:100%;">Unlock SQLite Server Console</button>
                </form>
              ` : ''}

              <div style="margin-top:18px; text-align:center;">
                <a href="#home" style="font-size:0.84rem; color:#A9B1BC; text-decoration:underline;">&larr; Return to Public Website</a>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function render() {
      if (!AdminState.token && !AdminState.demoMode) {
        renderGateScreen();
        return;
      }

      const ov = AdminState.demoMode ? buildDemoOverview() : (AdminState.overviewData || buildDemoOverview());
      const isSample = !!ov.isDemoSample || AdminState.demoMode;

      container.innerHTML = `
        <div class="admin-shell">
          <aside class="admin-sidebar">
            <div>
              <span style="font-family:var(--font-mono); font-size:0.68rem; text-transform:uppercase; letter-spacing:0.1em; color:var(--teal-light); display:block;">Advance Dermatology</span>
              <strong style="font-family:var(--font-serif); font-size:1.35rem; color:#FAF8F4;">Command Center</strong>
              <span class="badge badge-demo" style="margin-top:8px; font-size:0.65rem;">
                ${isSample ? 'Sample Concept UI · No Real PHI' : 'SQLite Authenticated'}
              </span>
            </div>

            <nav style="display:flex; flex-direction:column; gap:6px; flex:1;" aria-label="Command Center Navigation">
              ${[
                { id: 'overview', label: 'Overview & Metrics' },
                { id: 'appointments', label: 'Appointment Queue' },
                { id: 'inquiries', label: 'Inquiry Overview' },
                { id: 'calendar', label: 'Weekly Clinic Calendar' },
                { id: 'categories', label: 'Service Categories' }
              ].map(tab => {
                const active = AdminState.activeTab === tab.id;
                return `
                  <button type="button" onclick="window.switchAdminTab('${tab.id}')"
                          style="text-align:left; padding:10px 12px; border-radius:4px; border:1px solid ${active ? 'var(--teal)' : 'transparent'}; background:${active ? 'rgba(27,94,90,0.28)' : 'transparent'}; color:#FAF8F4; font-size:0.86rem; cursor:pointer;">
                    ${tab.label}
                  </button>
                `;
              }).join('')}
            </nav>

            <div style="display:flex; flex-direction:column; gap:8px; border-top:1px solid var(--hairline-light); padding-top:16px;">
              <button type="button" onclick="window.adminLogout()" class="btn btn-sm btn-outline-light">Exit Console</button>
              <a href="#home" class="btn btn-sm btn-teal">&larr; Public Site</a>
            </div>
          </aside>

          <section class="admin-main">
            <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px; margin-bottom:26px; padding-bottom:18px; border-bottom:1px solid var(--hairline-light);">
              <div>
                <h1 style="color:#FAF8F4; font-size:2rem;">${isSample ? 'Operations Command Center (Sample Concept)' : 'Clinic Operations Console'}</h1>
                <p style="font-size:0.85rem; color:#A9B1BC;">
                  ${isSample ? 'Illustrative sample data demonstrating clinic workflow visualization. No production backend or real patient data is connected.' : 'Live SQLite records from server.py'}
                </p>
              </div>
              <button type="button" onclick="window.refreshAdminData()" class="btn btn-sm btn-outline-light">Refresh</button>
            </div>

            ${renderTabContent(ov, isSample)}
          </section>
        </div>
      `;
    }

    function renderTabContent(ov, isSample) {
      if (AdminState.activeTab === 'appointments') {
        return `
          <div class="admin-card">
            <h2 style="color:#FAF8F4; font-size:1.35rem; margin-bottom:14px;">Appointment Request Queue ${isSample ? '(Sample Data)' : ''}</h2>
            <table class="admin-table">
              <thead><tr><th>Ref</th><th>Patient</th><th>Service</th><th>Preferred Window</th><th>Status</th></tr></thead>
              <tbody>
                ${ov.appointmentRequests.map(r => `
                  <tr>
                    <td style="font-family:var(--font-mono); color:#72B5B0;">${escapeHtml(r.reference_code)}</td>
                    <td><strong>${escapeHtml(r.full_name)}</strong><br /><span style="font-size:0.75rem; color:#A9B1BC;">${escapeHtml(r.phone || '')}</span></td>
                    <td>${escapeHtml(r.treatment_name)}</td>
                    <td>${escapeHtml(r.preferred_date)}<br /><span style="font-size:0.76rem; color:#A9B1BC;">${escapeHtml(r.preferred_window)}</span></td>
                    <td>
                      ${isSample
                        ? `<span class="badge badge-demo">${escapeHtml(r.status.replace(/_/g, ' '))}</span>`
                        : `<select onchange="window.updateAppointmentStatus('${escapeHtml(r.reference_code)}', this.value)" style="background:#121417; color:#FAF8F4; border:1px solid var(--hairline-light); padding:4px 8px; border-radius:4px;">
                            ${['PENDING_CLINIC_CONFIRMATION', 'CLINIC_CONFIRMED', 'COMPLETED', 'CANCELLED'].map(s => `<option value="${s}" ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}
                          </select>`}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      if (AdminState.activeTab === 'inquiries') {
        return `
          <div class="admin-card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
              <h2 style="color:#FAF8F4; font-size:1.35rem;">Patient Communication &amp; Inquiry Overview ${isSample ? '(Sample)' : ''}</h2>
              <button type="button" onclick="window.exportInquiriesCsv()" class="btn btn-sm btn-outline-light">Export CSV</button>
            </div>
            <table class="admin-table">
              <thead><tr><th>Ref</th><th>Contact</th><th>Topic</th><th>Message</th><th>Received</th></tr></thead>
              <tbody>
                ${ov.contactInquiries.map(i => `
                  <tr>
                    <td style="font-family:var(--font-mono); color:#72B5B0;">${escapeHtml(i.reference_code)}</td>
                    <td><strong>${escapeHtml(i.full_name)}</strong><br /><span style="font-size:0.75rem; color:#A9B1BC;">${escapeHtml(i.email)}</span></td>
                    <td>${escapeHtml(i.interest)}</td>
                    <td style="max-width:300px; color:#D2D7DF;">${escapeHtml(i.message)}</td>
                    <td style="font-size:0.76rem; color:#A9B1BC;">${escapeHtml((i.created_at || '').slice(0, 16))}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        `;
      }

      if (AdminState.activeTab === 'calendar') {
        const hours = window.CLINIC_DATA.brand.hoursDetailed;
        const slots = [
          { day: 'Monday', hours: '8:30 AM – 12:00 PM', sampleItems: ['09:00 AM · Skin Exam (Sample)', '10:30 AM · Acne Consult (Sample)'] },
          { day: 'Tuesday', hours: '8:30 AM – 5:00 PM', sampleItems: ['09:15 AM · PicoSure® (Sample)', '02:00 PM · BOTOX® (Sample)'] },
          { day: 'Wednesday', hours: '8:30 AM – 5:00 PM', sampleItems: ['10:00 AM · SRT Review (Sample)', '03:15 PM · REGENLITE® (Sample)'] },
          { day: 'Thursday', hours: '8:30 AM – 5:00 PM', sampleItems: ['09:30 AM · Full-Body Check (Sample)', '02:15 PM · Vascular KTP (Sample)'] },
          { day: 'Friday', hours: '8:30 AM – 5:00 PM', sampleItems: ['10:15 AM · SculpSure® (Sample)', '01:30 PM · Eczema Follow-up (Sample)'] }
        ];
        return `
          <div class="admin-card">
            <h2 style="color:#FAF8F4; font-size:1.35rem; margin-bottom:6px;">Weekly Clinic Schedule Visualization (Sample Concept)</h2>
            <p style="font-size:0.84rem; color:#A9B1BC; margin-bottom:20px;">Reflects verified office hours (Mon 8:30–12, Tue–Fri 8:30–5, Sat–Sun Closed) with sample block layout.</p>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:12px;">
              ${slots.map(s => `
                <div style="background:#121417; border:1px solid var(--hairline-light); border-radius:4px; padding:14px;">
                  <strong style="display:block; color:#FAF8F4; font-size:0.95rem;">${s.day}</strong>
                  <span style="font-family:var(--font-mono); font-size:0.68rem; color:#72B5B0; display:block; margin-bottom:10px;">${s.hours}</span>
                  ${s.sampleItems.map(item => `
                    <div style="background:rgba(27,94,90,0.22); border-left:2px solid #72B5B0; padding:6px 8px; font-size:0.76rem; color:#D2D7DF; margin-bottom:6px;">${item}</div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (AdminState.activeTab === 'categories') {
        const depts = window.CLINIC_DATA.departments;
        return `
          <div class="cards-grid-2">
            ${depts.map(d => {
              const count = window.CLINIC_DATA.treatments.filter(t => t.dept === d.id).length;
              return `
                <div class="admin-card">
                  <span style="font-family:var(--font-mono); font-size:0.7rem; color:#72B5B0;">${d.num} · ${d.badge}</span>
                  <h3 style="color:#FAF8F4; font-size:1.45rem; margin:6px 0 8px;">${d.name}</h3>
                  <p style="font-size:0.85rem; color:#A9B1BC; margin-bottom:14px;">${d.desc}</p>
                  <div style="font-family:var(--font-mono); font-size:0.78rem; color:#FAF8F4;">${count} Verified Clinical Protocols</div>
                </div>
              `;
            }).join('')}
          </div>
        `;
      }

      const timeline = ov.timeline || window.CLINIC_DATA.commandCenterDemo.sampleTimeline;
      return `
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:16px; margin-bottom:24px;">
          <div class="admin-card">
            <span style="font-family:var(--font-mono); font-size:0.7rem; color:#A9B1BC; text-transform:uppercase;">Appointment Queue</span>
            <div style="font-family:var(--font-serif); font-size:2.3rem; color:#FAF8F4; margin:6px 0;">${ov.counts.appointmentRequests}</div>
            <span style="font-size:0.78rem; color:#72B5B0;">${isSample ? 'Sample Concept Count' : 'SQLite Records'}</span>
          </div>
          <div class="admin-card">
            <span style="font-family:var(--font-mono); font-size:0.7rem; color:#A9B1BC; text-transform:uppercase;">Inquiries</span>
            <div style="font-family:var(--font-serif); font-size:2.3rem; color:#FAF8F4; margin:6px 0;">${ov.counts.contactInquiries}</div>
            <span style="font-size:0.78rem; color:#A9B1BC;">Non-clinical desk inbox</span>
          </div>
          <div class="admin-card">
            <span style="font-family:var(--font-mono); font-size:0.7rem; color:#A9B1BC; text-transform:uppercase;">Verified Services</span>
            <div style="font-family:var(--font-serif); font-size:2.3rem; color:#FAF8F4; margin:6px 0;">${window.CLINIC_DATA.treatments.length}</div>
            <span style="font-size:0.78rem; color:#A9B1BC;">Across 4 clinical pillars</span>
          </div>
          <div class="admin-card">
            <span style="font-family:var(--font-mono); font-size:0.7rem; color:#A9B1BC; text-transform:uppercase;">Laser Platforms</span>
            <div style="font-family:var(--font-serif); font-size:2.3rem; color:#FAF8F4; margin:6px 0;">${window.CLINIC_DATA.technologies.length}</div>
            <span style="font-size:0.78rem; color:#A9B1BC;">PicoSure, REGENLITE, KTP, SculpSure, SRT</span>
          </div>
        </div>

        <div class="cards-grid-2">
          <div class="admin-card">
            <h3 style="color:#FAF8F4; font-size:1.3rem; margin-bottom:14px;">Activity Timeline ${isSample ? '(Sample)' : ''}</h3>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${timeline.map(t => `
                <div style="border-left:2px solid #72B5B0; padding-left:12px;">
                  <span style="font-family:var(--font-mono); font-size:0.72rem; color:#72B5B0;">${escapeHtml(t.time)}</span>
                  <div style="font-size:0.86rem; color:#D2D7DF;">${escapeHtml(t.event)}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="admin-card">
            <h3 style="color:#FAF8F4; font-size:1.3rem; margin-bottom:14px;">Recent Appointment Requests</h3>
            ${ov.appointmentRequests.slice(0, 3).map(r => `
              <div style="padding:10px 0; border-bottom:1px solid rgba(255,255,255,0.08); display:flex; justify-content:space-between; gap:10px;">
                <div>
                  <strong style="font-size:0.88rem;">${escapeHtml(r.full_name)}</strong>
                  <div style="font-size:0.78rem; color:#A9B1BC;">${escapeHtml(r.treatment_name)}</div>
                </div>
                <span style="font-family:var(--font-mono); font-size:0.74rem; color:#72B5B0;">${escapeHtml(r.preferred_date)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    window.enterAdminDemoMode = function () {
      AdminState.demoMode = true;
      render();
    };
    window.switchAdminTab = function (tabId) {
      AdminState.activeTab = tabId;
      render();
    };
    window.refreshAdminData = loadConfigAndData;

    window.submitAdminLogin = async function (e) {
      e.preventDefault();
      const input = document.getElementById('admin-password-input');
      const pw = input ? input.value : '';
      AdminState.error = '';
      try {
        const res = await fetch('/api/admin/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password: pw })
        });
        const data = await res.json();
        if (!res.ok || !data.token) {
          AdminState.error = data.message || data.error || 'Login failed.';
          render();
          return;
        }
        AdminState.token = data.token;
        AdminState.demoMode = false;
        sessionStorage.setItem('clinic_admin_token', data.token);
        await loadConfigAndData();
      } catch (err) {
        AdminState.error = 'Unable to reach server authentication endpoint.';
        render();
      }
    };

    window.adminLogout = async function () {
      if (AdminState.token) {
        try {
          await fetch('/api/admin/logout', {
            method: 'POST',
            headers: { Authorization: `Bearer ${AdminState.token}` }
          });
        } catch (e) {}
      }
      AdminState.token = '';
      AdminState.demoMode = false;
      AdminState.overviewData = null;
      sessionStorage.removeItem('clinic_admin_token');
      render();
    };

    window.updateAppointmentStatus = async function (referenceCode, newStatus) {
      try {
        const res = await fetch('/api/admin/appointments', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${AdminState.token}`
          },
          body: JSON.stringify({ referenceCode, status: newStatus })
        });
        if (res.ok) {
          window.showToast(`Updated ${referenceCode}`, 'success');
          await loadConfigAndData();
        }
      } catch (e) {}
    };

    window.exportInquiriesCsv = function () {
      const ov = AdminState.demoMode ? buildDemoOverview() : (AdminState.overviewData || buildDemoOverview());
      const list = ov.contactInquiries || [];
      let csv = 'Reference,Name,Email,Interest,Message,Received\n';
      list.forEach(i => {
        csv += `"${i.reference_code}","${(i.full_name || '').replace(/"/g, '""')}","${i.email}","${i.interest}","${(i.message || '').replace(/"/g, '""')}","${i.created_at}"\n`;
      });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', 'clinic_inquiries.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    };

    loadConfigAndData();
  };
})();
