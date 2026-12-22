document.getElementById("year").textContent = new Date().getFullYear();

const settings = window.A_CREATIVES_CONFIG || {};
const emailButton = document.getElementById("emailButton");
if (settings.businessEmail) {
  emailButton.href = `mailto:${settings.businessEmail}`;
} else {
  emailButton.addEventListener("click", (event) => {
    event.preventDefault();
    alert("The A Creatives business email will be connected before launch.");
  });
}

const enquiryForm = document.getElementById("enquiryForm");
const feedback = document.getElementById("enquiryFeedback");
enquiryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(enquiryForm).entries());
  if (settings.googleFormAction && settings.googleFormEntryIds) {
    const payload = new URLSearchParams();
    Object.entries(settings.googleFormEntryIds).forEach(([field, entryId]) => {
      if (data[field] && entryId) payload.append(entryId, data[field]);
    });
    try {
      await fetch(settings.googleFormAction, { method: "POST", mode: "no-cors", body: payload });
      feedback.textContent = "Thank you. Your enquiry has been submitted.";
      enquiryForm.reset();
    } catch {
      feedback.textContent = "We couldn't submit your enquiry. Please use the Email Us option.";
    }
  } else {
    feedback.textContent = "The enquiry form is designed and ready. It will accept submissions after the Google Form connection is added.";
  }
});

document.getElementById("consultForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const notice = document.getElementById("calendarNotice");
  const schedule = settings.calendarAppointmentUrl;
  if (schedule) {
    window.open(schedule, "_blank", "noopener,noreferrer");
  } else {
    notice.hidden = false;
  }
});
