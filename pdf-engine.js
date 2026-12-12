/* ==========================================================================
   ShubhInvite — SVG Frame Engine, 3-Page A5 PDF Generator, HD PNG Photo
   Generator & In-Browser 9:16 Animated Wedding Video (WebM) Exporter
   Zero external libraries required!
   ========================================================================== */

window.ShubhPdfEngine = (function () {
  var CANVAS_W = 1184;
  var CANVAS_H = 1680;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildFrameSvg(frameType, accent, accent2, darkBg) {
    var s = accent;
    var s2 = accent2 || accent;

    if (frameType === "jharokha") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="16" y="16" width="528" height="762" fill="none" stroke="' + s + '" stroke-width="2.2"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s + '" stroke-width="0.9" stroke-dasharray="4 3"/>' +
        '<path d="M 52 752 L 52 205 Q 52 162 88 150 Q 86 116 124 112 Q 130 80 172 84 Q 190 52 235 64 Q 262 36 280 26 Q 298 36 325 64 Q 370 52 388 84 Q 430 80 436 112 Q 474 116 472 150 Q 508 162 508 205 L 508 752 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<circle cx="34" cy="34" r="6" fill="' + s + '" opacity="0.85"/><circle cx="526" cy="34" r="6" fill="' + s + '" opacity="0.85"/>' +
        '<circle cx="34" cy="760" r="6" fill="' + s + '" opacity="0.85"/><circle cx="526" cy="760" r="6" fill="' + s + '" opacity="0.85"/>' +
        '</svg>';
    }
    if (frameType === "temple") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="14" y="14" width="532" height="766" fill="none" stroke="' + s + '" stroke-width="4.5"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s + '" stroke-width="1.2"/>' +
        '<path d="M24 28 Q 75 64 126 28 Q 177 64 228 28 Q 280 64 332 28 Q 383 64 434 28 Q 485 64 536 28" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<g fill="' + s + '" opacity="0.85"><ellipse cx="75" cy="51" rx="4.5" ry="10"/><ellipse cx="177" cy="51" rx="4.5" ry="10"/><ellipse cx="280" cy="53" rx="5.5" ry="12"/><ellipse cx="383" cy="51" rx="4.5" ry="10"/><ellipse cx="485" cy="51" rx="4.5" ry="10"/></g>' +
        '<line x1="42" y1="84" x2="42" y2="740" stroke="' + s + '" stroke-width="1.3" opacity="0.6"/>' +
        '<line x1="518" y1="84" x2="518" y2="740" stroke="' + s + '" stroke-width="1.3" opacity="0.6"/>' +
        '<path d="M 24 770 L 24 748 L 195 748 L 210 734 L 228 734 L 242 718 L 260 718 L 272 702 L 288 702 L 300 718 L 318 718 L 332 734 L 350 734 L 365 748 L 536 748 L 536 770 Z" fill="' + s + '" opacity="0.22"/>' +
        '</svg>';
    }
    if (frameType === "sikh") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="18" y="18" width="524" height="758" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<rect x="28" y="28" width="504" height="738" fill="none" stroke="' + s + '" stroke-width="0.8"/>' +
        '<path d="M 48 746 L 48 165 C 48 115, 175 110, 280 42 C 385 110, 512 115, 512 165 L 512 746 Z" fill="none" stroke="' + s + '" stroke-width="1.8"/>' +
        '<line x1="280" y1="20" x2="280" y2="42" stroke="' + s + '" stroke-width="2"/><circle cx="280" cy="22" r="3.5" fill="' + s + '"/>' +
        '</svg>';
    }
    if (frameType === "mughal") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="18" y="18" width="524" height="758" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<path d="M 46 752 L 46 185 Q 46 105 280 40 Q 514 105 514 185 L 514 752 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<path d="M 58 740 L 58 190 Q 58 120 280 56 Q 502 120 502 190 L 502 740 Z" fill="none" stroke="' + s + '" stroke-width="0.8" stroke-dasharray="5 3"/>' +
        '<g transform="translate(280, 88)"><rect x="-10" y="-10" width="20" height="20" fill="none" stroke="' + s + '" stroke-width="1.2"/><rect x="-10" y="-10" width="20" height="20" transform="rotate(45)" fill="none" stroke="' + s + '" stroke-width="1.2"/></g>' +
        '</svg>';
    }
    if (frameType === "alpana") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="14" y="14" width="532" height="766" fill="none" stroke="' + s + '" stroke-width="4"/>' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s2 + '" stroke-width="1.3"/>' +
        '<g fill="none" stroke="' + s + '" stroke-width="1.2" opacity="0.2"><circle cx="280" cy="24" r="90"/><circle cx="280" cy="24" r="64" stroke-dasharray="6 4"/><circle cx="280" cy="770" r="90"/><circle cx="280" cy="770" r="64" stroke-dasharray="6 4"/></g>' +
        '<g fill="' + s + '" opacity="0.85"><circle cx="38" cy="38" r="5"/><circle cx="522" cy="38" r="5"/><circle cx="38" cy="756" r="5"/><circle cx="522" cy="756" r="5"/></g>' +
        '</svg>';
    }
    if (frameType === "paithani") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="0" y="0" width="560" height="22" fill="' + s + '"/>' +
        '<rect x="0" y="772" width="560" height="22" fill="' + s + '"/>' +
        '<rect x="22" y="42" width="516" height="710" fill="none" stroke="' + s + '" stroke-width="1.6"/>' +
        '<rect x="30" y="50" width="500" height="694" fill="none" stroke="' + s + '" stroke-width="0.7" opacity="0.7"/>' +
        '</svg>';
    }
    if (frameType === "pichwai") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="22" y="22" width="516" height="750" fill="none" stroke="' + s + '" stroke-width="1.5"/>' +
        '<rect x="30" y="30" width="500" height="734" fill="none" stroke="' + s + '" stroke-width="0.7"/>' +
        '<g opacity="0.88"><ellipse cx="280" cy="754" rx="70" ry="16" fill="#2F5A4C" opacity="0.22"/>' +
        '<path d="M280 694 C268 714 268 734 280 746 C292 734 292 714 280 694 Z" fill="' + s2 + '"/>' +
        '<path d="M280 746 C256 736 246 716 256 704 C268 712 274 726 280 746 Z" fill="' + s2 + '" opacity="0.78"/>' +
        '<path d="M280 746 C304 736 314 716 304 704 C292 712 286 726 280 746 Z" fill="' + s2 + '" opacity="0.78"/></g>' +
        '</svg>';
    }
    if (frameType === "botanical") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="24" y="24" width="512" height="746" fill="none" stroke="' + s + '" stroke-width="1.2" opacity="0.65"/>' +
        '<g opacity="0.82"><path d="M24 148 Q74 96 150 42" fill="none" stroke="' + s2 + '" stroke-width="1.8"/>' +
        '<circle cx="60" cy="62" r="20" fill="' + s + '" opacity="0.35"/><circle cx="60" cy="62" r="11" fill="' + s + '" opacity="0.65"/></g>' +
        '<g transform="translate(560,794) rotate(180)" opacity="0.82"><path d="M24 148 Q74 96 150 42" fill="none" stroke="' + s2 + '" stroke-width="1.8"/>' +
        '<circle cx="60" cy="62" r="20" fill="' + s + '" opacity="0.35"/><circle cx="60" cy="62" r="11" fill="' + s + '" opacity="0.65"/></g>' +
        '</svg>';
    }
    if (frameType === "celestial") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<g fill="' + s + '" opacity="0.72"><circle cx="72" cy="84" r="1.6"/><circle cx="144" cy="52" r="1.2"/><circle cx="430" cy="68" r="1.8"/><circle cx="496" cy="128" r="1.2"/><circle cx="64" cy="688" r="1.4"/><circle cx="482" cy="712" r="1.8"/></g>' +
        '<polygon points="48,24 512,24 536,48 536,746 512,770 48,770 24,746 24,48" fill="none" stroke="' + s + '" stroke-width="1.4"/>' +
        '<g transform="translate(280, 64)"><path d="M-7 -15 A15 15 0 1 0 12 12 A11 11 0 1 1 -7 -15 Z" fill="' + s + '"/></g>' +
        '</svg>';
    }
    if (frameType === "artdeco") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<path d="M 48 20 L 512 20 L 512 36 L 528 36 L 528 52 L 540 52 L 540 742 L 528 742 L 528 758 L 512 758 L 512 774 L 48 774 L 48 758 L 32 758 L 32 742 L 20 742 L 20 52 L 32 52 L 32 36 L 48 36 Z" fill="none" stroke="' + s + '" stroke-width="2"/>' +
        '<rect x="38" y="42" width="484" height="710" fill="none" stroke="' + s + '" stroke-width="0.9"/>' +
        '<polygon points="280,26 292,42 280,58 268,42" fill="' + (darkBg ? "#141211" : "#FFFFFF") + '" stroke="' + s + '" stroke-width="1.6"/>' +
        '</svg>';
    }
    if (frameType === "chapel") {
      return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
        '<rect x="22" y="22" width="516" height="750" fill="none" stroke="' + s2 + '" stroke-width="1.2"/>' +
        '<path d="M 58 736 L 58 210 C 58 106, 158 60, 280 60 C 402 60, 502 106, 502 210 L 502 736" fill="none" stroke="' + s2 + '" stroke-width="1.3" opacity="0.8"/>' +
        '<g transform="translate(280, 88)" stroke="' + s + '" stroke-width="1.5" fill="none"><line x1="0" y1="-13" x2="0" y2="13"/><line x1="-8" y1="-4" x2="8" y2="-4"/></g>' +
        '</svg>';
    }
    return '<svg viewBox="0 0 560 794" preserveAspectRatio="none" width="100%" height="100%">' +
      '<line x1="34" y1="34" x2="526" y2="34" stroke="' + s2 + '" stroke-width="1.6"/>' +
      '<line x1="34" y1="40" x2="526" y2="40" stroke="' + s2 + '" stroke-width="0.5"/>' +
      '<line x1="34" y1="754" x2="526" y2="754" stroke="' + s2 + '" stroke-width="0.5"/>' +
      '<line x1="34" y1="760" x2="526" y2="760" stroke="' + s2 + '" stroke-width="1.6"/>' +
      '</svg>';
  }

  function renderEventsHtml(events, layout) {
    if (layout === "timeline") {
      return '<div class="c-events-timeline">' + events.map(function (ev) {
        return '<div class="c-tl-row">' +
          '<div class="c-tl-time"><div class="c-tl-date">' + esc(ev.date) + '</div><div class="c-tl-hr">' + esc(ev.time) + '</div></div>' +
          '<div class="c-tl-dotcol"><span class="c-tl-dot"></span></div>' +
          '<div class="c-tl-info"><div class="c-ev-name">' + esc(ev.name) + '</div><div class="c-ev-meta">' + esc(ev.venue) + '</div>' +
          (ev.attire ? '<div class="c-ev-attire">Attire: ' + esc(ev.attire) + '</div>' : '') + '</div></div>';
      }).join("") + '</div>';
    }
    if (layout === "grid") {
      return '<div class="c-events-grid">' + events.map(function (ev, i) {
        return '<div class="c-grid-item">' +
          '<div class="c-grid-idx">0' + (i + 1) + '</div>' +
          '<div class="c-ev-name">' + esc(ev.name) + '</div>' +
          '<div class="c-ev-meta" style="font-weight:600; margin-top:0.6mm;">' + esc(ev.date) + ' &bull; ' + esc(ev.time) + '</div>' +
          '<div class="c-ev-meta" style="margin-top:0.8mm;">' + esc(ev.venue) + '</div>' +
          (ev.attire ? '<div class="c-ev-attire">' + esc(ev.attire) + '</div>' : '') + '</div>';
      }).join("") + '</div>';
    }
    return '<div class="c-events-cards">' + events.map(function (ev) {
      return '<div class="c-ev-card">' +
        '<div class="c-ev-top"><span class="c-ev-name">' + esc(ev.name) + '</span><span class="c-ev-pill">' + esc(ev.date) + '</span></div>' +
        '<div class="c-ev-meta">' + esc(ev.time) + ' &nbsp;&bull;&nbsp; ' + esc(ev.venue) + '</div>' +
        (ev.attire ? '<div class="c-ev-attire">Dress Code: ' + esc(ev.attire) + '</div>' : '') + '</div>';
    }).join("") + '</div>';
  }

  function renderHtmlPages(mountEl, theme, data, unlocked) {
    var blessing = (data.blessing && data.blessing !== window.SHUBH_DEFAULT_DATA.blessing) ? data.blessing : theme.blessing;
    var coverInk = theme.isDarkCover ? theme.inkLight : theme.inkDark;
    var coverTitle = theme.isDarkCover ? theme.accentLight : theme.inkDark;
    var innerInk = theme.isDarkInner ? theme.inkLight : theme.inkDark;
    var innerSurface = theme.isDarkInner ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.82)";
    var innerBorder = theme.isDarkInner ? "rgba(255,255,255,0.18)" : "rgba(197,155,67,0.42)";
    var rsvpInk = theme.isDarkRsvp ? theme.inkLight : theme.inkDark;
    var rsvpSurface = theme.isDarkRsvp ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.84)";
    var rsvpBorder = theme.isDarkRsvp ? "rgba(255,255,255,0.2)" : "rgba(197,155,67,0.42)";

    var f1 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkCover);
    var f2 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkInner);
    var f3 = buildFrameSvg(theme.frame, theme.accent, theme.accentLight, theme.isDarkRsvp);
    var wm = unlocked ? "" : '<div class="watermark-layer"><div class="watermark-text">SHUBHINVITE PREVIEW</div><div class="watermark-text">UNLOCK TO DOWNLOAD</div></div>';

    var scale = ((data.photoZoom || 100) / 100).toFixed(2);
    var posY = data.photoPosY !== undefined ? data.photoPosY : 35;
    var shape = data.photoShape || "arch";
    var photoHtml = data.photoDataUrl
      ? '<div class="card-photo-inner shape-' + shape + '"><img src="' + data.photoDataUrl + '" style="object-position:50% ' + posY + '%; transform:scale(' + scale + ');" alt="Couple"/></div>'
      : '<div style="margin:2mm auto; font-family:\'Cormorant Garamond\',serif; font-size:18pt; color:' + theme.accent + '; letter-spacing:0.15em;">&#10048; ' + esc((data.brideName || "A")[0] + " & " + (data.groomName || "V")[0]) + ' &#10048;</div>';

    var fontCls = "font-" + theme.font;
    mountEl.innerHTML =
      '<section class="pdf-page ' + fontCls + '" style="background:linear-gradient(160deg,' + theme.bg1 + ' 0%,' + theme.bg2 + ' 100%); color:' + coverInk + '; --card-accent:' + theme.accent + ';">' +
        '<div class="page-layer-frame">' + f1 + '</div>' + wm +
        '<div class="page-content">' +
          '<div class="c-blessing" style="color:' + (theme.isDarkCover ? theme.accentLight : theme.accent) + ';">' + esc(blessing) + '</div>' +
          photoHtml +
          '<div>' +
            '<p class="c-host">' + esc(data.hostLine) + '</p>' +
            '<p class="c-invite" style="color:' + (theme.isDarkCover ? theme.accentLight : theme.accent) + ';">' + esc(data.inviteLine) + '</p>' +
            '<h1 class="c-couple" style="color:' + coverTitle + ';">' + esc(data.brideName) + '<br/><span class="c-amp" style="color:' + theme.accent + ';">&amp;</span><br/>' + esc(data.groomName) + '</h1>' +
          '</div>' +
          '<div>' +
            '<div class="c-date-ribbon"><div class="c-date-main" style="color:' + coverTitle + ';">' + esc(data.weddingDate) + '</div><div class="c-date-sub">' + esc(data.weddingTime) + '</div></div>' +
            '<div class="c-venue"><strong style="color:' + coverTitle + ';">' + esc(data.venueName) + '</strong>' + esc(data.venueAddress) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="page-number-tag">Page 01 &bull; Invitation</div>' +
      '</section>' +
      '<section class="pdf-page ' + fontCls + '" style="background:' + theme.innerBg + '; color:' + innerInk + '; --card-accent:' + theme.accent + '; --card-surface:' + innerSurface + '; --card-border:' + innerBorder + '; --card-pill-ink:' + (theme.isDarkInner ? "#161108" : "#FFFFFF") + ';">' +
        '<div class="page-layer-frame">' + f2 + '</div>' + wm +
        '<div class="page-content">' +
          '<div><div class="c-kicker" style="color:' + theme.accent + ';">Celebration Schedule</div><h2 class="c-heading" style="color:' + (theme.isDarkInner ? theme.accentLight : innerInk) + ';">Wedding Festivities</h2><div style="font-size:8.5pt; opacity:0.8;">' + esc(data.brideName + " & " + data.groomName) + '</div></div>' +
          renderEventsHtml(data.events, theme.layout) +
          '<div class="c-venue"><strong style="font-size:9.5pt; color:' + theme.accent + ';">Dress Code</strong>' + esc(data.dressCode) + '</div>' +
        '</div>' +
        '<div class="page-number-tag">Page 02 &bull; Itinerary</div>' +
      '</section>' +
      '<section class="pdf-page ' + fontCls + '" style="background:' + theme.rsvpBg + '; color:' + rsvpInk + '; --card-accent:' + theme.accent + '; --card-surface:' + rsvpSurface + '; --card-border:' + rsvpBorder + ';">' +
        '<div class="page-layer-frame">' + f3 + '</div>' + wm +
        '<div class="page-content">' +
          '<div><div class="c-kicker" style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">With Love &amp; Warmth</div><h2 class="c-heading" style="color:' + (theme.isDarkRsvp ? theme.accentLight : rsvpInk) + ';">' + esc(data.rsvpTitle) + '</h2></div>' +
          '<div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">' + esc(data.brideName + " " + data.brideSurname) + '</h4><p>' + esc(data.brideParents) + '</p></div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">' + esc(data.groomName + " " + data.groomSurname) + '</h4><p>' + esc(data.groomParents) + '</p></div>' +
            '<div class="c-family-box"><h4 style="color:' + (theme.isDarkRsvp ? theme.accentLight : theme.accent) + ';">Venue &amp; Contact</h4><p><strong>' + esc(data.venueName) + '</strong></p><p>' + esc(data.venueAddress) + '</p><p style="margin-top:2mm; font-weight:700;">' + esc(data.rsvpPhone) + '</p></div>' +
          '</div>' +
          '<div><p style="font-size:8.2pt; line-height:1.5; opacity:0.9; max-width:94mm; margin:0 auto 3mm;">' + esc(data.rsvpNote) + '</p><div class="c-hashtag" style="color:' + (theme.isDarkRsvp ? theme.accentLight : rsvpInk) + ';">' + esc(data.hashtag) + '</div></div>' +
        '</div>' +
        '<div class="page-number-tag">Page 03 &bull; RSVP</div>' +
      '</section>';
  }

  function getCanvasFont(fontKey) {
    if (fontKey === "cinzel") return '"Cinzel Decorative", "Cinzel", Georgia, serif';
    if (fontKey === "yeseva") return '"Yeseva One", Georgia, serif';
    if (fontKey === "script") return '"Great Vibes", "Cormorant Garamond", Georgia, serif';
    if (fontKey === "deco") return '"Poiret One", "Plus Jakarta Sans", sans-serif';
    if (fontKey === "editorial") return '"Bodoni Moda", Georgia, serif';
    return '"Playfair Display", Georgia, serif';
  }

  function drawWrappedText(ctx, text, cx, y, maxW, lineH) {
    var words = String(text || "").split(/\s+/);
    var line = "";
    var currY = y;
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + " " + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        ctx.fillText(line, cx, currY);
        line = words[i];
        currY += lineH;
      } else {
        line = test;
      }
    }
    if (line) {
      ctx.fillText(line, cx, currY);
      currY += lineH;
    }
    return currY;
  }

  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawCanvasFrame(ctx, theme, isDark, W, H) {
    ctx.save();
    ctx.strokeStyle = theme.accent;
    ctx.fillStyle = theme.accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(36, 36, W - 72, H - 72);
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.72;
    ctx.strokeRect(54, 54, W - 108, H - 108);
    ctx.globalAlpha = 1;

    if (theme.frame === "jharokha" || theme.frame === "sikh" || theme.frame === "mughal" || theme.frame === "chapel") {
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(96, H - 84);
      ctx.lineTo(96, 330);
      ctx.quadraticCurveTo(96, 170, W / 2, 82);
      ctx.quadraticCurveTo(W - 96, 170, W - 96, 330);
      ctx.lineTo(W - 96, H - 84);
      ctx.closePath();
      ctx.stroke();
    } else if (theme.frame === "temple" || theme.frame === "paithani") {
      ctx.fillRect(0, 0, W, 42);
      ctx.fillRect(0, H - 42, W, 42);
    } else if (theme.frame === "celestial" || theme.frame === "artdeco") {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W / 2, 54); ctx.lineTo(W / 2 + 24, 82); ctx.lineTo(W / 2, 110); ctx.lineTo(W / 2 - 24, 82);
      ctx.closePath();
      ctx.fillStyle = isDark ? theme.bg2 : "#FFFFFF";
      ctx.fill(); ctx.stroke();
    } else {
      ctx.globalAlpha = 0.24;
      ctx.fillStyle = theme.accentLight || theme.accent;
      ctx.beginPath(); ctx.arc(72, 72, 92, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(W - 72, H - 72, 92, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function loadImageAsync(src) {
    return new Promise(function (resolve) {
      if (!src) { resolve(null); return; }
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }

  function renderPageCanvas(pageIdx, theme, data, imgObj) {
    var canvas = document.createElement("canvas");
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    var ctx = canvas.getContext("2d");
    var W = CANVAS_W, H = CANVAS_H, cx = W / 2;
    var displayFont = getCanvasFont(theme.font);
    var sansFont = '"Plus Jakarta Sans", Arial, sans-serif';
    var serifFont = '"Cormorant Garamond", Georgia, serif';

    var grad = ctx.createLinearGradient(0, 0, W * 0.6, H);
    if (pageIdx === 0) { grad.addColorStop(0, theme.bg1); grad.addColorStop(1, theme.bg2); }
    else if (pageIdx === 1) { grad.addColorStop(0, theme.innerBg); grad.addColorStop(1, theme.innerBg); }
    else { grad.addColorStop(0, theme.rsvpBg); grad.addColorStop(1, theme.rsvpBg); }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    var isDark = pageIdx === 0 ? theme.isDarkCover : (pageIdx === 1 ? theme.isDarkInner : theme.isDarkRsvp);
    var ink = isDark ? theme.inkLight : theme.inkDark;
    var titleCol = isDark ? theme.accentLight : theme.inkDark;
    var accentCol = isDark ? theme.accentLight : theme.accent;

    drawCanvasFrame(ctx, theme, isDark, W, H);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (pageIdx === 0) {
      var blessing = (data.blessing && data.blessing !== window.SHUBH_DEFAULT_DATA.blessing) ? data.blessing : theme.blessing;
      ctx.fillStyle = accentCol;
      ctx.font = "600 28px " + serifFont;
      ctx.fillText(blessing, cx, 185);

      var nextY = 235;
      if (imgObj) {
        var shape = data.photoShape || "arch";
        var boxW = shape === "circle" ? 310 : (shape === "oval" ? 280 : 300);
        var boxH = shape === "circle" ? 310 : (shape === "square" ? 320 : 365);
        var x = cx - boxW / 2, y = 235;
        ctx.save();
        ctx.beginPath();
        if (shape === "circle") ctx.arc(cx, y + boxH / 2, boxW / 2, 0, Math.PI * 2);
        else if (shape === "oval") ctx.ellipse(cx, y + boxH / 2, boxW / 2, boxH / 2, 0, 0, Math.PI * 2);
        else if (shape === "square") drawRoundRect(ctx, x, y, boxW, boxH, 34);
        else {
          var r = boxW / 2;
          ctx.moveTo(x, y + boxH - 18); ctx.lineTo(x, y + r); ctx.arc(cx, y + r, r, Math.PI, 0, false);
          ctx.lineTo(x + boxW, y + boxH - 18); ctx.quadraticCurveTo(x + boxW, y + boxH, x + boxW - 18, y + boxH);
          ctx.lineTo(x + 18, y + boxH); ctx.quadraticCurveTo(x, y + boxH, x, y + boxH - 18);
        }
        ctx.closePath();
        ctx.save();
        ctx.clip();
        var iw = imgObj.naturalWidth || 400, ih = imgObj.naturalHeight || 480;
        var zoom = (data.photoZoom || 100) / 100;
        var sc = Math.max(boxW / iw, boxH / ih) * zoom;
        var dw = iw * sc, dh = ih * sc;
        var posY = (data.photoPosY !== undefined ? data.photoPosY : 35) / 100;
        ctx.drawImage(imgObj, x + (boxW - dw) / 2, y + (boxH - dh) * posY, dw, dh);
        ctx.restore();
        ctx.strokeStyle = theme.accent; ctx.lineWidth = 7; ctx.stroke();
        ctx.restore();
        nextY = y + boxH + 55;
      } else {
        ctx.fillStyle = theme.accent;
        ctx.font = "700 48px " + serifFont;
        ctx.fillText((data.brideName || "A")[0] + " & " + (data.groomName || "V")[0], cx, 320);
        nextY = 430;
      }

      ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "600 22px " + sansFont;
      nextY = drawWrappedText(ctx, data.hostLine.toUpperCase(), cx, nextY, 820, 32) + 22;
      ctx.globalAlpha = 1; ctx.fillStyle = accentCol; ctx.font = "italic 34px " + serifFont;
      ctx.fillText(data.inviteLine, cx, nextY);
      nextY += 86;

      var nameSize = theme.font === "script" ? 96 : 74;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nameSize + "px " + displayFont;
      ctx.fillText(data.brideName, cx, nextY); nextY += 68;
      ctx.fillStyle = theme.accent; ctx.font = "italic 54px " + serifFont;
      ctx.fillText("&", cx, nextY); nextY += 68;
      ctx.fillStyle = titleCol; ctx.font = "700 " + nameSize + "px " + displayFont;
      ctx.fillText(data.groomName, cx, nextY);

      var ribY = H - 350;
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(210, ribY - 46); ctx.lineTo(W - 210, ribY - 46); ctx.moveTo(210, ribY + 52); ctx.lineTo(W - 210, ribY + 52); ctx.stroke();
      ctx.fillStyle = titleCol; ctx.font = "700 34px " + displayFont; ctx.fillText(data.weddingDate, cx, ribY - 8);
      ctx.fillStyle = ink; ctx.font = "600 22px " + sansFont; ctx.fillText(data.weddingTime.toUpperCase(), cx, ribY + 28);
      ctx.fillStyle = titleCol; ctx.font = "700 32px " + serifFont; ctx.fillText(data.venueName, cx, H - 220);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.85; ctx.font = "500 22px " + sansFont;
      drawWrappedText(ctx, data.venueAddress, cx, H - 178, 800, 30);
      ctx.globalAlpha = 1;
    } else if (pageIdx === 1) {
      ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText("CELEBRATION SCHEDULE", cx, 175);
      ctx.fillStyle = titleCol; ctx.font = "700 58px " + displayFont; ctx.fillText("Wedding Festivities", cx, 240);
      ctx.fillStyle = ink; ctx.globalAlpha = 0.8; ctx.font = "600 24px " + sansFont; ctx.fillText(data.brideName + " & " + data.groomName, cx, 296); ctx.globalAlpha = 1;
      var cardFill = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.88)";
      var cardStroke = isDark ? "rgba(255,255,255,0.22)" : "rgba(197,155,67,0.45)";
      var y = 370;
      data.events.slice(0, 4).forEach(function (ev) {
        var x = 140, w = W - 280, h = 220;
        ctx.save(); drawRoundRect(ctx, x, y, w, h, 18); ctx.fillStyle = cardFill; ctx.fill(); ctx.strokeStyle = cardStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = theme.accent; ctx.fillRect(x, y + 14, 10, h - 28);
        ctx.textAlign = "left"; ctx.fillStyle = titleCol; ctx.font = "700 36px " + serifFont; ctx.fillText(ev.name, x + 36, y + 54);
        ctx.textAlign = "right"; ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText(ev.date + "  •  " + ev.time, x + w - 32, y + 54);
        ctx.textAlign = "left"; ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "500 24px " + sansFont; ctx.fillText(ev.venue, x + 36, y + 114);
        if (ev.attire) { ctx.fillStyle = accentCol; ctx.font = "italic 24px " + serifFont; ctx.fillText("Dress Code: " + ev.attire, x + 36, y + 166); }
        ctx.restore();
        y += 252;
      });
      ctx.fillStyle = accentCol; ctx.font = "700 24px " + sansFont; ctx.fillText("DRESS CODE", cx, H - 205);
      ctx.fillStyle = ink; ctx.font = "500 24px " + sansFont; ctx.fillText(data.dressCode, cx, H - 165);
    } else {
      ctx.fillStyle = accentCol; ctx.font = "700 22px " + sansFont; ctx.fillText("WITH LOVE & WARMTH", cx, 180);
      ctx.fillStyle = titleCol; ctx.font = "700 52px " + displayFont; ctx.fillText(data.rsvpTitle, cx, 248);
      var blocks = [
        { title: data.brideName + " " + data.brideSurname, lines: [data.brideParents] },
        { title: data.groomName + " " + data.groomSurname, lines: [data.groomParents] },
        { title: "Venue & Contact", lines: [data.venueName, data.venueAddress, data.rsvpPhone] }
      ];
      var cFill = isDark ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.88)";
      var cStroke = isDark ? "rgba(255,255,255,0.22)" : "rgba(197,155,67,0.45)";
      var by = 360;
      blocks.forEach(function (b, idx) {
        var h = idx === 2 ? 290 : 210, x = 150, w = W - 300;
        ctx.save(); drawRoundRect(ctx, x, by, w, h, 22); ctx.fillStyle = cFill; ctx.fill(); ctx.strokeStyle = cStroke; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = accentCol; ctx.font = "700 36px " + serifFont; ctx.fillText(b.title, cx, by + 62);
        ctx.fillStyle = ink; ctx.font = "500 23px " + sansFont;
        var ly = by + 120;
        b.lines.forEach(function (ln) { ly = drawWrappedText(ctx, ln, cx, ly, w - 80, 34) + 12; });
        ctx.restore();
        by += h + 42;
      });
      ctx.fillStyle = ink; ctx.globalAlpha = 0.88; ctx.font = "500 23px " + sansFont;
      drawWrappedText(ctx, data.rsvpNote, cx, H - 280, 820, 34); ctx.globalAlpha = 1;
      drawRoundRect(ctx, cx - 210, H - 205, 420, 68, 34);
      ctx.strokeStyle = theme.accent; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = titleCol; ctx.font = "700 26px " + sansFont; ctx.fillText(data.hashtag, cx, H - 171);
    }

    ctx.fillStyle = ink; ctx.globalAlpha = 0.5; ctx.font = "600 18px " + sansFont;
    ctx.fillText(["PAGE 01 • INVITATION", "PAGE 02 • ITINERARY", "PAGE 03 • RSVP"][pageIdx], cx, H - 78);
    ctx.globalAlpha = 1;
    return canvas;
  }

  function dataUrlToBytes(url) {
    var b64 = url.split(",")[1];
    var bin = atob(b64);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function buildMultiPagePdfBlob(jpegs) {
    var enc = new TextEncoder();
    var chunks = [];
    var offsets = [0];
    var totalLen = 0;

    function pushStr(s) { var b = enc.encode(s); chunks.push(b); totalLen += b.length; }
    function pushBytes(u8) { chunks.push(u8); totalLen += u8.length; }
    function startObj(num) { offsets.push(totalLen); pushStr(num + " 0 obj\n"); }

    pushStr("%PDF-1.4\n");
    pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));

    var n = jpegs.length;
    var kids = jpegs.map(function (_, i) { return (3 + i * 3) + " 0 R"; }).join(" ");
    startObj(1); pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");
    startObj(2); pushStr("<< /Type /Pages /Kids [" + kids + "] /Count " + n + " >>\nendobj\n");

    var pw = "419.53", ph = "595.28";
    jpegs.forEach(function (item, i) {
      var pObj = 3 + i * 3, cObj = 4 + i * 3, imObj = 5 + i * 3;
      startObj(pObj);
      pushStr("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pw + " " + ph + "] /Resources << /XObject << /Im0 " + imObj + " 0 R >> >> /Contents " + cObj + " 0 R >>\nendobj\n");
      var content = "q\n" + pw + " 0 0 " + ph + " 0 0 cm\n/Im0 Do\nQ\n";
      startObj(cObj);
      pushStr("<< /Length " + content.length + " >>\nstream\n" + content + "endstream\nendobj\n");
      startObj(imObj);
      pushStr("<< /Type /XObject /Subtype /Image /Width " + item.width + " /Height " + item.height + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + item.bytes.length + " >>\nstream\n");
      pushBytes(item.bytes);
      pushStr("\nendstream\nendobj\n");
    });

    var xrefPos = totalLen;
    var totalObjs = 2 + n * 3 + 1;
    pushStr("xref\n0 " + totalObjs + "\n0000000000 65535 f \n");
    for (var i = 1; i < offsets.length; i++) {
      pushStr(String(offsets[i]).padStart(10, "0") + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF");
    return new Blob(chunks, { type: "application/pdf" });
  }

  function triggerDownload(blobOrUrl, filename) {
    var a = document.createElement("a");
    var url = blobOrUrl instanceof Blob ? URL.createObjectURL(blobOrUrl) : blobOrUrl;
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    if (blobOrUrl instanceof Blob) setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  async function downloadPdf(theme, data) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await loadImageAsync(data.photoDataUrl);
    var jpegs = [0, 1, 2].map(function (idx) {
      var cv = renderPageCanvas(idx, theme, data, imgObj);
      return { width: cv.width, height: cv.height, bytes: dataUrlToBytes(cv.toDataURL("image/jpeg", 0.92)) };
    });
    var blob = buildMultiPagePdfBlob(jpegs);
    var fname = (data.brideName + "-Weds-" + data.groomName + "-" + theme.slug + ".pdf").replace(/[^a-zA-Z0-9._-]/g, "-");
    triggerDownload(blob, fname);
  }

  async function downloadPng(theme, data) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await loadImageAsync(data.photoDataUrl);
    var cv = renderPageCanvas(0, theme, data, imgObj);
    var fname = (data.brideName + "-Weds-" + data.groomName + "-Cover-" + theme.slug + ".png").replace(/[^a-zA-Z0-9._-]/g, "-");
    triggerDownload(cv.toDataURL("image/png"), fname);
  }

  /* In-Browser 9:16 Animated Invitation Video Exporter (Canvas + MediaRecorder) */
  async function exportVideoReel(theme, data, onProgress) {
    if (typeof MediaRecorder === "undefined") {
      throw new Error("MediaRecorder is not supported in this browser.");
    }
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    var imgObj = await loadImageAsync(data.photoDataUrl);
    var pages = [0, 1, 2].map(function (idx) { return renderPageCanvas(idx, theme, data, imgObj); });

    var vidCanvas = document.createElement("canvas");
    vidCanvas.width = 720;
    vidCanvas.height = 1280;
    var vctx = vidCanvas.getContext("2d");

    var stream = vidCanvas.captureStream(30);
    var mime = MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9" : "video/webm";
    var recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 3500000 });
    var chunks = [];
    recorder.ondataavailable = function (e) { if (e.data && e.data.size > 0) chunks.push(e.data); };

    return new Promise(function (resolve, reject) {
      recorder.onstop = function () {
        var blob = new Blob(chunks, { type: "video/webm" });
        var fname = (data.brideName + "-Weds-" + data.groomName + "-Reel.webm").replace(/[^a-zA-Z0-9._-]/g, "-");
        triggerDownload(blob, fname);
        resolve(fname);
      };
      recorder.onerror = reject;
      recorder.start();

      var totalMs = 9000; // 3 seconds per page (3-scene animated reel)
      var startTime = performance.now();

      function drawFrame(now) {
        var elapsed = now - startTime;
        var pct = Math.min(1, elapsed / totalMs);
        if (onProgress) onProgress(Math.round(pct * 100));

        var sceneIdx = Math.min(2, Math.floor(elapsed / 3000));
        var sceneT = (elapsed % 3000) / 3000;
        var src = pages[sceneIdx];

        // Royal gradient backdrop
        var g = vctx.createLinearGradient(0, 0, 720, 1280);
        g.addColorStop(0, theme.bg1); g.addColorStop(1, theme.bg2);
        vctx.fillStyle = g;
        vctx.fillRect(0, 0, 720, 1280);

        // Gentle Ken Burns zoom + smooth fade-in
        var zoom = 1 + sceneT * 0.05;
        var alpha = sceneT < 0.15 ? sceneT / 0.15 : (sceneT > 0.88 ? (1 - sceneT) / 0.12 : 1);
        vctx.save();
        vctx.globalAlpha = Math.max(0, Math.min(1, alpha));
        var drawW = 660 * zoom;
        var drawH = (660 * (CANVAS_H / CANVAS_W)) * zoom;
        vctx.drawImage(src, (720 - drawW) / 2, (1280 - drawH) / 2, drawW, drawH);
        vctx.restore();

        // Subtle floating gold dust particles
        vctx.fillStyle = theme.accentLight || "#E7CA84";
        for (var p = 0; p < 14; p++) {
          var px = (p * 97 + elapsed * 0.03) % 720;
          var py = (1280 - ((p * 131 + elapsed * 0.06) % 1280));
          vctx.globalAlpha = 0.45;
          vctx.beginPath(); vctx.arc(px, py, 2 + (p % 3), 0, Math.PI * 2); vctx.fill();
        }
        vctx.globalAlpha = 1;

        if (elapsed < totalMs) {
          requestAnimationFrame(drawFrame);
        } else {
          recorder.stop();
        }
      }
      requestAnimationFrame(drawFrame);
    });
  }

  return {
    buildFrameSvg: buildFrameSvg,
    renderHtmlPages: renderHtmlPages,
    downloadPdf: downloadPdf,
    downloadPng: downloadPng,
    exportVideoReel: exportVideoReel
  };
})();
