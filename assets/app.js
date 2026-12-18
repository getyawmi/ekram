(function () {
  var S = window.SITE || {};
  var wa = 'https://wa.me/' + S.whatsapp + '?text=' + encodeURIComponent(S.waMessage || '');

  ['waBar', 'waMain'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.href = wa;
    el.target = '_blank';
    el.rel = 'noopener';
  });

  var ph = document.getElementById('phoneTxt');
  if (ph && S.phoneDisplay) ph.textContent = S.phoneDisplay;

  var about = document.getElementById('aboutText');
  if (about && S.about) about.textContent = S.about;

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = String(new Date().getFullYear());

  /* رسومات المشاريع — كلها SVG متولّد بكود، ومفيش أي صورة من النت.
     أول ما تتحط صورة حقيقية في img، هي اللي بتظهر مكان الرسمة. */
  var PLATE = {
    p1: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#1b1f3b"/>' +
      '<circle cx="400" cy="380" r="240" fill="#d8ff3e"/>' +
      '<circle cx="400" cy="380" r="118" fill="#1b1f3b"/>' +
      '<rect x="282" y="380" width="236" height="236" fill="#d8ff3e"/>' +
      '<rect x="110" y="740" width="580" height="30" rx="15" fill="#f4f1e8"/>' +
      '<rect x="110" y="796" width="330" height="16" rx="8" fill="#f4f1e8" opacity=".45"/>' +
      '<circle cx="640" cy="804" r="22" fill="#d8ff3e"/></svg>',

    p2: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#f3e7d3"/>' +
      '<rect x="80" y="90" width="300" height="300" fill="#c85a3c"/>' +
      '<rect x="410" y="90" width="310" height="132" fill="#241a14"/>' +
      '<rect x="410" y="258" width="310" height="132" fill="#c85a3c" opacity=".38"/>' +
      '<rect x="80" y="430" width="640" height="3" fill="#241a14"/>' +
      '<rect x="80" y="470" width="520" height="34" rx="6" fill="#241a14"/>' +
      '<rect x="80" y="524" width="640" height="18" rx="6" fill="#241a14" opacity=".35"/>' +
      '<rect x="80" y="560" width="430" height="18" rx="6" fill="#241a14" opacity=".35"/>' +
      '<rect x="80" y="640" width="190" height="190" fill="#241a14"/>' +
      '<circle cx="470" cy="735" r="95" fill="#c85a3c"/>' +
      '<rect x="590" y="640" width="130" height="190" fill="#c85a3c" opacity=".38"/></svg>',

    p3: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#0b0b0b"/>' +
      '<rect x="100" y="110" width="600" height="230" rx="18" fill="#ff3d81"/>' +
      '<circle cx="200" cy="225" r="46" fill="#0b0b0b"/>' +
      '<rect x="280" y="185" width="330" height="26" rx="13" fill="#0b0b0b"/>' +
      '<rect x="280" y="232" width="220" height="18" rx="9" fill="#0b0b0b" opacity=".6"/>' +
      '<rect x="100" y="380" width="600" height="230" rx="18" fill="#f5f2ec"/>' +
      '<rect x="150" y="430" width="300" height="30" rx="15" fill="#0b0b0b"/>' +
      '<rect x="150" y="482" width="420" height="18" rx="9" fill="#0b0b0b" opacity=".35"/>' +
      '<rect x="150" y="518" width="360" height="18" rx="9" fill="#0b0b0b" opacity=".35"/>' +
      '<rect x="100" y="650" width="600" height="230" rx="18" fill="#ff3d81" opacity=".42"/>' +
      '<circle cx="640" cy="765" r="54" fill="#f5f2ec"/></svg>',

    p4: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#e8b23a"/>' +
      '<g fill="none" stroke="#14110e" stroke-width="9">' +
      '<rect x="230" y="230" width="340" height="340" transform="rotate(45 400 400)"/>' +
      '<rect x="290" y="290" width="220" height="220" transform="rotate(22 400 400)"/>' +
      '<circle cx="400" cy="400" r="92"/></g>' +
      '<rect x="90" y="760" width="620" height="34" rx="4" fill="#14110e"/>' +
      '<rect x="90" y="816" width="380" height="16" rx="4" fill="#14110e" opacity=".45"/></svg>',

    p5: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#17352a"/>' +
      '<rect x="170" y="300" width="460" height="520" fill="#a8e0c0"/>' +
      '<polygon points="170,300 400,190 630,300" fill="#17352a" stroke="#a8e0c0" stroke-width="8"/>' +
      '<rect x="170" y="300" width="460" height="70" fill="#17352a"/>' +
      '<rect x="240" y="440" width="320" height="120" fill="#17352a"/>' +
      '<rect x="270" y="470" width="260" height="20" rx="6" fill="#a8e0c0"/>' +
      '<rect x="270" y="506" width="180" height="14" rx="6" fill="#a8e0c0" opacity=".6"/>' +
      '<circle cx="400" cy="680" r="58" fill="#17352a"/>' +
      '<circle cx="400" cy="680" r="26" fill="#a8e0c0"/></svg>',

    p6: '<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<rect width="800" height="1000" fill="#f5f2ec"/>' +
      '<text x="400" y="270" text-anchor="middle" font-family="Naskh, serif" font-size="210" fill="#14110e">حرف</text>' +
      '<text x="400" y="470" text-anchor="middle" font-family="Naskh, serif" font-size="150" fill="#d94b3a">حرف</text>' +
      '<text x="400" y="640" text-anchor="middle" font-family="Naskh, serif" font-size="110" fill="#14110e" opacity=".55">حرف</text>' +
      '<text x="400" y="790" text-anchor="middle" font-family="Naskh, serif" font-size="74" fill="#14110e" opacity=".3">حرف</text>' +
      '<text x="400" y="900" text-anchor="middle" font-family="Naskh, serif" font-size="44" fill="#14110e" opacity=".18">حرف</text></svg>'
  };

  var wrap = document.getElementById('projects');
  if (wrap && S.projects) {
    wrap.innerHTML = S.projects.map(function (p) {
      var media = p.img
        ? '<img src="' + p.img + '" alt="' + p.t + '" loading="lazy" decoding="async">'
        : (PLATE[p.cls] || '') + '<span class="badge">نموذج مبدئي</span>';
      return '<article class="proj ' + p.cls + '">' +
        '<div class="proj-in">' +
        '<div class="proj-text">' +
        '<span class="proj-n">' + p.n + '</span>' +
        '<h2 class="proj-t">' + p.t + '</h2>' +
        '<p class="proj-sub">' + p.sub + '</p>' +
        '<p class="proj-d">' + p.d + '</p>' +
        '</div>' +
        '<div class="plate">' + media + '</div>' +
        '</div></article>';
    }).join('');
  }

  /* حركة خفيفة عند النزول — IntersectionObserver، من غير أي مكتبة */
  var items = document.querySelectorAll('.proj, .hero-in > *, .about-in > *, .contact-in > *');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* شريط التقدم */
  var bar = document.getElementById('bar');
  if (bar) {
    var tick = false;
    var upd = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, window.scrollY / h) : 0) + ')';
      tick = false;
    };
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(upd); }
    }, { passive: true });
    upd();
  }
})();
