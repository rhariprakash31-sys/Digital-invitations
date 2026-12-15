/**
 * Emerald Garden Nikah — Interactive Logic
 * Plain JavaScript, zero external dependencies.
 */
(function () {
  "use strict";

  var cfg = window.INVITE_CONFIG || {};
  var reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function cleanText(val) {
    return typeof val === "string" ? val.trim() : "";
  }

  /* ------------------------------------------------------------------------
     1. Hydrate Content from config.js
     ------------------------------------------------------------------------ */
  function hydrateFromConfig() {
    if (cfg.pageTitle) {
      document.title = cfg.pageTitle;
    }

    var couple = cfg.couple || {};
    var quran = cfg.quran || {};
    var events = cfg.events || {};
    var nikah = events.nikah || {};
    var walima = events.walima || {};
    var venue = cfg.venue || {};
    var closing = cfg.closing || {};

    var fieldMap = {
      openingKicker: couple.openingKicker,
      openingTitle: couple.openingTitle,
      openingPrompt: couple.openingPrompt,
      invitationIntro: couple.invitationIntro,
      groomName: couple.groomName,
      groomDegree: couple.groomDegree,
      groomHonorific: couple.groomHonorific,
      groomParents: couple.groomParents,
      brideName: couple.brideName,
      brideDegree: couple.brideDegree,
      brideHonorific: couple.brideHonorific,
      brideParents: couple.brideParents,
      invitationWording: couple.invitationWording,

      quranReference: quran.reference,
      quranTranslation: quran.translation,

      nikahTitle: nikah.title,
      nikahDateDisplay: nikah.dateDisplay,
      nikahHijriDate: nikah.hijriDate,
      nikahTimeDisplay: nikah.timeDisplay,
      nikahVenueName: nikah.venueName,
      nikahVenueAddress: nikah.venueAddress,

      walimaTitle: walima.title,
      walimaDateDisplay: walima.dateDisplay,
      walimaHijriDate: walima.hijriDate,
      walimaTimeDisplay: walima.timeDisplay,
      walimaVenueName: walima.venueName,
      walimaVenueAddress: walima.venueAddress,

      venueSectionTitle: venue.sectionTitle,
      venueName: venue.name,
      venueAddressLine1: venue.addressLine1,
      venueAddressLine2: venue.addressLine2,

      duaTranslation: closing.duaTranslation
    };

    var nodes = document.querySelectorAll("[data-config]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-config");
      if (Object.prototype.hasOwnProperty.call(fieldMap, key) && fieldMap[key] !== undefined) {
        var text = String(fieldMap[key]);
        nodes[i].textContent = text;
        if (!cleanText(text)) {
          nodes[i].classList.add("is-hidden");
        }
      }
    }

    // Quran Ar-Rum 30:21 slot (unbroken RTL text node, never split or animated)
    var quranArabicEl = document.getElementById("quran-arabic");
    var quranSlotNote = document.getElementById("quran-slot-note");
    var verifiedVerse = cleanText(quran.arabicText);
    if (quranArabicEl && quranSlotNote) {
      if (verifiedVerse) {
        quranArabicEl.textContent = verifiedVerse;
        quranSlotNote.classList.add("is-hidden");
      } else {
        quranArabicEl.textContent = "";
        quranArabicEl.classList.add("is-hidden");
        quranSlotNote.classList.remove("is-hidden");
      }
    }

    // Optional Ladies' Seating Note
    var seatingBox = document.getElementById("seating-note-box");
    var seatingText = document.getElementById("seating-note-text");
    var noteVal = cleanText(cfg.ladiesSeatingNote);
    if (seatingBox && seatingText && noteVal) {
      seatingText.textContent = noteVal;
      seatingBox.classList.remove("is-hidden");
    }

    // Closing Dua (unbroken RTL text)
    var duaArabicEl = document.getElementById("closing-dua-arabic");
    if (duaArabicEl && cleanText(closing.duaArabic)) {
      duaArabicEl.textContent = cleanText(closing.duaArabic);
    }

    // Venue Map & Directions
    var mapIframe = document.getElementById("venue-map-iframe");
    var mapFallback = document.getElementById("venue-map-fallback");
    if (mapIframe && cleanText(venue.mapsEmbedUrl)) {
      mapIframe.setAttribute("src", venue.mapsEmbedUrl);
      mapIframe.setAttribute("title", "Map showing " + (venue.name || "Wedding Venue"));
    } else if (mapIframe && mapFallback) {
      mapIframe.classList.add("is-hidden");
      mapFallback.classList.remove("is-hidden");
    }

    var directionsBtn = document.getElementById("directions-btn");
    if (directionsBtn && cleanText(venue.mapsUrl)) {
      directionsBtn.setAttribute("href", venue.mapsUrl);
    }
  }

  /* ------------------------------------------------------------------------
     2. Optional Tap-Gated Nasheed Audio + Mute Toggle
     ------------------------------------------------------------------------ */
  function createAudioController() {
    var audioCfg = cfg.audio || {};
    var src = cleanText(audioCfg.nasheedSrc);
    var muteBtn = document.getElementById("mute-toggle");
    var muteLabel = document.getElementById("mute-label");
    var iconOn = document.getElementById("icon-sound-on");
    var iconOff = document.getElementById("icon-sound-off");

    if (!src || !muteBtn) {
      return {
        startAfterTap: function () {}
      };
    }

    var player = new Audio(src);
    player.loop = true;
    player.preload = "none";
    player.volume = typeof audioCfg.volume === "number" ? audioCfg.volume : 0.45;

    var isMuted = false;
    var hasStarted = false;

    function syncMuteUI() {
      muteBtn.setAttribute("aria-pressed", String(isMuted));
      muteBtn.setAttribute("aria-label", isMuted ? "Unmute nasheed audio" : "Mute nasheed audio");
      if (muteLabel) {
        muteLabel.textContent = isMuted ? "Muted" : "Sound On";
      }
      if (iconOn && iconOff) {
        iconOn.classList.toggle("is-hidden", isMuted);
        iconOff.classList.toggle("is-hidden", !isMuted);
      }
    }

    muteBtn.classList.remove("is-hidden");
    syncMuteUI();

    muteBtn.addEventListener("click", function () {
      isMuted = !isMuted;
      player.muted = isMuted;
      if (!isMuted && !hasStarted) {
        hasStarted = true;
        player.play().catch(function () {});
      }
      syncMuteUI();
    });

    return {
      startAfterTap: function () {
        if (hasStarted) return;
        hasStarted = true;
        player.muted = isMuted;
        player.play().catch(function () {});
      }
    };
  }

  /* ------------------------------------------------------------------------
     3. Opening: Carved Lattice Archway
     ------------------------------------------------------------------------ */
  function initOpeningArchway(audioCtrl) {
    var overlay = document.getElementById("opening-overlay");
    var openBtn = document.getElementById("open-invite-btn");
    if (!overlay || !openBtn) return;

    document.body.classList.add("is-locked");
    var opened = false;

    function openInvitation() {
      if (opened) return;
      opened = true;

      audioCtrl.startAfterTap();
      overlay.classList.add("is-opening");
      document.body.classList.remove("is-locked");

      var dismissDelay = prefersReducedMotion() ? 50 : 880;
      window.setTimeout(function () {
        overlay.classList.add("is-dismissed");
        overlay.setAttribute("aria-hidden", "true");
      }, dismissDelay);
    }

    openBtn.addEventListener("click", openInvitation);
  }

  /* ------------------------------------------------------------------------
     4. Countdown to the Nikah
     ------------------------------------------------------------------------ */
  function initCountdown() {
    var nikah = (cfg.events && cfg.events.nikah) || {};
    var grid = document.getElementById("countdown-grid");
    var marriedEl = document.getElementById("countdown-married");
    var daysEl = document.getElementById("cd-days");
    var hoursEl = document.getElementById("cd-hours");
    var minsEl = document.getElementById("cd-minutes");
    var secsEl = document.getElementById("cd-seconds");

    if (!grid || !marriedEl || !daysEl || !hoursEl || !minsEl || !secsEl) return;

    var targetMs = Date.parse(nikah.isoDateTime || "");
    if (Number.isNaN(targetMs)) {
      return;
    }

    var timerId = null;

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function tick() {
      var diff = targetMs - Date.now();
      if (diff <= 0) {
        grid.classList.add("is-hidden");
        marriedEl.textContent = cleanText(nikah.postNikahMessage) || "Alhamdulillah, married";
        marriedEl.classList.remove("is-hidden");
        if (timerId) {
          window.clearInterval(timerId);
          timerId = null;
        }
        return;
      }

      var totalSeconds = Math.floor(diff / 1000);
      var days = Math.floor(totalSeconds / 86400);
      var hours = Math.floor((totalSeconds % 86400) / 3600);
      var minutes = Math.floor((totalSeconds % 3600) / 60);
      var seconds = totalSeconds % 60;

      daysEl.textContent = pad(days);
      hoursEl.textContent = pad(hours);
      minsEl.textContent = pad(minutes);
      secsEl.textContent = pad(seconds);
    }

    tick();
    timerId = window.setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     5. Unveil Our Wedding Day: Heart-Shaped Scratch Card
     ------------------------------------------------------------------------ */
  function initHeartReveal() {
    var canvas = document.getElementById("heart-scratch-canvas");
    var fallbackBtn = document.getElementById("reveal-fallback-btn");
    var instructionEl = document.getElementById("reveal-instruction");
    if (!canvas) return;

    var ctx = canvas.getContext("2d");
    if (!ctx) return;

    var width = canvas.width;
    var height = canvas.height;
    var isDrawing = false;
    var isRevealed = false;
    var moveCount = 0;

    function drawEightPointStar(cx, cy, size, strokeColor) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.2;
      ctx.strokeRect(-size / 2, -size / 2, size, size);
      ctx.rotate(Math.PI / 4);
      ctx.strokeRect(-size / 2, -size / 2, size, size);
      ctx.restore();
    }

    function drawHeartScratchCover() {
      ctx.globalCompositeOperation = "source-over";

      // Shimmering antique-gold & blush foil gradient
      var grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, "#DFC487");
      grad.addColorStop(0.32, "#B99A5B");
      grad.addColorStop(0.55, "#E7C3B5");
      grad.addColorStop(0.78, "#B99A5B");
      grad.addColorStop(1, "#9E7F43");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle geometric eight-point star lattice texture
      for (var gx = 38; gx < width; gx += 56) {
        for (var gy = 38; gy < height; gy += 56) {
          drawEightPointStar(gx, gy, 16, "rgba(14, 77, 64, 0.14)");
        }
      }

      // Center eight-point star emblem & clear scratch invitation
      var cx = width / 2;
      var cy = height / 2 - 4;
      drawEightPointStar(cx, cy - 34, 18, "#0E4D40");

      ctx.fillStyle = "#09352C";
      ctx.textAlign = "center";
      ctx.font = "700 18px 'Playfair Display', Georgia, serif";
      ctx.fillText("Scratch the Heart", cx, cy + 4);

      ctx.font = "700 12px 'Nunito Sans', sans-serif";
      ctx.fillStyle = "#0E4D40";
      ctx.fillText("to unveil our wedding day", cx, cy + 25);
    }

    function completeReveal() {
      if (isRevealed) return;
      isRevealed = true;
      canvas.classList.add("is-revealed");
      if (fallbackBtn) {
        fallbackBtn.classList.add("is-hidden");
      }
      if (instructionEl) {
        instructionEl.textContent = "Mabrook! Our Nikah date is unveiled.";
      }
    }

    function checkClearedRatio() {
      var imgData = ctx.getImageData(65, 65, width - 130, height - 135).data;
      var total = 0;
      var transparent = 0;
      // Stride by 16 pixels (64 bytes) for minimal CPU cost on low-end Android
      for (var i = 3; i < imgData.length; i += 64) {
        total++;
        if (imgData[i] < 64) {
          transparent++;
        }
      }
      if (total > 0 && transparent / total >= 0.38) {
        completeReveal();
      }
    }

    function eraseAt(clientX, clientY) {
      var rect = canvas.getBoundingClientRect();
      var x = ((clientX - rect.left) / rect.width) * width;
      var y = ((clientY - rect.top) / rect.height) * height;

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      moveCount++;
      if (moveCount % 6 === 0) {
        checkClearedRatio();
      }
    }

    drawHeartScratchCover();

    canvas.addEventListener("pointerdown", function (e) {
      if (isRevealed) return;
      isDrawing = true;
      canvas.setPointerCapture(e.pointerId);
      eraseAt(e.clientX, e.clientY);
    });

    canvas.addEventListener("pointermove", function (e) {
      if (!isDrawing || isRevealed) return;
      eraseAt(e.clientX, e.clientY);
    });

    function endDraw() {
      if (!isDrawing || isRevealed) return;
      isDrawing = false;
      checkClearedRatio();
    }

    canvas.addEventListener("pointerup", endDraw);
    canvas.addEventListener("pointercancel", endDraw);

    if (fallbackBtn) {
      fallbackBtn.addEventListener("click", completeReveal);
    }
  }

  /* ------------------------------------------------------------------------
     6. Add to Calendar (.ics download for Nikah & Walima)
     ------------------------------------------------------------------------ */
  function toIcsUtc(date) {
    return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  }

  function escapeIcs(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function buildVevent(uidSuffix, summary, isoDateTime, durationMins, location, description) {
    var startMs = Date.parse(isoDateTime || "");
    if (Number.isNaN(startMs)) return "";

    var start = new Date(startMs);
    var end = new Date(startMs + (durationMins || 90) * 60000);
    var stamp = toIcsUtc(new Date());

    return [
      "BEGIN:VEVENT",
      "UID:emerald-garden-" + uidSuffix + "@nikah.invite",
      "DTSTAMP:" + stamp,
      "DTSTART:" + toIcsUtc(start),
      "DTEND:" + toIcsUtc(end),
      "SUMMARY:" + escapeIcs(summary),
      "LOCATION:" + escapeIcs(location),
      "DESCRIPTION:" + escapeIcs(description),
      "END:VEVENT"
    ].join("\r\n");
  }

  function initCalendarExport() {
    var btn = document.getElementById("add-calendar-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      var couple = cfg.couple || {};
      var events = cfg.events || {};
      var nikah = events.nikah || {};
      var walima = events.walima || {};
      var closing = cfg.closing || {};
      var venue = cfg.venue || {};

      var couplePair =
        (couple.groomName || "Groom") + " & " + (couple.brideName || "Bride");

      var nikahLoc =
        [nikah.venueName || venue.name, nikah.venueAddress || venue.addressLine1]
          .filter(Boolean)
          .join(", ");
      var walimaLoc =
        [walima.venueName || venue.name, walima.venueAddress || venue.addressLine1]
          .filter(Boolean)
          .join(", ");

      var vevents = [
        buildVevent(
          "nikah",
          (nikah.title || "Nikah") + " — " + couplePair,
          nikah.isoDateTime,
          nikah.durationMinutes,
          nikahLoc,
          (nikah.hijriDate ? "Hijri Date: " + nikah.hijriDate + ". " : "") +
            (couple.invitationWording || "")
        ),
        buildVevent(
          "walima",
          (walima.title || "Walima") + " — " + couplePair,
          walima.isoDateTime,
          walima.durationMinutes,
          walimaLoc,
          couple.invitationWording || ""
        )
      ].filter(Boolean);

      if (vevents.length === 0) return;

      var icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Emerald Garden Nikah//Invitation//EN",
        "CALSCALE:GREGORIAN",
        vevents.join("\r\n"),
        "END:VCALENDAR"
      ].join("\r\n");

      var blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var link = document.createElement("a");
      link.href = url;
      link.download = cleanText(closing.calendarFileName) || "nikah-walima-invitation.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(function () {
        URL.revokeObjectURL(url);
      }, 1000);
    });
  }

  /* ------------------------------------------------------------------------
     7. WhatsApp Share Link
     ------------------------------------------------------------------------ */
  function initWhatsAppShare() {
    var shareBtn = document.getElementById("whatsapp-share-btn");
    if (!shareBtn) return;

    var couple = cfg.couple || {};
    var events = cfg.events || {};
    var nikah = events.nikah || {};
    var walima = events.walima || {};
    var closing = cfg.closing || {};

    var lines = [
      cleanText(closing.whatsappGreeting) || "Assalamu Alaikum!",
      "",
      (couple.groomName || "[Groom]") + " & " + (couple.brideName || "[Bride]"),
      "",
      "Nikah: " +
        [nikah.dateDisplay, nikah.hijriDate, nikah.timeDisplay, nikah.venueName]
          .filter(Boolean)
          .join(" | "),
      "Walima: " +
        [walima.dateDisplay, walima.timeDisplay, walima.venueName]
          .filter(Boolean)
          .join(" | ")
    ];

    if (window.location && /^https?:/.test(window.location.href)) {
      lines.push("", "Invitation link: " + window.location.href);
    }

    var url = "https://wa.me/?text=" + encodeURIComponent(lines.join("\n"));
    shareBtn.setAttribute("href", url);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  hydrateFromConfig();
  var audioCtrl = createAudioController();
  initOpeningArchway(audioCtrl);
  initCountdown();
  initHeartReveal();
  initCalendarExport();
  initWhatsAppShare();
})();
