/* LIM 2027 — shared header and footer.
   The menu follows the LIM 2026 site (with Summer School and Hotels from LIM 2025).
   Edit it here once; every page picks it up. Links use clean URLs (no .html), which GitHub Pages serves. */

(function () {
  /* ---- EDIT THESE TWO LINES ONCE THEY ARE CONFIRMED ---- */
  var EMAIL = "londonimaging2027@gmail.com"; // conference Gmail
  var REGISTRATION_URL = "";               // University of Westminster registration link
  /* ------------------------------------------------------ */

  var NAV = [
    { href: "./", label: "Home", sub: [
      { href: "./", label: "Home" },
      { href: "archive", label: "Archive" }
    ]},
    { href: "committee", label: "Committee" },
    { href: "registration", label: "Registration", sub: [
      { href: "registration", label: "Registration" },
      { href: "visa-information", label: "Visa Information" }
    ]},
    { href: "submission", label: "Submission" },
    { href: "programme", label: "Programme", sub: [
      { href: "programme", label: "Programme" },
      { href: "summer-school", label: "Summer School" },
      { href: "keynote-speakers", label: "Keynote Speakers" },
      { href: "focal-speakers", label: "Focal Speakers" },
      { href: "posters", label: "Posters" }
    ]},
    { href: "venue", label: "Venue", sub: [
      { href: "venue", label: "Venue" },
      { href: "hotels", label: "Hotels" }
    ]},
    { href: "sponsorship", label: "Sponsorship" },
    { href: "sponsors", label: "Sponsors" },
    { href: "contacts", label: "Contacts" }
  ];

  var here = location.pathname.split("/").pop().replace(/\.html$/, "") || "./";
  if (here === "index") here = "./";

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
        '<a class="brand" href="./"><span class="brand-mark">LIM 2027</span></a>' +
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
