/**
 * Contact form → MedicalAPI.sendContactForm() (POST /api/contact).
 */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form");
  if (!form || !window.MedicalAPI) return;

  var feedback = document.getElementById("contact-form-message");
  var submitBtn = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var nameEl = form.elements.namedItem("name");
    var emailEl = form.elements.namedItem("email");
    var messageEl = form.elements.namedItem("message");

    var payload = {
      name: String(nameEl instanceof HTMLInputElement ? nameEl.value : "").trim(),
      email: String(emailEl instanceof HTMLInputElement ? emailEl.value : "").trim(),
      message: String(messageEl instanceof HTMLTextAreaElement ? messageEl.value : "").trim(),
    };

    if (feedback) {
      feedback.textContent = "";
      feedback.className = "contact-form__feedback";
      feedback.hidden = true;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
      await MedicalAPI.sendContactForm(payload);
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = "Thanks — your message was sent. We’ll reply soon.";
        feedback.classList.add("contact-form__feedback--success");
      }
      form.reset();
    } catch (err) {
      console.error(err);
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again or call the clinic.";
        feedback.classList.add("contact-form__feedback--error");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
});
