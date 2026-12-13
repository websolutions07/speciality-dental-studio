// Speciality Dental Studio (Legacy of Dr. Falguni's Dental Clinic) — Shared Site Engine

const SDS_WHATSAPP_NUMBER = '919076455535';

function buildSDSWhatsAppUrl({ name = '', phone = '', branch = '', doctor = '', service = '', datetime = '', notes = '' } = {}) {
  const lines = [
    'Hello Speciality Dental Studio!',
    'I would like to book an appointment.'
  ];
  if (name) lines.push(`Name: ${name}`);
  if (phone) lines.push(`Phone: ${phone}`);
  if (branch) lines.push(`Preferred Branch: ${branch}`);
  if (doctor) lines.push(`Preferred Doctor: ${doctor}`);
  if (service) lines.push(`Service: ${service}`);
  if (datetime) lines.push(`Preferred Date/Time: ${datetime}`);
  if (notes) lines.push(`Notes: ${notes}`);
  return `https://wa.me/${SDS_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Subtle Sticky Navbar on Scroll */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 20) nav.classList.add('is-solid');
      else nav.classList.remove('is-solid');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Hero Background Slideshow (Automated Smooth Crossfade, No Buttons) */
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentHeroSlide = 0;
    setInterval(() => {
      heroSlides[currentHeroSlide].classList.remove('is-active');
      currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
      heroSlides[currentHeroSlide].classList.add('is-active');
    }, 5500);
  }

  /* 3. Our Story: Scroll-Driven Horizontal Card Conveyor */
  const storyContainer = document.getElementById('story-scroll-container');
  const storyTrack = document.getElementById('story-carousel-track');
  const storyFill = document.getElementById('story-progress-fill');

  if (storyContainer && storyTrack) {
    const navOffset = 68;
    const stickyEl = storyContainer.querySelector('.story-sticky-container');
    const viewportEl = storyTrack.parentElement || document.documentElement;
    const cards = storyTrack.querySelectorAll('.stat-card');
    const lastCard = cards.length ? cards[cards.length - 1] : null;
    let currentX = 0;
    let maxScrollX = 0;

    const measure = () => {
      if (window.innerWidth <= 900) {
        storyContainer.style.height = '';
        if (stickyEl) stickyEl.style.height = '';
        maxScrollX = 0;
        currentX = 0;
        return;
      }
      if (stickyEl) stickyEl.style.height = '';
      const stickyH = stickyEl ? stickyEl.offsetHeight : (window.innerHeight - navOffset);
      const rightPad = parseFloat(window.getComputedStyle(storyTrack).paddingRight) || 24;
      const trackScrollWidth = lastCard
        ? (lastCard.offsetLeft + lastCard.offsetWidth + rightPad)
        : storyTrack.scrollWidth;
      const containerWidth = (viewportEl && viewportEl.clientWidth)
        ? viewportEl.clientWidth
        : document.documentElement.clientWidth;

      maxScrollX = Math.max(0, trackScrollWidth - containerWidth);
      storyContainer.style.height = `${stickyH + maxScrollX}px`;
      currentX = Math.max(0, Math.min(maxScrollX, currentX));
    };

    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(storyTrack);
      ro.observe(viewportEl);
      if (lastCard) ro.observe(lastCard);
      if (stickyEl) ro.observe(stickyEl);
    }
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    const onStoryScroll = () => {
      if (window.innerWidth <= 900 || maxScrollX === 0) {
        storyTrack.style.transform = 'none';
        requestAnimationFrame(onStoryScroll);
        return;
      }

      const rect = storyContainer.getBoundingClientRect();
      const scrolled = navOffset - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / maxScrollX));
      const targetX = progress * maxScrollX;

      currentX += (targetX - currentX) * 0.25;
      if (Math.abs(targetX - currentX) < 0.5) currentX = targetX;
      currentX = Math.max(0, Math.min(maxScrollX, currentX));

      storyTrack.style.transform = `translateX(${-currentX}px)`;
      if (storyFill) {
        storyFill.style.width = `${progress * 100}%`;
      }

      requestAnimationFrame(onStoryScroll);
    };

    requestAnimationFrame(onStoryScroll);
  }

  /* 4. Mobile Navigation Drawer */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');

  const openDrawer = () => {
    mobileDrawer?.classList.add('is-open');
    mobileOverlay?.classList.add('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    mobileDrawer?.classList.remove('is-open');
    mobileOverlay?.classList.remove('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  const toggleDrawer = () => {
    if (mobileDrawer?.classList.contains('is-open')) closeDrawer();
    else openDrawer();
  };

  mobileToggle?.addEventListener('click', toggleDrawer);
  mobileClose?.addEventListener('click', closeDrawer);
  mobileOverlay?.addEventListener('click', closeDrawer);
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* 6. Quick Callback / WhatsApp Booking Form Submission (Hero Card) */
  document.querySelectorAll('.booking-card form:not(#contact-appointment-form)').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[type="text"]');
      const phoneInput = form.querySelector('input[type="tel"]');
      const branchSelect = form.querySelector('select[name="branch"]');
      const doctorSelect = form.querySelector('select[name="doctor"]');

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const branch = branchSelect ? branchSelect.options[branchSelect.selectedIndex].text : 'S.V. Road Branch (Dr. Falguni\'s Dental Clinic)';
      const doctor = doctorSelect ? doctorSelect.options[doctorSelect.selectedIndex].text : 'Any Available Specialist';

      if (!name || !phone) {
        alert('Please enter your name and phone number.');
        return;
      }

      const waUrl = buildSDSWhatsAppUrl({ name, phone, branch, doctor });
      window.open(waUrl, '_blank', 'noopener');

      form.innerHTML = `
        <div style="text-align:center;padding:12px 6px;">
          <div style="width:44px;height:44px;border-radius:50%;background:#e0f7f3;color:#0d9488;display:inline-flex;align-items:center;justify-content:center;margin-bottom:10px">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h4 style="font-size:17px;color:#0e1e3e;margin-bottom:6px">WhatsApp Booking Ready!</h4>
          <p style="font-size:13px;color:#475569;margin-bottom:12px">Thank you, <strong>${name}</strong>. Your request for <strong>${branch}</strong> with <strong>${doctor}</strong> is ready to send on WhatsApp.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn--solid-block" style="display:inline-block;text-decoration:none;text-align:center">Open WhatsApp (+91 90764 55535)</a>
        </div>
      `;
    });
  });

  /* 7. Multi-Service & Multi-Doctor Tab Engine (Hash-aware) */
  const detailTabBtns = document.querySelectorAll('.detail-tab-btn');
  const detailPanes = document.querySelectorAll('.detail-pane');

  if (detailTabBtns.length && detailPanes.length) {
    const activateTab = (targetId, updateHistory = true) => {
      if (!targetId) return false;
      const cleanId = targetId.startsWith('#') ? targetId : `#${targetId}`;
      const targetPane = document.querySelector(cleanId);
      const targetBtn = document.querySelector(`.detail-tab-btn[data-target="${cleanId}"]`);

      if (targetPane && targetBtn) {
        detailTabBtns.forEach((btn) => {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-selected', 'false');
        });
        detailPanes.forEach((pane) => pane.classList.remove('is-active'));

        targetBtn.classList.add('is-active');
        targetBtn.setAttribute('aria-selected', 'true');
        targetPane.classList.add('is-active');

        if (updateHistory && window.location.hash !== cleanId) {
          history.replaceState(null, '', cleanId);
        }
        return true;
      }
      return false;
    };

    detailTabBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        activateTab(targetId);
      });
    });

    if (window.location.hash) {
      activateTab(window.location.hash, false);
    }

    window.addEventListener('hashchange', () => {
      if (window.location.hash) {
        activateTab(window.location.hash, false);
      }
    });
  }

  /* 8. Interactive Services Treatment Guide Widget (services.html) */
  const estimatorBtns = document.querySelectorAll('.estimator-opt-btn');
  const estimatorData = {
    'implants': {
      title: 'Dental Implants & Full-Arch Rehabilitation',
      doctor: 'Dr. Meet Shah (Implantologist) & Dr. Falguni Shah',
      cost: 'Custom Plan',
      duration: '1 – 2 Clinical Visits',
      anesthesia: 'Painless Local Numbing',
      longevity: 'Long-Term Durability',
      coverage: 'S.V. Road & Sai Baba Nagar',
      financing: 'Transparent Estimate on Consult',
      serviceName: 'Dental Implants',
      doctorName: 'Dr. Meet Shah'
    },
    'orthodontics': {
      title: 'Braces & Clear Aligners (Orthodontics)',
      doctor: 'Dr. Raajvi Sawla Shah (Orthodontist & Smile Design Specialist)',
      cost: 'Custom Plan',
      duration: '6 – 18 Months',
      anesthesia: 'Completely Non-Invasive',
      longevity: 'Lasting Alignment with Retainer',
      coverage: 'S.V. Road & Sai Baba Nagar',
      financing: 'Flexible Staged Payments',
      serviceName: 'Braces & Clear Aligners (Orthodontics)',
      doctorName: 'Dr. Raajvi Sawla Shah'
    },
    'rct': {
      title: 'Painless Root Canal Treatment (RCT)',
      doctor: 'Dr. Meet Shah (Dental Surgeon & Implantologist)',
      cost: 'Single-Sitting',
      duration: '45 – 60 Minutes',
      anesthesia: '100% Pain-Free Numbing',
      longevity: 'Preserves Natural Tooth',
      coverage: 'S.V. Road & Sai Baba Nagar',
      financing: 'Same-Day Relief Available',
      serviceName: 'Painless Root Canal Treatment (RCT)',
      doctorName: 'Dr. Meet Shah'
    },
    'digital': {
      title: 'Single-Day & Digital Dentistry',
      doctor: 'Dr. Meet Shah & Dr. Falguni Shah',
      cost: 'Same-Day Care',
      duration: '1 Precision Visit',
      anesthesia: 'Gentle Comfort Protocols',
      longevity: 'Digital CAD/CAM Precision',
      coverage: 'S.V. Road & Sai Baba Nagar',
      financing: '3D Intraoral Scanning Included',
      serviceName: 'Single-Day & Digital Dentistry',
      doctorName: 'Dr. Meet Shah'
    },
    'smilelab': {
      title: 'Smile Design & Cosmetic Dentistry ("Smile Lab")',
      doctor: 'Dr. Raajvi Sawla Shah (Orthodontist & Smile Design Specialist)',
      cost: 'Bespoke Design',
      duration: '1 – 2 Precision Visits',
      anesthesia: 'Minimally Invasive / Pain-Free',
      longevity: '15 – 20+ Years Aesthetics',
      coverage: 'S.V. Road & Sai Baba Nagar',
      financing: 'Digital Smile Preview Included',
      serviceName: 'Smile Design & Cosmetic Dentistry (Smile Lab)',
      doctorName: 'Dr. Raajvi Sawla Shah'
    }
  };

  estimatorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estimatorBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const key = btn.getAttribute('data-treatment');
      const d = estimatorData[key];
      if (d) {
        const titleEl = document.getElementById('est-title');
        const docEl = document.getElementById('est-doc');
        const costEl = document.getElementById('est-cost');
        const durEl = document.getElementById('est-dur');
        const anesEl = document.getElementById('est-anes');
        const longEl = document.getElementById('est-long');
        const covEl = document.getElementById('est-cov');
        const finEl = document.getElementById('est-fin');
        const estBookBtn = document.getElementById('est-book-btn');

        if (titleEl) titleEl.textContent = d.title;
        if (docEl) docEl.textContent = `Led by ${d.doctor}`;
        if (costEl) costEl.textContent = d.cost;
        if (durEl) durEl.textContent = d.duration;
        if (anesEl) anesEl.textContent = d.anesthesia;
        if (longEl) longEl.textContent = d.longevity;
        if (covEl) covEl.textContent = d.coverage;
        if (finEl) finEl.textContent = d.financing;
        if (estBookBtn) {
          estBookBtn.href = buildSDSWhatsAppUrl({ service: d.serviceName, doctor: d.doctorName });
          estBookBtn.setAttribute('target', '_blank');
          estBookBtn.setAttribute('rel', 'noopener');
        }
      }
    });
  });

  /* 9. Interactive Before & After Drag Slider (Dynamic Resizing & Preset Buttons) */
  const baContainer = document.getElementById('ba-container');
  const baBefore = document.getElementById('ba-before');
  const baHandle = document.getElementById('ba-handle');

  if (baContainer && baBefore && baHandle) {
    let isDragging = false;

    const syncBaDimensions = () => {
      const w = baContainer.offsetWidth;
      const h = baContainer.offsetHeight;
      const beforeImg = baBefore.querySelector('img');
      if (beforeImg) {
        beforeImg.style.width = `${w}px`;
        beforeImg.style.height = `${h}px`;
      }
    };
    syncBaDimensions();
    window.addEventListener('resize', syncBaDimensions);

    const updateSlider = (clientX) => {
      const rect = baContainer.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      const percent = (x / rect.width) * 100;
      baBefore.style.width = `${percent}%`;
      baHandle.style.left = `${percent}%`;
    };

    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) updateSlider(e.clientX);
    });

    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches[0]) updateSlider(e.touches[0].clientX);
    }, { passive: true });

    const presetBtns = document.querySelectorAll('.ba-preset-btn');
    const setPercent = (percent) => {
      percent = Math.max(0, Math.min(100, percent));
      baBefore.style.transition = 'width 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      baHandle.style.transition = 'left 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      baBefore.style.width = `${percent}%`;
      baHandle.style.left = `${percent}%`;
      setTimeout(() => {
        baBefore.style.transition = 'none';
        baHandle.style.transition = 'none';
      }, 420);
    };

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseFloat(btn.getAttribute('data-preset') || '50');
        setPercent(val);
      });
    });
  }

  /* 10. URL Parameter Autofill for Booking Form (contact.html) */
  const urlParams = new URLSearchParams(window.location.search);
  const doctorParam = urlParams.get('doctor');
  const serviceParam = urlParams.get('service');
  const branchParam = urlParams.get('branch');

  if (branchParam) {
    const branchSelect = document.getElementById('book-branch');
    if (branchSelect) {
      for (let i = 0; i < branchSelect.options.length; i++) {
        const opt = branchSelect.options[i];
        if (opt.value === branchParam || opt.value.toLowerCase().includes(branchParam.toLowerCase())) {
          branchSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  if (doctorParam) {
    const docSelect = document.getElementById('book-doctor');
    if (docSelect) {
      for (let i = 0; i < docSelect.options.length; i++) {
        const opt = docSelect.options[i];
        if (opt.value === doctorParam || opt.value.toLowerCase().includes(doctorParam.toLowerCase())) {
          docSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  if (serviceParam) {
    const svcSelect = document.getElementById('book-service');
    if (svcSelect) {
      for (let i = 0; i < svcSelect.options.length; i++) {
        const opt = svcSelect.options[i];
        if (opt.value === serviceParam || opt.value.toLowerCase().includes(serviceParam.toLowerCase())) {
          svcSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  /* 11. Appointment Booking Form Submission with WhatsApp Integration (contact.html) */
  const bookingForm = document.getElementById('contact-appointment-form');
  const bookingSuccessMsg = document.getElementById('booking-success-message');
  if (bookingForm && bookingSuccessMsg) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name')?.value.trim() || 'Patient';
      const phone = document.getElementById('book-phone')?.value.trim() || '';
      const branchEl = document.getElementById('book-branch');
      const branchText = branchEl ? branchEl.options[branchEl.selectedIndex].text : 'S.V. Road Branch (Dr. Falguni\'s Dental Clinic)';
      const serviceEl = document.getElementById('book-service');
      const serviceText = serviceEl ? serviceEl.options[serviceEl.selectedIndex].text : 'Dental Consultation';
      const doctorEl = document.getElementById('book-doctor');
      const doctorText = doctorEl ? doctorEl.options[doctorEl.selectedIndex].text : 'Any Available Specialist';
      const datetimeVal = document.getElementById('book-datetime')?.value || '';
      const notes = document.getElementById('book-notes')?.value.trim() || '';

      let dateStr = 'First Available Priority Slot';
      if (datetimeVal) {
        try {
          const d = new Date(datetimeVal);
          dateStr = d.toLocaleString('en-IN', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
        } catch (err) {
          dateStr = datetimeVal;
        }
      }

      const waUrl = buildSDSWhatsAppUrl({
        name,
        phone,
        branch: branchText,
        doctor: doctorText,
        service: serviceText,
        datetime: dateStr,
        notes
      });

      const submitBtn = document.getElementById('book-submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Opening WhatsApp Booking...';
      }

      window.open(waUrl, '_blank', 'noopener');

      setTimeout(() => {
        bookingForm.style.display = 'none';
        bookingSuccessMsg.style.display = 'block';
        bookingSuccessMsg.innerHTML = `
          <div style="width:64px;height:64px;border-radius:50%;background:#ccfbf1;color:#0d9488;display:inline-flex;align-items:center;justify-content:center;margin-bottom:18px;box-shadow:0 8px 20px rgba(13,148,136,0.25)">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <div style="margin-bottom:8px">
            <span style="background:#e0f7f3;color:#0d9488;font-weight:700;padding:4px 14px;border-radius:999px;font-size:12px;display:inline-block">WHATSAPP BOOKING PREPARED</span>
          </div>
          <h3 style="font-size:26px;color:#0e1e3e;margin:0 0 8px">Appointment Details Ready, ${name}!</h3>
          <p style="font-size:15px;color:#475569;max-width:540px;margin:0 auto 24px;line-height:1.6">
            Send your pre-filled WhatsApp message to <strong>+91 90764 55535</strong> for instant confirmation, or call our alternate booking lines: <strong>+91 93260 89088</strong> / <strong>+91 88287 40678</strong>.
          </p>

          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;max-width:520px;margin:0 auto 24px;text-align:left;font-size:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,0.04)">
            <div style="display:flex;justify-content:space-between;gap:12px"><span>Clinic Branch:</span><strong style="color:#0e1e3e;text-align:right">${branchText}</strong></div>
            <div style="display:flex;justify-content:space-between;gap:12px"><span>Preferred Doctor:</span><strong style="color:#0e1e3e;text-align:right">${doctorText}</strong></div>
            <div style="display:flex;justify-content:space-between;gap:12px"><span>Selected Service:</span><strong style="color:#0d9488;text-align:right">${serviceText}</strong></div>
            <div style="display:flex;justify-content:space-between;gap:12px"><span>Requested Time:</span><strong style="color:#0e1e3e;text-align:right">${dateStr}</strong></div>
            <div style="display:flex;justify-content:space-between;gap:12px"><span>Reference ID:</span><strong style="color:#0e1e3e">#SDS-${Math.floor(100000 + Math.random() * 900000)}</strong></div>
          </div>

          <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap">
            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn--navy btn--sm">Send via WhatsApp &rarr;</a>
            <button type="button" id="book-another-btn" class="btn btn--white btn--sm" style="border:1px solid #cbd5e1">Book Another Visit</button>
          </div>
        `;

        document.getElementById('book-another-btn')?.addEventListener('click', () => {
          bookingForm.reset();
          bookingForm.style.display = 'flex';
          bookingSuccessMsg.style.display = 'none';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Book via WhatsApp <span class="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>`;
          }
        });
      }, 350);
    });
  }

  /* 12. Live Clinic Operating Hours Status Pill */
  const statusPill = document.getElementById('clinic-live-status-pill');
  if (statusPill) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentMins = hour * 60 + minute;

    const isOpenDay = day >= 1 && day <= 6; // Mon - Sat
    const openMins = 10 * 60; // 10:00 AM
    const closeMins = 21 * 60; // 9:00 PM

    if (isOpenDay && currentMins >= openMins && currentMins < closeMins) {
      statusPill.innerHTML = `🟢 Open Now &bull; Closes 9:00 PM`;
      statusPill.style.background = '#dcfce7';
      statusPill.style.color = '#15803d';
    } else {
      const nextOpenStr = day === 0 ? 'Monday 10:00 AM' : (currentMins < openMins ? 'Today 10:00 AM' : (day === 6 ? 'Monday 10:00 AM' : 'Tomorrow 10:00 AM'));
      statusPill.innerHTML = `🟡 By Appointment &bull; Opens ${nextOpenStr}`;
      statusPill.style.background = '#fef3c7';
      statusPill.style.color = '#b45309';
    }
  }

  /* 13. Reading Progress Bar for Clinical Guides (blog-details.html) */
  const progressBar = document.getElementById('reading-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
      }
    }, { passive: true });
  }

});
