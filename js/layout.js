/**
 * Shared navbar and footer markup with correct relative links for root vs /pages/.
 */
(function () {
  function isInPagesDirectory() {
    const path = window.location.pathname.replace(/\\/g, "/");
    return path.includes("/pages/") || /\/pages\/[^/]+$/i.test(path);
  }

  function getPaths() {
    const inPages = isInPagesDirectory();
    const prefix = inPages ? "" : "pages/";
    const root = inPages ? "../" : "";
    return {
      home: root + "index.html",
      about: root + prefix + "about.html",
      services: root + prefix + "services.html",
      doctors: root + prefix + "doctors.html",
      contact: root + prefix + "contact.html",
    };
  }

  function navTemplate(p) {
    return (
      '<a class="skip-link" href="#main-content">Skip to main content</a>' +
      '<div class="site-header__inner">' +
      '<a class="site-logo" href="' +
      p.home +
      '"><span class="site-logo__mark" aria-hidden="true"></span><span class="site-logo__text">MedCare</span></a>' +
      '<button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">' +
      '<span class="nav-toggle__bar" aria-hidden="true"></span>' +
      '<span class="nav-toggle__bar" aria-hidden="true"></span>' +
      '<span class="nav-toggle__bar" aria-hidden="true"></span>' +
      "</button>" +
      '<nav id="site-nav" class="site-nav" aria-label="Primary">' +
      '<ul class="site-nav__list">' +
      '<li><a class="site-nav__link" href="' +
      p.home +
      '">Home</a></li>' +
      '<li><a class="site-nav__link" href="' +
      p.about +
      '">About</a></li>' +
      '<li><a class="site-nav__link" href="' +
      p.services +
      '">Services</a></li>' +
      '<li><a class="site-nav__link" href="' +
      p.doctors +
      '">Doctors</a></li>' +
      '<li><a class="site-nav__link" href="' +
      p.contact +
      '">Contact</a></li>' +
      "</ul>" +
      '<a class="btn btn--cta site-nav__cta" href="' +
      p.contact +
      '#appointment">Appointment</a>' +
      "</nav>" +
      "</div>"
    );
  }

  function socialIcon(type, label, href) {
    const icons = {
      facebook:
        '<svg class="social-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M22 12a10 10 0 1 0-11.5 9.9v-7H8v-3h2.5v-2.3c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.74-1.6 1.5V12H15l-.5 3h-2.4v7A10 10 0 0 0 22 12"/></svg>',
      twitter:
        '<svg class="social-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.244 3H21l-6.5 7.4L21 21h-5.8l-4.5-5.6L6.5 21H3l7-8L3 3h5.8l4.05 5.2L18.244 3zm-2 16h2.4L8.5 5H6.1l9.84 14z"/></svg>',
      linkedin:
        '<svg class="social-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.35-1.85 3.58 0 4.24 2.35 4.24 5.41v6.33zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"/></svg>',
      instagram:
        '<svg class="social-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 4.84 18.16 3 15.4 3H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6"/></svg>',
    };
    return (
      '<a class="social-link" href="' +
      href +
      '" target="_blank" rel="noopener noreferrer" aria-label="' +
      label +
      '">' +
      icons[type] +
      "</a>"
    );
  }

  function footerTemplate(p) {
    return (
      '<div class="site-footer__inner">' +
      '<div class="footer-grid">' +
      '<div class="footer-col footer-col--brand">' +
      '<a class="site-logo site-logo--footer" href="' +
      p.home +
      '"><span class="site-logo__mark" aria-hidden="true"></span><span class="site-logo__text">MedCare</span></a>' +
      "<p class="footer-tagline\">Compassionate care, advanced medicine, close to home.</p>" +
      "</div>" +
      '<div class="footer-col">' +
      '<h2 class="footer-heading">Contact</h2>' +
      '<address class="footer-address">' +
      "<p>1200 Wellness Ave, Suite 400<br />Springfield, ST 01000</p>" +
      '<p><a href="tel:+15551234567">(555) 123-4567</a></p>' +
      '<p><a href="mailto:hello@medcare.example">hello@medcare.example</a></p>' +
      '<p class="footer-hours">Mon–Fri 8am–6pm<br />Sat 9am–1pm</p>' +
      "</address>" +
      "</div>" +
      '<div class="footer-col">' +
      '<h2 class="footer-heading">Quick links</h2>' +
      '<ul class="footer-links">' +
      '<li><a href="' +
      p.about +
      '">About</a></li>' +
      '<li><a href="' +
      p.services +
      '">Services</a></li>' +
      '<li><a href="' +
      p.doctors +
      '">Our doctors</a></li>' +
      '<li><a href="' +
      p.contact +
      '#appointment">Book appointment</a></li>' +
      "</ul>" +
      "</div>" +
      '<div class="footer-col">' +
      '<h2 class="footer-heading">Follow us</h2>' +
      '<p class="footer-social-lead">Stay connected for health tips and news.</p>' +
      '<div class="footer-social">' +
      socialIcon("facebook", "MedCare on Facebook", "https://www.facebook.com/") +
      socialIcon("twitter", "MedCare on X", "https://twitter.com/") +
      socialIcon("linkedin", "MedCare on LinkedIn", "https://www.linkedin.com/") +
      socialIcon("instagram", "MedCare on Instagram", "https://www.instagram.com/") +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="site-footer__legal"><p>&copy; ' +
      new Date().getFullYear() +
      " MedCare Clinic. All rights reserved.</p></div>" +
      "</div>"
    );
  }

  window.SiteLayout = {
    getPaths: getPaths,
    renderNav: function () {
      return navTemplate(getPaths());
    },
    renderFooter: function () {
      return footerTemplate(getPaths());
    },
  };
})();
