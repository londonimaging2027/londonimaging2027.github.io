/* LIM 2027 — shared header and footer.
   The menu follows the LIM 2026 site (with Summer School and Hotels from LIM 2025).
   Edit it here once; every page picks it up. Works when opened straight from disk. */

(function () {
  /* ---- EDIT THESE TWO LINES ONCE THEY ARE CONFIRMED ---- */
  var EMAIL = "londonimaging2027@gmail.com"; // conference Gmail
  var REGISTRATION_URL = "";               // University of Westminster registration link
  /* ------------------------------------------------------ */

  var NAV = [
    { href: "index.html", label: "Home", sub: [
      { href: "index.html", label: "Home" },
      { href: "archive.html", label: "Archive" }
    ]},
    { href: "committee.html", label: "Committee" },
    { href: "registration.html", label: "Registration", sub: [
      { href: "registration.html", label: "Registration" },
      { href: "visa-information.html", label: "Visa Information" }
    ]},
    { href: "submission.html", label: "Submission" },
    { href: "programme.html", label: "Programme", sub: [
      { href: "programme.html", label: "Programme" },
      { href: "summer-school.html", label: "Summer School" },
      { href: "keynote-speakers.html", label: "Keynote Speakers" },
      { href: "focal-speakers.html", label: "Focal Speakers" },
      { href: "posters.html", label: "Posters" }
    ]},
    { href: "venue.html", label: "Venue", sub: [
      { href: "venue.html", label: "Venue" },
      { href: "hotels.html", label: "Hotels" }
    ]},
    { href: "sponsorship.html", label: "Sponsorship" },
    { href: "sponsors.html", label: "Sponsors" },
    { href: "contacts.html", label: "Contacts" }
  ];

  var here = location.pathname.split("/").pop() || "index.html";

  function link(item, extraClass) {
    var current = item.href === here ? ' aria-current="page"' : "";
    return '<a href="' + item.href + '"' + current + (extraClass ? ' class="' + extraClass + '"' : "") + ">" + item.label + "</a>";
  }

  var links = NAV.map(function (item) {
    if (!item.sub) return "<li>" + link(item) + "</li>";
    var active = item.sub.some(function (s) { return s.href === here; });
    var subs = item.sub.map(function (s) { return "<li>" + link(s) + "</li>"; }).join("");
    return '<li class="has-sub">' +
      '<a href="' + item.href + '"' + (active ? ' class="active-parent"' : "") + ">" + item.label + " ▾</a>" +
      '<ul class="sub">' + subs + "</ul></li>";
  }).join("");

  var header =
    '<a class="skip-link" href="#content">Skip to content</a>' +
    '<div class="draft-bar">DRAFT for committee review. Highlighted <span class="tbc">[TBC]</span> items are placeholders.</div>' +
    '<header class="site-header">' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html"><span class="brand-mark">LIM 2027</span></a>' +
        '<button class="nav-toggle" aria-expanded="false" aria-controls="main-nav">Menu</button>' +
        '<nav class="main-nav" id="main-nav" aria-label="Main"><ul>' + links + "</ul></nav>" +
      "</div>" +
    "</header>";

  var footer =
    '<footer class="site-footer">' +
      '<div class="container footer-bottom">' +
        '<span>&copy; 2027 London Imaging Meeting</span>' +
        '<span>Contact: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a></span>' +
      "</div>" +
    "</footer>";

  document.getElementById("site-header").outerHTML = header;
  document.getElementById("site-footer").outerHTML = footer;

  /* Fill in the contact email wherever a page has <span class="js-email"></span> */
  document.querySelectorAll(".js-email").forEach(function (el) {
    el.innerHTML = '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>";
  });

  /* Point every "Register" button at the Westminster page once the link is set */
  document.querySelectorAll(".js-register").forEach(function (el) {
    if (REGISTRATION_URL) {
      el.href = REGISTRATION_URL;
      el.target = "_blank";
      el.rel = "noopener";
      el.removeAttribute("aria-disabled");
      el.textContent = "Register online (University of Westminster)";
    }
  });

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();
