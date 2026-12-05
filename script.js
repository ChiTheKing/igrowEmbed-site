(function () {
  "use strict";

  /*
   * Contact Configuration
   * Leave recipientEmail blank until an official company email is configured,
   * or set formEndpoint (e.g. a Formspree endpoint) to enable direct POST submission.
   */
  const CONTACT_CONFIG = {
    recipientEmail: "",
    formEndpoint: "",
    whatsappNumber: "2348155030898"
  };

  /* Verified subsystem specifications for the Flagship Technology Explorer */
  const SUBSYSTEMS = {
    illumination: {
      tag: "SUBSYSTEM 01 · OPTICAL ILLUMINATION",
      title: "12V, 5W Tungsten-Halogen Illumination",
      desc: "Provides controlled, broadband near-infrared illumination into the watermelon surface so reflected light originates from consistent internal optical interaction rather than variable ambient light.",
      specs: [
        "<strong>Source:</strong> 12V, 5W tungsten-halogen bulb",
        "<strong>Measurement Mode:</strong> Internal reflected-light arrangement",
        "<strong>Purpose:</strong> Controlled spectral excitation across NIR wavelengths"
      ],
      activePaths: ["path-illumination"]
    },
    sensor: {
      tag: "SUBSYSTEM 02 · NEAR-INFRARED SENSING",
      title: "AS7263 Six-Channel NIR Spectral Sensor",
      desc: "Captures internal reflected near-infrared light across six discrete wavelength bands to quantify spectral reflectance characteristics inside the fruit without cutting it.",
      specs: [
        "<strong>Sensor IC:</strong> AS7263 6-channel NIR spectral sensor",
        "<strong>Spectral Bands:</strong> 610 nm, 680 nm, 730 nm, 760 nm, 810 nm, 860 nm",
        "<strong>Sampling Method:</strong> Non-destructive internal reflected-light capture"
      ],
      activePaths: ["path-reflection", "path-bus"]
    },
    controller: {
      tag: "SUBSYSTEM 03 · EMBEDDED CORE",
      title: "ESP32 Microcontroller & C++ Firmware",
      desc: "Coordinates illumination timing, AS7263 register acquisition, local user interface updates, and wireless communication through custom C++ embedded firmware.",
      specs: [
        "<strong>Controller:</strong> ESP32 microcontroller",
        "<strong>Firmware Language:</strong> C++ embedded firmware",
        "<strong>Connectivity:</strong> Integrated Wi-Fi and Bluetooth capabilities"
      ],
      activePaths: ["path-bus", "path-io", "path-ai"]
    },
    interface: {
      tag: "SUBSYSTEM 04 · DEVICE INTERFACE & COMMS",
      title: "LCD Readout & Wireless Connectivity",
      desc: "Presents measurement state and sensor feedback directly on the handheld LCD interface while providing Wi-Fi and Bluetooth pathways for connected data workflows.",
      specs: [
        "<strong>Local Display:</strong> LCD-based user interface",
        "<strong>Wireless Links:</strong> Wi-Fi and Bluetooth via ESP32",
        "<strong>Field Role:</strong> Immediate on-device readout and data relay"
      ],
      activePaths: ["path-io"]
    },
    interpretation: {
      tag: "SUBSYSTEM 05 · AI-ASSISTED INTERPRETATION",
      title: "Gemini API & Reference Brix Workflow",
      desc: "Supports interpretation of new spectral measurements by referencing previously recorded watermelon sensor readings and their paired Brix measurements via Gemini API integration (prototype workflow, not a trained ML model).",
      specs: [
        "<strong>Integration:</strong> Gemini API interpretation workflow",
        "<strong>Reference Basis:</strong> Previously measured watermelon readings & Brix samples",
        "<strong>Stage:</strong> Prototype evaluation — ongoing calibration & validation"
      ],
      activePaths: ["path-ai"]
    }
  };

  document.documentElement.classList.add("js-ready");

  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const navLinks = document.querySelectorAll('.desktop-nav a[href^="#"]');
  const mobileLinks = document.querySelectorAll('.mobile-nav-links a[href^="#"]');

  /* Header Scroll State & Active Section Tracking */
  const trackedSections = Array.from(navLinks)
    .map((link) => {
      const id = link.getAttribute("href")?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateHeaderState() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    const scrollMarker = window.scrollY + 140;
    let currentId = "";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= scrollMarker) {
        currentId = sec.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href")?.slice(1);
      link.classList.toggle("is-active", Boolean(currentId) && targetId === currentId);
    });
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* Mobile Drawer Menu */
  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !open;
  }

  mobileToggle?.addEventListener("click", () => {
    const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileToggle?.getAttribute("aria-expanded") === "true") {
      setMobileMenu(false);
      mobileToggle.focus();
    }
  });

  /* Scroll-Triggered Reveals (with scroll & hash fallback so no section stays hidden) */
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function revealVisibleOrPassed() {
    const thresholdY = window.innerHeight * 1.1;
    revealItems.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        el.classList.add("is-visible");
      }
    });
  }

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 80px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
    revealVisibleOrPassed();
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    window.addEventListener("hashchange", () => {
      window.setTimeout(revealVisibleOrPassed, 150);
    });
  }

  /* Interactive Flagship Hardware Architecture Explorer */
  const subsystemTabs = document.querySelectorAll(".subsystem-tab");
  const schematicNodes = document.querySelectorAll(".schematic-node");
  const signalPaths = document.querySelectorAll(".signal-path");
  const subTag = document.getElementById("sub-tag");
  const subTitle = document.getElementById("sub-title");
  const subDesc = document.getElementById("sub-desc");
  const subSpecs = document.getElementById("sub-specs");

  function selectSubsystem(key) {
    const data = SUBSYSTEMS[key];
    if (!data || !subTag || !subTitle || !subDesc || !subSpecs) return;

    subsystemTabs.forEach((tab) => {
      const active = tab.getAttribute("data-subsystem") === key;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    schematicNodes.forEach((node) => {
      const active = node.getAttribute("data-subsystem") === key;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-pressed", String(active));
    });

    signalPaths.forEach((path) => {
      const highlighted = data.activePaths.includes(path.id);
      path.style.stroke = highlighted ? "#B8D96A" : "#A7B8A2";
      path.style.strokeWidth = highlighted ? "2.6" : "1.8";
      path.style.opacity = highlighted ? "1" : "0.45";
    });

    subTag.textContent = data.tag;
    subTitle.textContent = data.title;
    subDesc.textContent = data.desc;
    subSpecs.innerHTML = data.specs.map((item) => `<li>${item}</li>`).join("");
  }

  subsystemTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-subsystem");
      if (key) selectSubsystem(key);
    });
  });

  schematicNodes.forEach((node) => {
    node.addEventListener("click", () => {
      const key = node.getAttribute("data-subsystem");
      if (key) selectSubsystem(key);
    });
    node.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const key = node.getAttribute("data-subsystem");
        if (key) selectSubsystem(key);
      }
    });
  });

  selectSubsystem("illumination");

  /* Contact Form: Validation, Transparent Config Handling & Real Email/WhatsApp/Copy Dispatch */
  const contactForm = document.getElementById("contact-form");
  const contactError = document.getElementById("contact-error");
  const contactPrepared = document.getElementById("contact-prepared");
  const preparedSummaryNote = document.getElementById("prepared-summary-note");
  const preparedPreview = document.getElementById("prepared-preview");
  const mailtoDispatch = document.getElementById("mailto-dispatch");
  const whatsappDispatch = document.getElementById("whatsapp-dispatch");
  const copyEnquiryBtn = document.getElementById("copy-enquiry-btn");
  const editEnquiryBtn = document.getElementById("edit-enquiry-btn");
  const yearEl = document.getElementById("current-year");
  let formattedEnquiryText = "";

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!contactForm || !contactError || !contactPrepared || !preparedPreview || !preparedSummaryNote) return;

    const formData = new FormData(contactForm);
    const fullName = String(formData.get("fullName") || "").trim();
    const organisation = String(formData.get("organisation") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const enquiryType = String(formData.get("enquiryType") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!fullName || !email || !message) {
      contactError.textContent = "Please complete your full name, email address, and message.";
      contactError.hidden = false;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      contactError.textContent = "Please provide a valid email address.";
      contactError.hidden = false;
      return;
    }

    contactError.hidden = true;

    const subject = `[iGrowEmbed] ${enquiryType} — ${fullName}${organisation ? ` (${organisation})` : ""}`;
    formattedEnquiryText = [
      `Nature of Enquiry: ${enquiryType}`,
      `Full Name: ${fullName}`,
      `Organisation: ${organisation || "Not specified"}`,
      `Reply Email: ${email}`,
      "",
      "Message:",
      message
    ].join("\n");

    if (CONTACT_CONFIG.formEndpoint) {
      try {
        const res = await fetch(CONTACT_CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ fullName, organisation, email, enquiryType, message })
        });
        if (!res.ok) throw new Error("Endpoint rejected submission");
        preparedSummaryNote.textContent =
          "Your enquiry was submitted successfully. You can also keep a copy or reach the founding team directly by phone.";
      } catch {
        preparedSummaryNote.textContent =
          "Direct server submission failed. Use the email app, WhatsApp, or copy options below to ensure your message reaches the team.";
      }
    } else if (CONTACT_CONFIG.recipientEmail) {
      preparedSummaryNote.textContent =
        `Prepared for ${CONTACT_CONFIG.recipientEmail}. Click "Open in Email App" below to send directly from your email client.`;
    } else {
      preparedSummaryNote.textContent =
        "No backend form endpoint or verified public recipient email is currently configured on this static site, so your message was not sent automatically. Use Open in Email App, Send via WhatsApp, or Copy Message below.";
    }

    if (mailtoDispatch) {
      const recipient = CONTACT_CONFIG.recipientEmail || "";
      mailtoDispatch.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(formattedEnquiryText)}`;
    }

    if (whatsappDispatch) {
      whatsappDispatch.href = `https://wa.me/${CONTACT_CONFIG.whatsappNumber}?text=${encodeURIComponent(formattedEnquiryText)}`;
    }

    preparedPreview.textContent = formattedEnquiryText;
    if (copyEnquiryBtn) copyEnquiryBtn.textContent = "Copy Message";
    contactForm.hidden = true;
    contactPrepared.hidden = false;
    mailtoDispatch?.focus();
  });

  copyEnquiryBtn?.addEventListener("click", async () => {
    if (!formattedEnquiryText || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formattedEnquiryText);
      copyEnquiryBtn.textContent = "Copied";
    } catch {
      copyEnquiryBtn.textContent = "Copy unavailable";
    }
  });

  editEnquiryBtn?.addEventListener("click", () => {
    if (!contactForm || !contactPrepared) return;
    contactPrepared.hidden = true;
    contactForm.hidden = false;
    document.getElementById("full-name")?.focus();
  });
})();
