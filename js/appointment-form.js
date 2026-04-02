/**
 * Appointment form → MedicalAPI.sendAppointment() (POST /api/appointment).
 */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("appointment-form");
  if (!form || !window.MedicalAPI) return;

  var feedback = document.getElementById("appointment-form-message");
  var submitBtn = form.querySelector('button[type="submit"]');
  var dateInput = form.querySelector("#appointment-date");

  if (dateInput) {
    dateInput.min = new Date().toISOString().slice(0, 10);
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var nameEl = form.elements.namedItem("name");
    var phoneEl = form.elements.namedItem("phone");
    var dateEl = form.elements.namedItem("date");
    var serviceEl = form.elements.namedItem("service");

    var payload = {
      name: String(nameEl instanceof HTMLInputElement ? nameEl.value : "").trim(),
      phone: String(phoneEl instanceof HTMLInputElement ? phoneEl.value : "").trim(),
      date: String(dateEl instanceof HTMLInputElement ? dateEl.value : ""),
      service: String(serviceEl instanceof HTMLSelectElement ? serviceEl.value : ""),
    };

    if (feedback) {
      feedback.textContent = "";
      feedback.className = "appointment-form__feedback";
      feedback.hidden = true;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
      await MedicalAPI.sendAppointment(payload);
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent =
          "Thank you — we received your request and will contact you to confirm.";
        feedback.classList.add("appointment-form__feedback--success");
      }
      form.reset();
      if (dateInput) {
        dateInput.min = new Date().toISOString().slice(0, 10);
      }
    } catch (err) {
      console.error(err);
      if (feedback) {
        feedback.hidden = false;
        feedback.textContent =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again or call the clinic.";
        feedback.classList.add("appointment-form__feedback--error");
      }
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
  });
});
