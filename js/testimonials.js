/**
 * Testimonials: data array + dynamic render + simple slider.
 */
(function () {
  /** @typedef {{ id: string, quote: string, author: string, role: string }} Testimonial */

  /** @type {Testimonial[]} */
  var TESTIMONIALS = [
    {
      id: "1",
      quote:
        "I’ve never had a doctor take this much time to explain my labs. The whole visit felt calm and unhurried.",
      author: "Morgan Ellis",
      role: "Primary care patient",
    },
    {
      id: "2",
      quote:
        "Scheduling was easy, the front desk was kind, and follow-up instructions were crystal clear. Exactly what we needed.",
      author: "The Okonkwo family",
      role: "Pediatrics",
    },
    {
      id: "3",
      quote:
        "After years of avoiding checkups, I finally feel like I have a care team that listens—not just prescribes.",
      author: "Jordan Reeves",
      role: "New patient",
    },
    {
      id: "4",
      quote:
        "They coordinated my specialist referral the same week. I didn’t have to chase paperwork once.",
      author: "Priya Nair",
      role: "Cardiology follow-up",
    },
    {
      id: "5",
      quote:
        "Transparent billing, friendly nurses, and a spotless office. I recommend MedCare to everyone on our block.",
      author: "Sam Ortiz",
      role: "Patient since 2021",
    },
  ];

  var GAP_PX = 16;

  function getSlidesPerView() {
    if (window.matchMedia("(min-width: 900px)").matches) return 3;
    if (window.matchMedia("(min-width: 640px)").matches) return 2;
    return 1;
  }

  /**
   * @param {HTMLUListElement} track
   */
  function renderTestimonials(track) {
    track.textContent = "";
    var frag = document.createDocumentFragment();
    for (var i = 0; i < TESTIMONIALS.length; i++) {
      var t = TESTIMONIALS[i];
      var li = document.createElement("li");
      li.className = "testimonial-card";
      li.dataset.testimonialId = t.id;

      var q = document.createElement("blockquote");
      q.className = "testimonial-card__quote";

      var p = document.createElement("p");
      p.textContent = t.quote;
      q.appendChild(p);

      var foot = document.createElement("footer");
      foot.className = "testimonial-card__meta";

      var cite = document.createElement("cite");
      cite.className = "testimonial-card__author";
      cite.textContent = t.author;

      var role = document.createElement("span");
      role.className = "testimonial-card__role";
      role.textContent = t.role;

      foot.appendChild(cite);
      foot.appendChild(role);

      li.appendChild(q);
      li.appendChild(foot);
      frag.appendChild(li);
    }
    track.appendChild(frag);
  }

  function initSlider() {
    var viewport = document.getElementById("testimonials-viewport");
    var track = document.getElementById("testimonials-track");
    var prev = document.getElementById("testimonials-prev");
    var next = document.getElementById("testimonials-next");
    if (!viewport || !track || !prev || !next) return;

    var pageIndex = 0;

    function getCards() {
      return track.querySelectorAll(".testimonial-card");
    }

    function maxPageIndex() {
      var cards = getCards();
      var n = cards.length;
      if (!n) return 0;
      var perView = getSlidesPerView();
      return Math.max(0, Math.ceil(n / perView) - 1);
    }

    function layoutAndGo() {
      var cards = getCards();
      var vw = viewport.offsetWidth;
      var perView = getSlidesPerView();
      if (!cards.length) return;

      if (cards.length <= perView) {
        track.style.transform = "translate3d(0,0,0)";
        prev.hidden = true;
        next.hidden = true;
        prev.setAttribute("aria-disabled", "true");
        next.setAttribute("aria-disabled", "true");
        var cw = (vw - GAP_PX * Math.max(0, perView - 1)) / perView;
        for (var i = 0; i < cards.length; i++) {
          cards[i].style.flexBasis = cw + "px";
        }
        return;
      }

      prev.hidden = false;
      next.hidden = false;

      var cw = (vw - GAP_PX * Math.max(0, perView - 1)) / perView;
      for (var j = 0; j < cards.length; j++) {
        cards[j].style.flexBasis = cw + "px";
      }

      var maxP = maxPageIndex();
      if (pageIndex > maxP) pageIndex = maxP;

      var step = perView * (cw + GAP_PX);
      var offset = pageIndex * step;
      track.style.transform = "translate3d(" + -offset + "px,0,0)";

      prev.setAttribute("aria-disabled", pageIndex <= 0 ? "true" : "false");
      next.setAttribute("aria-disabled", pageIndex >= maxP ? "true" : "false");
    }

    prev.addEventListener("click", function () {
      if (pageIndex > 0) {
        pageIndex--;
        layoutAndGo();
      }
    });

    next.addEventListener("click", function () {
      if (pageIndex < maxPageIndex()) {
        pageIndex++;
        layoutAndGo();
      }
    });

    if (typeof ResizeObserver !== "undefined") {
      var ro = new ResizeObserver(function () {
        layoutAndGo();
      });
      ro.observe(viewport);
    } else {
      window.addEventListener("resize", layoutAndGo);
    }
    layoutAndGo();
  }

  document.addEventListener("DOMContentLoaded", function () {
    var track = document.getElementById("testimonials-track");
    if (!track) return;
    renderTestimonials(track);
    initSlider();
  });
})();
