/**
 * MedicalAPI — all backend communication (fetch, async/await, JSON).
 * Set BASE_URL when the API lives on another host (no trailing slash).
 */
(function () {
  const API = (window.MedicalAPI = window.MedicalAPI || {});

  /** @type {string | null} */
  API.BASE_URL = null;

  API.PATHS = {
    appointment: "/api/appointment",
    contact: "/api/contact",
    doctors: "/doctors",
  };

  const JSON_HEADERS = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  /**
   * @param {string} path Absolute path on origin (e.g. /api/contact) or relative to BASE_URL.
   */
  function resolveUrl(path) {
    const p = path.startsWith("/") ? path : "/" + path;
    if (!API.BASE_URL) return p;
    return String(API.BASE_URL).replace(/\/$/, "") + p;
  }

  /**
   * @param {Response} res
   * @returns {Promise<unknown>}
   */
  async function parseBody(res) {
    const ct = (res.headers.get("Content-Type") || "").toLowerCase();
    if (ct.includes("application/json")) {
      const text = await res.text();
      if (!text) return null;
      try {
        return JSON.parse(text);
      } catch {
        return null;
      }
    }
    return res.text();
  }

  /**
   * @param {Response} res
   * @param {unknown} body
   * @param {string} fallbackMessage
   * @returns {never}
   */
  function throwHttpError(res, body, fallbackMessage) {
    let msg = fallbackMessage;
    if (body && typeof body === "object") {
      const o = /** @type {Record<string, unknown>} */ (body);
      if (typeof o.message === "string" && o.message) msg = o.message;
      else if (typeof o.error === "string" && o.error) msg = o.error;
    }
    const err = /** @type {Error & { status?: number; body?: unknown }} */ (
      new Error(msg)
    );
    err.status = res.status;
    err.body = body;
    throw err;
  }

  /**
   * POST JSON and return parsed body (or null).
   * @param {string} path
   * @param {Record<string, unknown>} data
   * @param {string} errorFallback
   * @returns {Promise<unknown>}
   */
  async function postJson(path, data, errorFallback) {
    const res = await fetch(resolveUrl(path), {
      method: "POST",
      headers: JSON_HEADERS,
      body: JSON.stringify(data),
    });
    const body = await parseBody(res);
    if (!res.ok) throwHttpError(res, body, errorFallback);
    return body;
  }

  /**
   * @typedef {{ name: string; phone: string; date: string; service: string }} AppointmentData
   */

  /**
   * Submit appointment request.
   * @param {AppointmentData} data
   * @returns {Promise<unknown>}
   */
  API.sendAppointment = async function sendAppointment(data) {
    return postJson(
      API.PATHS.appointment,
      {
        name: data.name,
        phone: data.phone,
        date: data.date,
        service: data.service,
      },
      "Unable to submit appointment. Please try again."
    );
  };

  /**
   * @typedef {{ name: string; email: string; message: string }} ContactFormData
   */

  /**
   * Submit contact form.
   * @param {ContactFormData} data
   * @returns {Promise<unknown>}
   */
  API.sendContactForm = async function sendContactForm(data) {
    return postJson(
      API.PATHS.contact,
      {
        name: data.name,
        email: data.email,
        message: data.message,
      },
      "Unable to send message. Please try again."
    );
  };

  /**
   * @typedef {{ id?: string; name: string; specialization: string; image: string }} Doctor
   */

  /** @type {Doctor[]} */
  API.MOCK_DOCTORS = [
    {
      id: "1",
      name: "Dr. Sarah Chen",
      specialization: "Family Medicine",
      image:
        "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=400&h=400&q=80",
    },
    {
      id: "2",
      name: "Dr. James Okonkwo",
      specialization: "Cardiology",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&h=400&q=80",
    },
    {
      id: "3",
      name: "Dr. Emily Rivera",
      specialization: "Pediatrics",
      image:
        "https://images.unsplash.com/photo-1594824476966-48c8b9642733?auto=format&fit=crop&w=400&h=400&q=80",
    },
    {
      id: "4",
      name: "Dr. Michael Patel",
      specialization: "Internal Medicine",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=400&h=400&q=80",
    },
  ];

  /**
   * @returns {Promise<Doctor[]>}
   */
  API.fetchDoctors = async function fetchDoctors() {
    if (API.BASE_URL) {
      const url = resolveUrl(API.PATHS.doctors);
      const res = await fetch(url, { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Doctors request failed: ${res.status}`);
      const data = await res.json();
      return API.normalizeDoctorsResponse(data);
    }
    return API.MOCK_DOCTORS.map((d) => ({ ...d }));
  };

  /**
   * @param {unknown} data
   * @returns {Doctor[]}
   */
  API.normalizeDoctorsResponse = function normalizeDoctorsResponse(data) {
    let list = [];
    if (Array.isArray(data)) list = data;
    else if (data && typeof data === "object") {
      const o = /** @type {Record<string, unknown>} */ (data);
      if (Array.isArray(o.doctors)) list = o.doctors;
      else if (Array.isArray(o.data)) list = o.data;
      else if (Array.isArray(o.results)) list = o.results;
    }
    return list.map(API.normalizeDoctor).filter((d) => d !== null);
  };

  /**
   * @param {unknown} raw
   * @returns {Doctor | null}
   */
  API.normalizeDoctor = function normalizeDoctor(raw) {
    if (!raw || typeof raw !== "object") return null;
    const r = /** @type {Record<string, unknown>} */ (raw);
    const name = String(r.name ?? r.fullName ?? "").trim();
    const specialization = String(
      r.specialization ?? r.specialty ?? r.title ?? ""
    ).trim();
    const image = String(r.image ?? r.photoUrl ?? r.avatar ?? r.photo ?? "").trim();
    const id = r.id != null ? String(r.id) : undefined;
    if (!name) return null;
    return { id, name, specialization, image };
  };
})();
