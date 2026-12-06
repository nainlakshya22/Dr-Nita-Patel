/**
 * NITA AI — CLINIC INFORMATION ASSISTANT
 * Integrates with /api/ai-chat when configured, and provides a clearly disclosed
 * interactive demonstration backed exclusively by verified drpatellaser.com facts.
 * Strict Clinical Guardrails: Non-diagnostic, non-prescribing, emergency intercept.
 */

(function () {
  'use strict';

  const NitaState = window.NitaState = {
    isOpen: false,
    isSending: false,
    history: []
  };

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str == null ? '' : String(str);
    return div.innerHTML;
  }

  function normalizeVerifiedClinicText(text) {
    if (!text) return '';
    return String(text)
      .replace(/\(310\)\s*822-1200/g, '(310) 577-7544')
      .replace(/4640 Admiralty Way,\s*Suite\s*500/gi, '4560 Admiralty Way, Suite 101')
      .replace(/concierge@drpatellaser\.com/gi, 'info@drpatellaser.com');
  }

  function localClinicAssistantReply(query) {
    const q = query.toLowerCase();
    const brand = window.CLINIC_DATA.brand;

    // 1. Emergency Intercept
    if (/chest pain|can't breathe|cannot breathe|bleeding severely|anaphylaxis|emergency/.test(q)) {
      return {
        text: 'If you are experiencing acute severe symptoms, trouble breathing, chest pain, or uncontrolled bleeding, please dial 911 or go to the nearest emergency room immediately.',
        action: null
      };
    }

    // 2. Strict Non-Diagnostic / Non-Prescribing Guardrail
    if (/diagnose|what is this rash|is this cancer|melanoma on my|prescribe|dosage|medication for me|cure|guarantee/.test(q)) {
      return {
        text: 'I am an automated clinic information demonstration and cannot diagnose skin conditions, interpret symptoms, prescribe medication, or predict treatment outcomes. Please schedule an in-person clinical evaluation with Dr. Nita Patel, MD or call (310) 577-7544.',
        action: { text: 'Request Clinical Evaluation', href: '#booking' }
      };
    }

    // 3. Location, Hours, Contact
    if (/where|address|location|hours|open|phone|call|email|parking|directions/.test(q)) {
      return {
        text: `Advance Dermatology & Laser Medical Center is located at ${brand.addressLine1}, ${brand.addressLine2}.\n\nOffice Hours:\n• Monday: 8:30 AM – 12:00 PM\n• Tuesday – Friday: 8:30 AM – 5:00 PM\n• Saturday & Sunday: Closed\n\nPhone: ${brand.phone} · Email: ${brand.email}`,
        action: { text: 'View Location & Directions', href: '#location' }
      };
    }

    // 4. Doctor / Credentials / NP
    if (/doctor|nita|patel|education|ucla|board|credential|sarah|storniolo|who/.test(q)) {
      return {
        text: 'Dr. Nita Patel, MD is a Diplomate of the American Board of Dermatology, Fellow of the AAD and ASDS, and Member of ASLMS. She graduated Magna Cum Laude from UC Irvine (1987), earned her MD from the David Geffen School of Medicine at UCLA (1991), and completed dermatology residency at UCLA and VA West Los Angeles Medical Centers (1995). Sarah Storniolo, NP also practices at the clinic (appointments via 310-577-7544).',
        action: { text: 'Read Dr. Patel’s Profile', href: '#about-doctor' }
      };
    }

    // 5. Laser Services
    if (/laser|picosure|regenlite|ktp|aurora|sculpsure|hair removal|srt|radiation/.test(q)) {
      return {
        text: 'Verified laser and energy treatments at Advance Dermatology include Cynosure PicoSure® (Focus™ Lens Array), REGENLITE® non-ablative laser, Aurora KTP vascular laser, SculpSure® non-invasive body contouring (1060nm), Laser Hair Removal, and Image-Guided Superficial Radiotherapy (SRT) for select non-melanoma skin cancers.',
        action: { text: 'Explore Laser Dermatology', href: '#laser-treatments' }
      };
    }

    // 6. Cosmetic Services
    if (/botox|juvederm|filler|kybella|peel|cosmetic|wrinkle|age spot|melasma/.test(q)) {
      return {
        text: 'Cosmetic dermatology offerings include BOTOX® Cosmetic, JUVÉDERM® XC injectable gel, Kybella®, chemical peels, and treatments for wrinkles, age spots, melasma, and spider veins. Candidacy is reviewed in person during your consultation.',
        action: { text: 'View Cosmetic Dermatology', href: '#cosmetic-dermatology' }
      };
    }

    // 7. Medical & Skin Cancer
    if (/medical|acne|eczema|psoriasis|rosacea|skin cancer|mole|screening|dermtech|biopsy|rash/.test(q)) {
      return {
        text: 'Medical dermatology care covers skin cancer screenings, DermTech genomic testing, biopsies, acne, eczema, psoriasis, rosacea, actinic keratosis, moles, rashes, keloids, hyperhidrosis, and spider veins.',
        action: { text: 'View Medical Dermatology', href: '#medical-dermatology' }
      };
    }

    // 8. Preparation & Appointments
    if (/prep|prepare|before|bring|appointment|book|schedule/.test(q)) {
      return {
        text: 'For an appointment, bring photo ID, your insurance card (for medical visits), and a list of medications and skincare products. Before laser visits, avoid sun exposure and self-tanners for 2 weeks and pause active retinoids 5–7 days prior unless instructed otherwise. You can submit an inquiry online or call (310) 577-7544.',
        action: { text: 'Request Consultation', href: '#booking' }
      };
    }

    return {
      text: 'I can share general information about Advance Dermatology’s verified Medical, Cosmetic, and Laser services, Dr. Nita Patel’s credentials, Marina Del Rey office hours, patient preparation, and appointment requests. Note: This is an informational demonstration assistant, not a medical consultation.',
      action: { text: 'Explore All Services', href: '#services' }
    };
  }

  function injectNitaUI() {
    const btn = document.createElement('button');
    btn.id = 'nita-float-btn';
    btn.type = 'button';
    btn.className = 'nita-launcher';
    btn.setAttribute('aria-label', 'Open NITA AI Clinic Information Assistant');
    btn.innerHTML = `
      <span class="nita-status-dot" aria-hidden="true"></span>
      <span>NITA AI<span class="nita-launcher-suffix"> Concierge</span></span>
    `;
    btn.onclick = toggleNitaChat;
    document.body.appendChild(btn);

    const drawer = document.createElement('div');
    drawer.id = 'nita-modal';
    drawer.className = 'nita-drawer';
    drawer.setAttribute('role', 'dialog');
    drawer.setAttribute('aria-label', 'NITA AI Clinic Assistant');
    drawer.innerHTML = `
      <div class="nita-drawer-head">
        <div>
          <strong style="display:block; font-size:0.95rem; font-family:var(--font-serif); letter-spacing:0.02em;">NITA AI · Clinic Assistant</strong>
          <span style="font-family:var(--font-mono); font-size:0.65rem; color:#A9B1BC; text-transform:uppercase; letter-spacing:0.06em;">Informational Demo · Non-Diagnostic</span>
        </div>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" id="nita-reset-btn" style="background:rgba(255,255,255,0.1); border:1px solid rgba(255,255,255,0.2); color:#FAF8F4; font-size:0.72rem; padding:4px 10px; border-radius:4px; cursor:pointer;">Clear</button>
          <button type="button" id="nita-close-btn" aria-label="Close Assistant" style="background:none; border:none; color:#FAF8F4; font-size:1.4rem; line-height:1; cursor:pointer; padding:2px 6px;">&times;</button>
        </div>
      </div>

      <div class="nita-drawer-body" id="nita-chat-messages">
        <div class="nita-msg nita-msg-bot" id="nita-welcome-msg">
          <strong>Advance Dermatology Information Assistant</strong><br />
          Ask about verified clinic services, Dr. Nita Patel's background, preparation guidelines, or Marina Del Rey hours.
          <div class="nita-quick-pills">
            <button type="button" class="quick-pill" onclick="window.sendNitaQuestion('What laser treatments do you offer?')">Laser Platforms</button>
            <button type="button" class="quick-pill" onclick="window.sendNitaQuestion('Where are you located and what are your hours?')">Location &amp; Hours</button>
            <button type="button" class="quick-pill" onclick="window.sendNitaQuestion('How do I prepare for a skin exam or laser visit?')">Visit Prep</button>
            <button type="button" class="quick-pill" onclick="window.sendNitaQuestion('Tell me about Dr. Nita Patel')">Dr. Patel</button>
          </div>
        </div>
      </div>

      <div style="background:var(--bg-ice); padding:7px 14px; font-size:0.7rem; color:var(--ink-muted); border-top:1px solid var(--hairline); text-align:center;">
        Does not diagnose, prescribe, or replace a medical consultation. Call (310) 577-7544 for clinical care.
      </div>

      <div class="nita-drawer-foot">
        <label for="nita-chat-input" class="skip-to-content">Ask clinic question</label>
        <input type="text" id="nita-chat-input" class="form-input" maxlength="500" placeholder="Ask about services, hours, or prep..." style="padding:10px 12px;" />
        <button type="button" id="nita-send-btn" class="btn btn-primary btn-sm" aria-label="Send message">Send</button>
      </div>
    `;
    document.body.appendChild(drawer);

    document.getElementById('nita-close-btn').onclick = toggleNitaChat;
    document.getElementById('nita-reset-btn').onclick = resetNitaConversation;

    const input = document.getElementById('nita-chat-input');
    const sendBtn = document.getElementById('nita-send-btn');

    sendBtn.onclick = () => {
      if (input.value.trim() && !NitaState.isSending) {
        sendUserMessage(input.value.trim());
        input.value = '';
      }
    };
    input.onkeydown = (e) => {
      if (e.key === 'Enter' && input.value.trim() && !NitaState.isSending) {
        sendUserMessage(input.value.trim());
        input.value = '';
      }
    };
  }

  function toggleNitaChat() {
    const modal = document.getElementById('nita-modal');
    if (!modal) return;
    NitaState.isOpen = !NitaState.isOpen;
    modal.classList.toggle('open', NitaState.isOpen);
    window.dispatchEvent(new Event('scroll'));
    if (NitaState.isOpen) {
      const input = document.getElementById('nita-chat-input');
      if (input) input.focus();
    }
  }

  window.launchNitaAssistant = function (initialQuestion) {
    if (!NitaState.isOpen) toggleNitaChat();
    if (initialQuestion) {
      setTimeout(() => sendUserMessage(initialQuestion), 180);
    }
  };

  window.sendNitaQuestion = function (q) {
    if (!NitaState.isSending) sendUserMessage(q);
  };

  async function sendUserMessage(text) {
    const chatBody = document.getElementById('nita-chat-messages');
    const sendBtn = document.getElementById('nita-send-btn');
    if (!chatBody || NitaState.isSending) return;

    NitaState.isSending = true;
    if (sendBtn) sendBtn.disabled = true;

    const uMsg = document.createElement('div');
    uMsg.className = 'nita-msg nita-msg-user';
    uMsg.innerText = text;
    chatBody.appendChild(uMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
    NitaState.history.push({ sender: 'user', text });

    const typing = document.createElement('div');
    typing.className = 'nita-msg nita-msg-bot';
    typing.innerHTML = '<span style="font-size:0.8rem; color:var(--ink-muted);">Reviewing verified clinic information...</span>';
    chatBody.appendChild(typing);
    chatBody.scrollTop = chatBody.scrollHeight;

    let replyText = '';
    let action = null;
    let demoBadge = false;

    try {
      const resp = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: text, history: NitaState.history.slice(-6) })
      });
      const contentType = resp.headers.get('content-type') || '';
      if (!resp.ok || !contentType.includes('application/json')) {
        throw new Error('Static fallback');
      }
      const data = await resp.json();
      if (data.configured === false) {
        const local = localClinicAssistantReply(text);
        replyText = local.text;
        action = local.action;
        demoBadge = true;
      } else {
        replyText = normalizeVerifiedClinicText(data.response || '');
        action = data.action || null;
      }
    } catch (err) {
      const local = localClinicAssistantReply(text);
      replyText = local.text;
      action = local.action;
      demoBadge = true;
    }

    typing.remove();

    const bMsg = document.createElement('div');
    bMsg.className = 'nita-msg nita-msg-bot';
    bMsg.innerHTML = `
      ${demoBadge ? '<span style="display:block; font-family:var(--font-mono); font-size:0.65rem; text-transform:uppercase; color:var(--teal); margin-bottom:5px;">Interactive Demo · Verified Clinic Info</span>' : ''}
      <div>${escapeHtml(replyText).replace(/\n/g, '<br />')}</div>
      ${action ? `
        <div style="margin-top:10px;">
          <a href="${action.href}" class="btn btn-sm btn-primary" onclick="document.getElementById('nita-modal').classList.remove('open'); NitaState.isOpen=false;">
            ${escapeHtml(action.text)} &rarr;
          </a>
        </div>
      ` : ''}
    `;
    chatBody.appendChild(bMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
    NitaState.history.push({ sender: 'nita', text: replyText });

    NitaState.isSending = false;
    if (sendBtn) sendBtn.disabled = false;
  }

  function resetNitaConversation() {
    NitaState.history = [];
    const chatBody = document.getElementById('nita-chat-messages');
    const welcome = document.getElementById('nita-welcome-msg');
    if (chatBody && welcome) {
      const clone = welcome.cloneNode(true);
      chatBody.innerHTML = '';
      chatBody.appendChild(clone);
    }
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && NitaState.isOpen) {
      toggleNitaChat();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectNitaUI);
  } else {
    injectNitaUI();
  }
})();
