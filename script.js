(() => {
  "use strict";

  const config = window.A_CREATIVES_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  $("year").textContent = new Date().getFullYear();

  // Draw each problem-to-solution arrow when it scrolls into view
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("seen");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll(".switch").forEach((row) => observer.observe(row));
  }

  // Enquiry form
  const form = $("enquiryForm");
  const button = form.querySelector("button");
  const feedback = $("formFeedback");
  const entryIds = Object.entries(config.googleFormEntryIds || {});
  const formReady = Boolean(config.googleFormAction) && entryIds.length > 0 && entryIds.every(([, id]) => id);

  const fallbackText = config.businessEmail
    ? `Please email us at ${config.businessEmail}.`
    : "Please try again later.";

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!formReady) {
      feedback.textContent = `Online enquiries aren't available yet. ${fallbackText}`;
      return;
    }

    const data = new FormData(form);
    const payload = new URLSearchParams();
    entryIds.forEach(([field, id]) => payload.append(id, data.get(field).trim()));

    button.disabled = true;
    feedback.textContent = "Sending…";

    try {
      // Google Forms blocks reading the response, so only network errors are detectable
      await fetch(config.googleFormAction, { method: "POST", mode: "no-cors", body: payload });
      form.reset();
      feedback.textContent = "Thank you. Your enquiry has been received and we will get back to you within one working day.";
    } catch {
      feedback.textContent = `We couldn't send your enquiry. ${fallbackText}`;
    } finally {
      button.disabled = false;
    }
  });
})();
