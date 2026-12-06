/**
 * ADVANCE DERMATOLOGY & LASER MEDICAL CENTER
 * 5-STEP LUXURY APPOINTMENT REQUEST WIZARD
 * Preserves /api/booking/availability & /api/appointments when backend is present,
 * with honest frontend demonstration fallback for static hosting.
 */

(function () {
  'use strict';

  function getDefaultDate() {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    if (d.getDay() === 6) d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  }

  const BookingState = window.BookingState = {
    step: 1, // 1: Category, 2: Contact Info, 3: Preferred Timing, 4: Review, 5: Confirmation State
    category: 'medical',
    treatmentId: 'skin-cancer',
    patientStatus: 'New Patient',
    provider: 'Dr. Nita Patel, MD',
    selectedDate: getDefaultDate(),
    preferredWindow: 'Tuesday–Friday Morning (8:30 AM – 12:00 PM)',
    availabilityInfo: null,
    availabilityLoading: false,
    fullName: '',
    email: '',
    phone: '',
    notes: '',
    isSubmitting: false,
    errorMessage: '',
    submittedRequest: null
  };

  function saveDemoSessionRequest(req) {
    try {
      const existing = JSON.parse(sessionStorage.getItem('clinic_demo_requests') || '[]');
      existing.unshift(req);
      sessionStorage.setItem('clinic_demo_requests', JSON.stringify(existing.slice(0, 10)));
    } catch (e) {}
  }

  window.renderBookingWizard = function (container, prefilledTreatmentId) {
    if (!container) return;

    if (prefilledTreatmentId) {
      const matched = window.CLINIC_DATA.treatments.find(t => t.id === prefilledTreatmentId);
      if (matched) {
        BookingState.treatmentId = matched.id;
        BookingState.category = matched.dept === 'skin-health' ? 'medical' : matched.dept;
        BookingState.step = 1;
      }
    }

    async function loadAvailability(dateStr) {
      BookingState.availabilityLoading = true;
      render();
      try {
        const res = await fetch(`/api/booking/availability?date=${encodeURIComponent(dateStr)}`);
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Static environment');
        }
        const data = await res.json();
        BookingState.availabilityInfo = data;
      } catch (err) {
        BookingState.availabilityInfo = {
          connected: false,
          mode: 'FRONTEND_REQUEST_CONCEPT',
          windows: [
            'Monday Morning (8:30 AM – 12:00 PM)',
            'Tuesday–Friday Morning (8:30 AM – 12:00 PM)',
            'Tuesday–Friday Afternoon (1:00 PM – 5:00 PM)'
          ],
          notice: 'Frontend Request Preview: Live clinic calendar availability is managed by our Marina Del Rey desk at (310) 577-7544 or drpatellaser.com.'
        };
      } finally {
        BookingState.availabilityLoading = false;
        render();
      }
    }

    function render() {
      const steps = ['1. Service', '2. Contact', '3. Timing', '4. Review', '5. Status'];
      container.innerHTML = `
        <section class="subpage-hero">
          <div class="container">
            <span class="eyebrow">Appointment Request</span>
            <h1>Request a Consultation</h1>
            <p>Submit a non-sensitive appointment inquiry for review by Dr. Nita Patel's Marina Del Rey scheduling team, or call <a href="tel:+13105777544" style="text-decoration:underline; color:var(--teal);">(310) 577-7544</a> directly.</p>
          </div>
        </section>

        <section class="section section-ivory">
          <div class="container">
            <div class="booking-shell">
              <div class="booking-head-strip">
                <span><strong>Advance Dermatology &amp; Laser Medical Center</strong> &middot; 4560 Admiralty Way, Suite 101</span>
                <span class="badge badge-teal">Mon 8:30–12 &middot; Tue–Fri 8:30–5</span>
              </div>

              <div class="booking-steps-bar" role="tablist" aria-label="Booking Progress">
                ${steps.map((label, idx) => {
                  const num = idx + 1;
                  const cls = BookingState.step === num ? 'active' : BookingState.step > num ? 'completed' : '';
                  return `<div class="booking-step-tab ${cls}" aria-current="${BookingState.step === num ? 'step' : 'false'}">${label}</div>`;
                }).join('')}
              </div>

              <div class="booking-body">
                ${BookingState.errorMessage ? `
                  <div role="alert" style="background:var(--status-danger-bg); border:1px solid #FECACA; color:var(--status-danger); padding:12px 16px; border-radius:4px; margin-bottom:20px; font-size:0.88rem;">
                    ${BookingState.errorMessage}
                  </div>
                ` : ''}
                ${renderStepContent()}
              </div>
            </div>
          </div>
        </section>
      `;
    }

    function renderStepContent() {
      const data = window.CLINIC_DATA;
      const depts = data.departments.filter(d => d.id !== 'skin-health');
      const availableTreatments = data.treatments.filter(t => t.dept === BookingState.category);
      if (!availableTreatments.some(t => t.id === BookingState.treatmentId) && availableTreatments.length > 0) {
        BookingState.treatmentId = availableTreatments[0].id;
      }

      if (BookingState.step === 1) {
        return `
          <div>
            <h2 style="font-size:1.85rem; margin-bottom:8px;">Choose Service Category</h2>
            <p style="font-size:0.94rem; color:var(--ink-muted); margin-bottom:24px;">Select the clinical department and consultation focus you wish to inquire about.</p>

            <div class="cards-grid-3" style="gap:14px; margin-bottom:24px;">
              ${depts.map(d => `
                <button type="button" class="choice-tile ${BookingState.category === d.id ? 'selected' : ''}"
                        onclick="BookingState.category='${d.id}'; BookingState.errorMessage=''; window.updateBookingStep();">
                  <span style="font-family:var(--font-mono); font-size:0.68rem; color:var(--teal); text-transform:uppercase;">${d.num} · ${d.badge}</span>
                  <strong style="display:block; font-size:1.05rem; margin:6px 0; color:var(--ink-obsidian);">${d.name}</strong>
                  <span style="display:block; font-size:0.82rem; color:var(--ink-muted); line-height:1.5;">${d.desc}</span>
                </button>
              `).join('')}
            </div>

            <div class="form-field">
              <label for="booking-treatment-select" class="form-label">Specific Consultation Focus</label>
              <select id="booking-treatment-select" class="form-select" onchange="BookingState.treatmentId=this.value;">
                ${availableTreatments.map(t => `<option value="${t.id}" ${t.id === BookingState.treatmentId ? 'selected' : ''}>${t.title}</option>`).join('')}
              </select>
            </div>

            <div class="cards-grid-2">
              <div class="form-field">
                <label for="booking-patient-type" class="form-label">Patient Status</label>
                <select id="booking-patient-type" class="form-select" onchange="BookingState.patientStatus=this.value;">
                  <option value="New Patient" ${BookingState.patientStatus === 'New Patient' ? 'selected' : ''}>New Patient</option>
                  <option value="Established Patient" ${BookingState.patientStatus === 'Established Patient' ? 'selected' : ''}>Established Patient</option>
                </select>
              </div>
              <div class="form-field">
                <label for="booking-provider-select" class="form-label">Preferred Clinician</label>
                <select id="booking-provider-select" class="form-select" onchange="BookingState.provider=this.value;">
                  <option value="Dr. Nita Patel, MD" ${BookingState.provider === 'Dr. Nita Patel, MD' ? 'selected' : ''}>Dr. Nita Patel, MD</option>
                  <option value="Sarah Storniolo, NP (Phone Scheduling: 310-577-7544)" ${BookingState.provider.includes('Sarah') ? 'selected' : ''}>Sarah Storniolo, NP (Schedule via 310-577-7544)</option>
                </select>
              </div>
            </div>

            <div style="display:flex; justify-content:flex-end; margin-top:14px;">
              <button type="button" class="btn btn-primary btn-lg" onclick="BookingState.step=2; BookingState.errorMessage=''; window.updateBookingStep();">
                Enter Contact Information &rarr;
              </button>
            </div>
          </div>
        `;
      }

      if (BookingState.step === 2) {
        return `
          <div>
            <h2 style="font-size:1.85rem; margin-bottom:8px;">Contact Information</h2>
            <p style="font-size:0.94rem; color:var(--ink-muted); margin-bottom:24px;">Provide only basic contact details. Please do not submit sensitive medical records or diagnostic details online.</p>

            <div class="cards-grid-2">
              <div class="form-field">
                <label for="p-name" class="form-label">Full Name *</label>
                <input type="text" id="p-name" class="form-input" placeholder="Your Full Name" value="${BookingState.fullName}"
                       oninput="BookingState.fullName=this.value;" />
              </div>
              <div class="form-field">
                <label for="p-email" class="form-label">Email Address *</label>
                <input type="email" id="p-email" class="form-input" placeholder="name@example.com" value="${BookingState.email}"
                       oninput="BookingState.email=this.value;" />
              </div>
            </div>

            <div class="form-field">
              <label for="p-phone" class="form-label">Telephone Number *</label>
              <input type="tel" id="p-phone" class="form-input" placeholder="(310) 555-0199" value="${BookingState.phone}"
                     oninput="BookingState.phone=this.value;" />
            </div>

            <div class="form-field">
              <label for="p-notes" class="form-label">Non-Medical Scheduling Note (Optional)</label>
              <textarea id="p-notes" class="form-textarea" rows="2" maxlength="360"
                        placeholder="Example: Prefer Tuesday mornings or callback after 2:00 PM (do not include medical history)"
                        oninput="BookingState.notes=this.value;">${BookingState.notes}</textarea>
            </div>

            <div style="display:flex; justify-content:space-between; gap:12px; margin-top:20px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" onclick="BookingState.step=1; BookingState.errorMessage=''; window.updateBookingStep();">&larr; Back</button>
              <button type="button" class="btn btn-primary btn-lg" onclick="window.validateBookingContact();">Select Preferred Timing &rarr;</button>
            </div>
          </div>
        `;
      }

      if (BookingState.step === 3) {
        const av = BookingState.availabilityInfo;
        const isLive = av && av.connected && Array.isArray(av.slots) && av.slots.length > 0;
        const options = isLive
          ? av.slots
          : (av && Array.isArray(av.windows) ? av.windows : [
              'Monday Morning (8:30 AM – 12:00 PM)',
              'Tuesday–Friday Morning (8:30 AM – 12:00 PM)',
              'Tuesday–Friday Afternoon (1:00 PM – 5:00 PM)'
            ]);

        return `
          <div>
            <h2 style="font-size:1.85rem; margin-bottom:8px;">Preferred Appointment Timing</h2>
            <p style="font-size:0.94rem; color:var(--ink-muted); margin-bottom:18px;">Office Hours (PT): Monday 8:30 AM – 12:00 PM · Tuesday–Friday 8:30 AM – 5:00 PM · Closed Weekends.</p>

            <div style="background:var(--bg-ice); border:1px solid var(--hairline); padding:12px 16px; border-radius:4px; font-size:0.83rem; color:var(--ink-graphite); margin-bottom:22px;">
              ${BookingState.availabilityLoading ? 'Checking scheduling adapter...' : (av && av.notice ? av.notice : 'Select your preferred date and time window. Our office confirms exact appointment times.')}
            </div>

            <div class="form-field" style="max-width:340px;">
              <label for="booking-date-picker" class="form-label">Preferred Date *</label>
              <input type="date" id="booking-date-picker" class="form-input" value="${BookingState.selectedDate}"
                     min="${new Date().toISOString().split('T')[0]}"
                     onchange="window.onBookingDateChange(this.value);" />
            </div>

            <div class="form-field">
              <span class="form-label">${isLive ? 'Available Clinic Times' : 'Preferred Consultation Window'}</span>
              <div class="cards-grid-3" style="gap:10px;">
                ${options.map(opt => `
                  <button type="button" class="choice-tile ${BookingState.preferredWindow === opt ? 'selected' : ''}"
                          style="padding:14px;"
                          onclick="BookingState.preferredWindow='${opt}'; window.updateBookingStep();">
                    <span style="font-size:0.86rem; font-weight:500; color:var(--ink-obsidian);">${opt}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; gap:12px; margin-top:22px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" onclick="BookingState.step=2; BookingState.errorMessage=''; window.updateBookingStep();">&larr; Back</button>
              <button type="button" class="btn btn-primary btn-lg" onclick="BookingState.step=4; BookingState.errorMessage=''; window.updateBookingStep();">Review Inquiry &rarr;</button>
            </div>
          </div>
        `;
      }

      if (BookingState.step === 4) {
        const t = data.treatments.find(item => item.id === BookingState.treatmentId) || data.treatments[0];
        return `
          <div>
            <h2 style="font-size:1.85rem; margin-bottom:8px;">Review Inquiry Details</h2>
            <p style="font-size:0.94rem; color:var(--ink-muted); margin-bottom:22px;">Confirm your request summary prior to submission.</p>

            <div style="background:var(--bg-ivory); border:1px solid var(--hairline); border-radius:6px; padding:22px; margin-bottom:22px;">
              <div class="cards-grid-2" style="gap:14px; font-size:0.9rem;">
                <div><span class="credential-stat-label">Consultation Focus</span><strong>${t.title}</strong></div>
                <div><span class="credential-stat-label">Clinician &amp; Status</span><strong>${BookingState.provider} (${BookingState.patientStatus})</strong></div>
                <div><span class="credential-stat-label">Preferred Date</span><strong>${BookingState.selectedDate}</strong></div>
                <div><span class="credential-stat-label">Preferred Window</span><strong>${BookingState.preferredWindow}</strong></div>
                <div><span class="credential-stat-label">Full Name</span><strong>${BookingState.fullName}</strong></div>
                <div><span class="credential-stat-label">Contact</span><strong>${BookingState.email} &middot; ${BookingState.phone}</strong></div>
              </div>
            </div>

            <p style="font-size:0.8rem; color:var(--ink-muted); margin-bottom:22px;">
              Note: Submitting this form records an appointment inquiry. Appointments are only finalized once verified by our Marina Del Rey staff or via the clinic's live scheduler.
            </p>

            <div style="display:flex; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <button type="button" class="btn btn-outline" onclick="BookingState.step=3; BookingState.errorMessage=''; window.updateBookingStep();">&larr; Edit Timing</button>
              <button type="button" class="btn btn-primary btn-lg" ${BookingState.isSubmitting ? 'disabled' : ''} onclick="window.submitAppointmentRequest();">
                ${BookingState.isSubmitting ? 'Recording Inquiry...' : 'Submit Appointment Inquiry &rarr;'}
              </button>
            </div>
          </div>
        `;
      }

      const req = BookingState.submittedRequest;
      return `
        <div style="text-align:center; padding:12px 0;">
          <span class="badge badge-teal" style="margin-bottom:14px;">
            ${req.demoMode ? 'Frontend Inquiry Preview · Pending Clinic Confirmation' : 'Inquiry Recorded · Pending Clinic Confirmation'}
          </span>
          <h2 style="font-size:2.2rem; margin-bottom:12px;">Appointment Inquiry Received</h2>
          <p style="color:var(--ink-muted); max-width:56ch; margin:0 auto 26px; font-size:0.96rem;">
            ${req.demoMode
              ? 'This frontend demonstration has recorded your request locally in this browser session. No live EHR booking was transmitted. To schedule an actual appointment, please call (310) 577-7544 or visit drpatellaser.com.'
              : 'Your request has been saved to our clinic scheduling queue. Your appointment is not confirmed until Dr. Nita Patel\'s office verifies availability and contacts you.'}
          </p>

          <div style="background:var(--bg-ivory); border:1px solid var(--hairline); border-radius:6px; padding:24px; max-width:540px; margin:0 auto 28px; text-align:left;">
            <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--hairline); padding-bottom:12px; margin-bottom:14px;">
              <span class="credential-stat-label" style="margin:0;">Reference Code</span>
              <strong style="font-family:var(--font-mono); font-size:0.98rem;">${req.referenceCode}</strong>
            </div>
            <div style="display:flex; flex-direction:column; gap:8px; font-size:0.9rem;">
              <div><strong>Status:</strong> Pending Office Confirmation</div>
              <div><strong>Consultation:</strong> ${req.treatmentName}</div>
              <div><strong>Requested Timing:</strong> ${req.preferredDate} &middot; ${req.preferredWindow}</div>
              <div><strong>Clinic Phone:</strong> <a href="tel:+13105777544" style="color:var(--teal); text-decoration:underline;">(310) 577-7544</a></div>
            </div>
          </div>

          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <a href="#patient-portal" class="btn btn-teal">View in Patient Portal Concept</a>
            <button type="button" class="btn btn-outline" onclick="BookingState.step=1; BookingState.submittedRequest=null; window.updateBookingStep();">Submit Another Inquiry</button>
          </div>
        </div>
      `;
    }

    window.updateBookingStep = function () { render(); };

    window.onBookingDateChange = function (dateVal) {
      BookingState.selectedDate = dateVal;
      loadAvailability(dateVal);
    };

    window.validateBookingContact = function () {
      const name = BookingState.fullName.trim();
      const email = BookingState.email.trim();
      const phoneDigits = BookingState.phone.replace(/\D/g, '');

      if (name.length < 2) {
        BookingState.errorMessage = 'Please enter your full name (at least 2 characters).';
        render();
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        BookingState.errorMessage = 'Please enter a valid email address.';
        render();
        return;
      }
      if (phoneDigits.length < 10) {
        BookingState.errorMessage = 'Please enter a valid 10-digit telephone number.';
        render();
        return;
      }
      BookingState.errorMessage = '';
      BookingState.step = 3;
      loadAvailability(BookingState.selectedDate);
    };

    window.submitAppointmentRequest = async function () {
      if (BookingState.isSubmitting) return;
      BookingState.isSubmitting = true;
      BookingState.errorMessage = '';
      render();

      const treatment = window.CLINIC_DATA.treatments.find(t => t.id === BookingState.treatmentId) || window.CLINIC_DATA.treatments[0];
      const dept = window.CLINIC_DATA.departments.find(d => d.id === BookingState.category);

      const payload = {
        category: dept ? dept.name : BookingState.category,
        treatmentName: treatment.title,
        provider: BookingState.provider,
        selectedDate: BookingState.selectedDate,
        preferredWindow: BookingState.preferredWindow,
        fullName: BookingState.fullName.trim(),
        email: BookingState.email.trim(),
        phone: BookingState.phone.trim(),
        notes: BookingState.notes.trim()
      };

      try {
        const res = await fetch('/api/appointments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          throw new Error('Static environment');
        }
        const data = await res.json();
        if (!data.success) {
          BookingState.errorMessage = data.error || 'Unable to submit appointment request.';
        } else {
          BookingState.submittedRequest = { ...data.request, demoMode: false };
          saveDemoSessionRequest(BookingState.submittedRequest);
          BookingState.step = 5;
          window.showToast(`Inquiry ${data.request.referenceCode} recorded`, 'success');
        }
      } catch (err) {
        const refCode = 'DEMO-' + String(Math.floor(1000 + Math.random() * 9000));
        const localReq = {
          referenceCode: refCode,
          status: 'PENDING_CLINIC_CONFIRMATION',
          treatmentName: payload.treatmentName,
          preferredDate: payload.selectedDate,
          preferredWindow: payload.preferredWindow,
          fullName: payload.fullName,
          email: payload.email,
          phone: payload.phone,
          demoMode: true
        };
        saveDemoSessionRequest(localReq);
        BookingState.submittedRequest = localReq;
        BookingState.step = 5;
        window.showToast(`Preview inquiry ${refCode} recorded`, 'info');
      } finally {
        BookingState.isSubmitting = false;
        render();
      }
    };

    render();
  };
})();
