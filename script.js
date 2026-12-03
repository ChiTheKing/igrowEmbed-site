(function () {
  "use strict";

  const STEP_DETAILS = {
    scan: "Scan: The handheld AS7263 NIR sensor array reads internal fruit spectra non-destructively in seconds without cutting the fruit.",
    analyze: "Analyze: ESP32 edge processing and machine learning models trained on NIR spectral signatures evaluate Brix sugar and internal maturity.",
    decide: "Decide: Proprietary AI delivers an instant \"Harvest or Wait\" recommendation calibrated for Mangoes, Avocados, and Citrus."
  };

  const partnerBtn = document.getElementById("partner-btn");
  const learnMoreBtn = document.getElementById("learn-more-btn");
  const solutionSection = document.getElementById("solution");
  const modalBackdrop = document.getElementById("partner-modal");
  const modalDialog = modalBackdrop?.querySelector(".modal-dialog");
  const modalCloseBtn = modalBackdrop?.querySelector(".modal-close");
  const modalCancelBtn = modalBackdrop?.querySelector(".modal-cancel");
  const modalDoneBtn = modalBackdrop?.querySelector(".modal-done");
  const partnerForm = document.getElementById("partner-form");
  const formError = document.getElementById("form-error");
  const formSuccess = document.getElementById("form-success");
  const formSuccessText = document.getElementById("form-success-text");
  const copyInquiryBtn = document.getElementById("copy-inquiry-btn");
  const nameInput = document.getElementById("partner-name");
  const stepDetailBox = document.getElementById("process-step-detail");
  const stepDetailText = document.getElementById("process-step-detail-text");
  const stepTriggers = document.querySelectorAll(".step-trigger");
  const diagramPins = document.querySelectorAll(".diagram-pin");
  let activeStep = null;
  let lastFocusedElement = null;
  let lastInquirySummary = "";

  function selectProcessStep(step) {
    if (!stepDetailBox || !stepDetailText || !STEP_DETAILS[step]) return;
    const isDeselecting = activeStep === step;
    activeStep = isDeselecting ? null : step;

    stepTriggers.forEach((btn) => {
      const matches = !isDeselecting && btn.getAttribute("data-step") === step;
      btn.setAttribute("aria-expanded", String(matches));
    });

    diagramPins.forEach((pin) => {
      const matches = !isDeselecting && pin.getAttribute("data-step") === step;
      pin.classList.toggle("is-active", matches);
    });

    if (isDeselecting) {
      stepDetailBox.hidden = true;
      stepDetailText.textContent = "";
    } else {
      stepDetailText.textContent = STEP_DETAILS[step];
      stepDetailBox.hidden = false;
    }
  }

  stepTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = btn.getAttribute("data-step");
      if (step) selectProcessStep(step);
    });
  });

  diagramPins.forEach((pin) => {
    pin.addEventListener("click", () => {
      const step = pin.getAttribute("data-step");
      if (step) selectProcessStep(step);
    });
  });

  function getFocusableElements() {
    if (!modalDialog) return [];
    return Array.from(
      modalDialog.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      )
    ).filter((el) => !el.closest("[hidden]"));
  }

  function openModal() {
    if (!modalBackdrop) return;
    lastFocusedElement = document.activeElement;
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    if (formError) formError.hidden = true;
    if (partnerForm) partnerForm.hidden = false;
    if (formSuccess) formSuccess.hidden = true;
    window.setTimeout(() => {
      nameInput?.focus();
    }, 20);
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  partnerBtn?.addEventListener("click", openModal);
  modalCloseBtn?.addEventListener("click", closeModal);
  modalCancelBtn?.addEventListener("click", closeModal);
  modalDoneBtn?.addEventListener("click", closeModal);

  modalBackdrop?.addEventListener("click", (event) => {
    if (event.target === modalBackdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!modalBackdrop || modalBackdrop.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    if (event.key === "Tab") {
      const focusable = getFocusableElements();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  learnMoreBtn?.addEventListener("click", (event) => {
    if (!solutionSection) return;
    event.preventDefault();
    solutionSection.scrollIntoView({ behavior: "smooth", block: "start" });
    solutionSection.classList.remove("is-highlighted");
    void solutionSection.offsetWidth;
    solutionSection.classList.add("is-highlighted");
  });

  partnerForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!partnerForm || !formError || !formSuccess || !formSuccessText) return;

    const formData = new FormData(partnerForm);
    const name = String(formData.get("name") || "").trim();
    const org = String(formData.get("organization") || "").trim();
    const interest = String(formData.get("interest") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !email || !message) {
      formError.textContent = "Please complete your name, email address, and message.";
      formError.hidden = false;
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValid) {
      formError.textContent = "Please enter a valid email address.";
      formError.hidden = false;
      return;
    }

    formError.hidden = true;
    const orgLabel = org ? ` (${org})` : "";
    lastInquirySummary = [
      `Name: ${name}`,
      org ? `Organization: ${org}` : null,
      `Interest: ${interest}`,
      `Email: ${email}`,
      `Message: ${message}`
    ]
      .filter(Boolean)
      .join("\n");

    formSuccessText.textContent =
      `Thank you, ${name}${orgLabel}. Your ${interest} inquiry is ready for the iGrowEmbed team (Chibueze & Livinus). Copy the details below or call +2348155030898 / +2347015346434 directly.`;

    if (copyInquiryBtn) {
      copyInquiryBtn.textContent = "Copy Inquiry";
    }
    partnerForm.hidden = true;
    formSuccess.hidden = false;
    partnerForm.reset();
    modalDoneBtn?.focus();
  });

  copyInquiryBtn?.addEventListener("click", async () => {
    if (!lastInquirySummary || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(lastInquirySummary);
      copyInquiryBtn.textContent = "Copied";
    } catch {
      copyInquiryBtn.textContent = "Copy unavailable";
    }
  });
})();
