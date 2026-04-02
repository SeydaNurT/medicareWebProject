/**
 * Renders the doctors section from data supplied by MedicalAPI.fetchDoctors().
 */
document.addEventListener("DOMContentLoaded", function () {
  initDoctorsSection();
});

async function initDoctorsSection() {
  const grid = document.getElementById("doctors-grid");
  if (!grid || !window.MedicalAPI) return;

  grid.setAttribute("aria-busy", "true");
  try {
    const doctors = await MedicalAPI.fetchDoctors();
    const list = Array.isArray(doctors) ? doctors.filter(Boolean) : [];
    renderDoctorCards(grid, list);
  } catch (err) {
    console.error(err);
    grid.replaceChildren();
    const msg = document.createElement("p");
    msg.className = "doctors__message doctors__message--error";
    msg.textContent =
      "We couldn’t load our team right now. Please try again later.";
    grid.appendChild(msg);
  } finally {
    grid.removeAttribute("aria-busy");
  }
}

/**
 * @param {HTMLElement} container
 * @param {Array<{ id?: string, name: string, specialization: string, image: string }>} doctors
 */
function renderDoctorCards(container, doctors) {
  container.replaceChildren();

  if (doctors.length === 0) {
    const empty = document.createElement("p");
    empty.className = "doctors__message";
    empty.textContent = "No providers listed yet.";
    container.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  doctors.forEach(function (d) {
    frag.appendChild(createDoctorCard(d));
  });
  container.appendChild(frag);
}

/**
 * @param {{ id?: string, name: string, specialization: string, image: string }} d
 * @returns {HTMLElement}
 */
function createDoctorCard(d) {
  const article = document.createElement("article");
  article.className = "doctor-card";
  if (d.id) article.dataset.doctorId = d.id;

  const media = document.createElement("div");
  media.className = "doctor-card__media";

  if (d.image) {
    const img = document.createElement("img");
    img.className = "doctor-card__img";
    img.src = d.image;
    img.alt = "Photo of " + d.name;
    img.width = 400;
    img.height = 400;
    img.loading = "lazy";
    img.decoding = "async";
    img.addEventListener(
      "error",
      function () {
        img.remove();
        media.appendChild(makePlaceholder(d.name));
      },
      { once: true }
    );
    media.appendChild(img);
  } else {
    media.appendChild(makePlaceholder(d.name));
  }

  const nameEl = document.createElement("h3");
  nameEl.className = "doctor-card__name";
  nameEl.textContent = d.name;

  const role = document.createElement("p");
  role.className = "doctor-card__specialty";
  role.textContent = d.specialization || "\u2014";

  article.appendChild(media);
  article.appendChild(nameEl);
  article.appendChild(role);
  return article;
}

/**
 * @param {string} name
 * @returns {HTMLDivElement}
 */
function makePlaceholder(name) {
  const el = document.createElement("div");
  el.className = "doctor-card__placeholder";
  el.setAttribute("aria-hidden", "true");
  el.textContent = initialsFromName(name);
  return el;
}

/**
 * @param {string} name
 * @returns {string}
 */
function initialsFromName(name) {
  var parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (
    (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
  );
}
