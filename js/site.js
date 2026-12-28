/* Legacy Reels: small helpers. The site works without this file; these
   are conveniences layered on top.
   1. Menu button on small screens
   2. Text-size buttons (remembered on this device only)
   3. Videos that load only when someone presses play
   4. Draft forms that are not connected yet */

(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* 1. MENU ---------------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
  }

  /* 2. TEXT SIZE ----------------------------------------------------- */
  var sizes = ["default", "large", "larger"];
  function applySize(size) {
    if (size === "default") root.removeAttribute("data-text");
    else root.setAttribute("data-text", size);
    document.querySelectorAll("[data-text-size]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-text-size") === size));
    });
  }
  var saved = "default";
  try { saved = localStorage.getItem("lr-text-size") || "default"; } catch (e) {}
  if (sizes.indexOf(saved) === -1) saved = "default";
  applySize(saved);
  document.querySelectorAll("[data-text-size]").forEach(function (b) {
    b.addEventListener("click", function () {
      var size = b.getAttribute("data-text-size");
      applySize(size);
      try { localStorage.setItem("lr-text-size", size); } catch (e) {}
    });
  });

  /* 3. CLICK-TO-PLAY VIDEO -------------------------------------------
     Each video starts as a still image and a Play button. Nothing loads
     from YouTube or Vimeo until someone presses Play, which keeps pages
     fast on hospital Wi-Fi and means no third party sees a visitor who
     never plays.
     To connect a film, give the video box ONE of these:
       data-youtube-id="..."  the code after v= in a YouTube link
       data-vimeo-id="..."    the number at the end of a Vimeo link
     YouTube films use youtube-nocookie.com, YouTube's privacy-enhanced
     player, which sets no cookies until the film plays. */
  document.querySelectorAll(".video").forEach(function (box) {
    var btn = box.querySelector(".video__play");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var yt = box.getAttribute("data-youtube-id");
      var vimeo = box.getAttribute("data-vimeo-id");
      if (!yt && !vimeo) {
        if (!box.querySelector(".video__notice")) {
          var p = document.createElement("p");
          p.className = "video__notice";
          p.setAttribute("role", "status");
          p.textContent = "Draft: this film is not connected yet. Add its YouTube code or Vimeo number.";
          box.appendChild(p);
        }
        return;
      }
      var frame = document.createElement("iframe");
      if (yt) {
        frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(yt) +
          "?autoplay=1&rel=0";
        frame.referrerPolicy = "strict-origin-when-cross-origin";
      } else {
        frame.src = "https://player.vimeo.com/video/" + encodeURIComponent(vimeo) +
          "?autoplay=1&dnt=1&texttrack=en&title=0&byline=0&portrait=0";
      }
      frame.title = box.getAttribute("data-title") || "Film";
      frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(frame);
      frame.focus();
    });
  });

  /* 3b. CONTACT FORM (Formspree) -------------------------------------
     What's happening here: when someone presses Send, we send the answers
     to Formspree in the background (fetch) instead of leaving the page.
     Formspree emails them to you. We then show a thank-you message on
     this page, or an error that points to the phone number. */
  document.querySelectorAll('form[data-formspree="true"]').forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = form.querySelector(".form-status");
      var button = form.querySelector('button[type="submit"]');
      // Shows a message, then moves to it (or to the box that needs fixing)
      function show(msg, goTo) {
        if (!status) return;
        status.hidden = false;
        status.textContent = msg;
        (goTo || status).focus();
      }
      // Check: every required box filled in, and any email looks like one
      var missing = Array.prototype.filter.call(form.querySelectorAll("[required]"), function (el) {
        return !el.value.trim();
      });
      var email = form.querySelector('input[type="email"]');
      var badEmail = email && !email.checkValidity();
      form.querySelectorAll("[aria-invalid]").forEach(function (el) { el.removeAttribute("aria-invalid"); });
      if (missing.length) {
        missing.forEach(function (el) { el.setAttribute("aria-invalid", "true"); });
        show("Please fill in " + missing.map(function (el) {
          return el.getAttribute("data-label") || "the empty box";
        }).join(", ") + ".", missing[0]);
        return;
      }
      if (badEmail) {
        email.setAttribute("aria-invalid", "true");
        show("That email address doesn't look right. Please check it, or leave it blank.", email);
        return;
      }
      if (button) { button.disabled = true; }
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { "Accept": "application/json" }
      }).then(function (res) {
        if (res.ok) {
          form.reset();
          form.querySelectorAll(".next-step").forEach(function (p) { p.textContent = ""; });
          show("Thank you. We have your request and will be in touch to confirm a time.");
        } else {
          show("Sorry, something went wrong and your message was not sent. Please call 604-935-6860 or email steve@steveandrews.media.");
        }
      }).catch(function () {
        show("Sorry, we could not send your message. Please call 604-935-6860 or email steve@steveandrews.media.");
      }).then(function () {
        if (button) { button.disabled = false; }
      });
    });
  });

  /* 3c. "WHERE ARE YOU AT?" ------------------------------------------
     What's happening here: each choice in the form carries a short note in
     its data-next="..." label. When someone picks a choice, we copy that
     note underneath, so they know what the call will cover. To change a
     note, edit the data-next text in contact.html. */
  document.querySelectorAll("[data-next-steps]").forEach(function (group) {
    var out = group.querySelector(".next-step");
    if (!out) return;
    group.addEventListener("change", function (ev) {
      out.textContent = ev.target.getAttribute("data-next") || "";
    });
  });

  /* 4. DRAFT FORMS ---------------------------------------------------
     Until a form service is chosen, forms show a note instead of sending.
     When you connect one, set the form's action to the service's address
     and remove data-draft="true". */
  document.querySelectorAll('form[data-draft="true"]').forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = form.querySelector(".form-status");
      if (status) {
        status.hidden = false;
        status.textContent = "Draft: this form is not connected yet, so nothing was sent.";
        status.focus();
      }
    });
  });
})();
