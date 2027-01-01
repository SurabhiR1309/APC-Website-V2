
document.addEventListener("DOMContentLoaded", function () {

    const intro = document.getElementById("akshar-intro");
    const video = document.querySelector(".intro-video");

    if (!intro) return;

    if (video) {
        video.play().catch(() => {});
    }

    setTimeout(() => {
        intro.classList.add("intro-hidden");

        setTimeout(() => {
            intro.remove();
        }, 600);

    }, 2300);

});













  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const dropdownItems = document.querySelectorAll(".has-dropdown");

  // Header shadow when scrolling
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 20);
  });

  // Mobile menu open / close
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  });

  // Dropdown interaction for mobile and touch screens
  dropdownItems.forEach((item) => {
    const toggle = item.querySelector(".dropdown-toggle");

    toggle.addEventListener("click", (event) => {
      if (window.matchMedia("(max-width: 900px)").matches) {
        event.preventDefault();

        const isOpen = item.classList.contains("open");

        dropdownItems.forEach((otherItem) => {
          otherItem.classList.remove("open");
          otherItem.querySelector(".dropdown-toggle")
            .setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
          item.classList.add("open");
          toggle.setAttribute("aria-expanded", "true");
        } else {
          toggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

  // Close mobile menu after selecting a destination
  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!link.classList.contains("dropdown-toggle")) {
        mainNav.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

        dropdownItems.forEach((item) => {
          item.classList.remove("open");
          item.querySelector(".dropdown-toggle")
            .setAttribute("aria-expanded", "false");
        });
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (event) => {
    if (
      window.matchMedia("(max-width: 900px)").matches &&
      !header.contains(event.target)
    ) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");

      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        item.querySelector(".dropdown-toggle")
          .setAttribute("aria-expanded", "false");
      });
    }
  });

  // Reset mobile menu state when returning to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      mainNav.classList.remove("active");
      menuToggle.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");

      dropdownItems.forEach((item) => {
        item.classList.remove("open");
        item.querySelector(".dropdown-toggle")
          .setAttribute("aria-expanded", "false");
      });
    }
  });











const panels = document.querySelectorAll(".industry-panel");

const headingMain = document.querySelector(".heading-main");
const headingHighlight = document.querySelector(".heading-highlight");

function activatePanel(selectedPanel) {

    panels.forEach(panel => {

        const isActive = panel === selectedPanel;

        // Expand selected panel
        panel.classList.toggle("active", isActive);

        // Accessibility
        panel.setAttribute("aria-expanded", String(isActive));

        // VIDEO CONTROL
        const video = panel.querySelector("video");

        if (video) {

            if (isActive) {

                // Start active video from beginning
                video.currentTime = 0;

                const playPromise = video.play();

                if (playPromise !== undefined) {
                    playPromise.catch(() => {});
                }

            } else {

                // Freeze inactive videos
                video.pause();

            }

        }

    });

    // Get customized heading from selected panel
    const mainText = selectedPanel.dataset.heading;
    const highlightText = selectedPanel.dataset.highlight;

    // Update heading
    if (headingMain && mainText) {
        headingMain.textContent = mainText;
    }

    if (headingHighlight && highlightText) {
        headingHighlight.textContent = highlightText;
    }
}


// Panel interactions
panels.forEach(panel => {

    // Desktop hover
    panel.addEventListener("mouseenter", () => {

        if (
            window.matchMedia(
                "(min-width: 701px) and (hover: hover)"
            ).matches
        ) {
            activatePanel(panel);
        }

    });

    // Click and mobile touch
    panel.addEventListener("click", event => {

        if (event.target.closest(".panel-link")) return;

        activatePanel(panel);

    });

    // Keyboard accessibility
    panel.setAttribute("tabindex", "0");
    panel.setAttribute("role", "button");

    panel.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            activatePanel(panel);

        }

    });

});


// INITIALIZE ACTIVE PANEL
const initialPanel = document.querySelector(".industry-panel.active");

if (initialPanel) {
    activatePanel(initialPanel);
}


const video = document.getElementById("heroVideo");

video.addEventListener("loadedmetadata", function () {
    video.currentTime = 5;
});

video.addEventListener("timeupdate", function () {
    if (video.currentTime >= 17) {
        video.currentTime = 5;
        video.play();
    }
});












/* =========================================================
   AKSHAR HOME, PAGE 2: THE RIGHT HIRE
   One file for HTML, PHP and WordPress. No library needed.
   1. A short movement, once: page two slides in and the pen writes the answer.
   2. The post on the CV changes every three seconds.
   3. The page gets the full width and the right height in every site.
   Without this file everything is still visible.
========================================================= */

(function () {
  'use strict';

  /* The posts on the CV, one after the other */
  var POSTS = [
    'Consultant Cardiologist',
    'Site Engineer, EPC',
    'Chip Design Engineer',
    'Quality Head, Food',
    'Machine Learning Lead',
    'GCC Finance Lead'
  ];
  var CHANGE_TIME = 3000;      // milliseconds


  function init() {
    var section = document.getElementById('why-akshar');
    var sheets = section && section.querySelector('.apc2-sheets');
    if (!sheets || section.getAttribute('data-ready')) return;
    section.setAttribute('data-ready', 'yes');

    fitToSite(section);

    var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (noMotion || !('IntersectionObserver' in window)) return;


    /* ---------- The post on the CV ---------- */

    var post = section.querySelector('.apc2-post');
    var number = 0;
    var timer = 0;

    function nextPost() {
      post.classList.add('apc2-out');
      setTimeout(function () {
        number = (number + 1) % POSTS.length;
        post.textContent = POSTS[number];
        post.classList.remove('apc2-out');
      }, 320);
    }


    /* ---------- The movement ---------- */

    // If this file comes late (some speed plugins in WordPress do that)
    // and the visitor already reads the page, nothing is hidden again.
    var box = sheets.getBoundingClientRect();
    var late = document.readyState === 'complete' && box.top < window.innerHeight && box.bottom > 0;
    var played = late;
    if (!played) section.classList.add('apc2-wait');

    new IntersectionObserver(function (entries) {
      var inView = entries[entries.length - 1].isIntersecting;

      if (inView && !played) {
        played = true;
        section.classList.add('apc2-run');
        setTimeout(function () { section.classList.remove('apc2-wait', 'apc2-run'); }, 2900);
      }

      clearInterval(timer);
      if (inView) timer = setInterval(nextPost, CHANGE_TIME);
    }, { threshold: 0.2 }).observe(sheets);
  }


  /* ---------- Full width and exactly one screen, whatever site stands around it ---------- */

  function fitToSite(section) {
    var page = document.documentElement;

    // A theme may put the page into a narrow column: go to the full width of the window
    function fitWidth() {
      var style = section.style;
      style.width = style.maxWidth = style.marginLeft = '';
      openBoxes();
      var box = section.getBoundingClientRect();
      if (box.width > page.clientWidth - 0.2 && Math.abs(box.left) < 0.2) return;
      style.setProperty('max-width', 'none', 'important');
      style.setProperty('width', page.clientWidth + 'px', 'important');
      style.setProperty('margin-left', -box.left + 'px', 'important');
      var rest = section.getBoundingClientRect().left;
      if (Math.abs(rest) > 0.5) style.setProperty('margin-left', -box.left - rest + 'px', 'important');
    }

    // Some themes cut off everything outside their column ("overflow: hidden"). Not here.
    function openBoxes() {
      for (var box = section.parentElement; box && box !== document.body; box = box.parentElement) {
        var css = getComputedStyle(box);
        if (css.overflowX !== 'hidden' && css.overflowY !== 'hidden') continue;
        if (box.clientWidth < page.clientWidth - 1) {
          if (css.display === 'block') box.style.setProperty('display', 'flow-root', 'important');
          box.style.setProperty('overflow', 'visible', 'important');
        } else {
          box.style.setProperty('overflow', 'clip', 'important');
        }
      }
    }

    // Height of the menu that stays at the top of the screen
    function menuHeight() {
      var list = [].slice.call(document.querySelectorAll('header, nav, #wpadminbar, [class*="header"]'));
      var top = document.elementFromPoint(window.innerWidth / 2, 2);
      for (; top && top !== document.body && top !== page; top = top.parentElement) list.push(top);

      return list.reduce(function (height, menu) {
        var css = getComputedStyle(menu);
        var box = menu.getBoundingClientRect();
        var start = css.position === 'fixed' ? Math.max(0, box.top) : css.position === 'sticky' ? parseFloat(css.top) : NaN;
        if (isNaN(start) || start > window.innerHeight * 0.3 || section.contains(menu)) return height;
        if (box.width < window.innerWidth * 0.6 || box.height > window.innerHeight * 0.35) return height;
        return Math.max(height, start + box.height);
      }, 0);
    }

    var menu = 0;

    function fit() {
      menu = Math.round(menuHeight());
      var space = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0; // the site may already keep a space
      fitWidth();
      section.style.setProperty('--header', menu + 'px');
      section.style.scrollMarginTop = menu - space + 'px'; // a menu link ends exactly below the menu
    }

    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);

    // Some menus get smaller on the way down: look again when the scrolling stops
    var timer = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { if (Math.round(menuHeight()) !== menu) fit(); }, 250);
    }, { passive: true });
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
















/* =========================================================
   AKSHAR HOME, PAGE 4: OUR NETWORK
   One file for HTML, PHP and WordPress. No library needed.
   1. The map of India: one orange, 13 lines. It is drawn here, no picture is loaded.
   2. A click on a department changes the number (data-count in the HTML).
   3. Until someone clicks, the page goes through all boxes by itself, one by one.
      It stops as soon as the visitor scrolls away.
   4. The page gets the full width and the right height in every site.
========================================================= */

(function () {
  'use strict';

  /* India in dots. "rows": first dot, how many dots, first dot, how many ...
     "extra": the two dots of Lakshadweep. Do not change this line. */
  var MAP = {"extra":[[114,885],[124,964]],"w":870.9,"d":10.664,"ox":-0.5,"oy":-0.3,"rows":[[],[18,5],[17,7],[15,10],[16,10],[17,9,31,2],[19,9,30,6],[18,17],[19,16],[18,17],[18,16],[17,16],[18,14],[18,14],[18,14],[18,15],[20,14],[20,13],[22,9],[20,11],[20,11],[20,11],[20,13],[19,15],[19,16],[18,18],[17,20,78,1],[16,20,74,2,77,2],[16,20,74,6],[15,20,72,7],[14,21,71,11],[13,22,70,12],[13,24,70,11],[7,2,12,26,57,2,66,14,81,1],[7,34,57,2,68,11],[6,36,57,2,68,10],[6,42,57,2,68,9],[5,43,57,4,62,14],[7,44,57,20],[7,51,59,17],[7,51,62,14],[8,50,62,13],[9,51,62,14],[9,49,70,6],[9,49,69,7],[9,48,69,6],[3,2,7,1,9,51,68,5,74,1],[1,58,66,7],[2,57,67,2,70,3],[2,57,67,1,70,3],[3,58,70,3],[4,1,7,53,70,2],[7,54,71,2],[3,57,71,1],[4,54,59,2],[4,7,13,44,58,1],[5,7,14,42,59,1],[5,6,13,42],[7,4,14,41],[14,41],[14,41],[13,41],[13,40],[13,37],[13,37],[13,36],[14,35],[13,35],[14,33],[14,32],[14,31],[14,30],[15,28],[14,27],[15,27],[14,27],[15,24],[15,23],[16,20],[16,19],[17,18],[16,19],[18,17],[17,18],[18,17],[18,17,74,1],[19,16,74,1],[18,17,74,1],[19,17,74,1],[19,16],[19,16,74,1],[19,15],[21,13],[21,13],[22,12],[21,13],[22,12],[22,12],[23,10],[22,10],[23,9,75,1],[23,8],[24,7],[23,6],[25,4],[25,3],[],[78,1],[79,1]]};
  var MAP_HEIGHT = 1000;

  /* The 13 lines start here, spread over the whole country: Jammu & Kashmir, Punjab,
     Rajasthan, Uttar Pradesh, Assam, West Bengal, Gujarat, Madhya Pradesh, Chhattisgarh,
     Maharashtra, Telangana, Karnataka, Tamil Nadu. */
  var PLACES = [[215,101],[268,215],[236,342],[451,396],[711,355],[618,481],[134,467],[282,465],[412,532],[215,576],[313,661],[281,809],[298,913]];

  var ORANGE = '#f7a126';      // the map: one colour, one size of dot
  var WHITE = '#ffffff';       // the lines
  var NAVY = '#0f2c47';

  var START_YEAR = 2019;       // Akshar started on 1 January 2019
  var TOUR_TIME = 2800;        // until someone clicks, the next box after this time (milliseconds)


  function init() {
    var section = document.getElementById('our-network');
    var canvas = section && section.querySelector('.apn-map');
    if (!canvas || !canvas.getContext || section.getAttribute('data-ready')) return;
    section.setAttribute('data-ready', 'yes');

    fitToSite(section);

    var pen = canvas.getContext('2d');
    var place = section.querySelector('.apn-place');
    var lists = section.querySelector('.apn-lists');
    var buttons = [].slice.call(lists.querySelectorAll('button'));
    var number = section.querySelector('.apn-number');
    var text = section.querySelector('.apn-text');
    var meet = section.querySelector('.apn-meet');

    var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;


    /* ---------- The dots ---------- */

    var dots = [];
    var rowHeight = MAP.d * Math.sqrt(3) / 2;

    MAP.rows.forEach(function (row, r) {
      for (var k = 0; k < row.length; k += 2) {
        for (var i = row[k]; i < row[k] + row[k + 1]; i++) {
          dots.push({ x: (i + 0.5 * (r % 2) + MAP.ox) * MAP.d, y: (r + MAP.oy) * rowHeight });
        }
      }
    });
    MAP.extra.forEach(function (p) { dots.push({ x: p[0], y: p[1] }); });

    // Everything starts in Ahmedabad: a place further away comes a little later
    function delay(x, y) {
      return Math.hypot(x - 0.115 * MAP.w, y - 0.475 * MAP_HEIGHT) / 1100 * 760;
    }

    var lines = PLACES.map(function (p) { return { x: p[0], y: p[1], wait: delay(p[0], p[1]) }; });


    /* ---------- Small helpers ---------- */

    function now() { return performance.now(); }

    function ease(x) {
      x = Math.max(0, Math.min(1, x));
      return 1 - Math.pow(1 - x, 3);
    }

    function format(n) { return n.toLocaleString('en-IN') + '+'; }

    /* ---------- Size and position ---------- */

    var view = {};

    function measure() {
      var box = section.getBoundingClientRect();
      var spot = place.getBoundingClientRect();
      var sharp = Math.min(2, window.devicePixelRatio || 1);

      canvas.width = Math.round(box.width * sharp);
      canvas.height = Math.round(box.height * sharp);
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);

      view.wide = window.innerWidth > 1240;
      view.scale = Math.min(spot.width / MAP.w, spot.height / MAP_HEIGHT);
      view.left = spot.left - box.left + (spot.width - MAP.w * view.scale) * (view.wide ? 1 : 0.5);
      view.top = spot.top - box.top + (spot.height - MAP_HEIGHT * view.scale) / 2;
      view.width = box.width;
      view.height = box.height;
      findLineEnd();
      drawIndia(sharp);
    }

    // The map is drawn once and then only copied. That keeps phones cool.
    var india = document.createElement('canvas');

    function drawIndia(sharp) {
      var brush = india.getContext('2d');
      india.width = canvas.width;
      india.height = canvas.height;
      brush.setTransform(sharp, 0, 0, sharp, 0, 0);
      brush.fillStyle = ORANGE;
      dots.forEach(function (dot) {
        brush.beginPath();
        brush.arc(view.left + dot.x * view.scale, view.top + dot.y * view.scale, dotSize(), 0, Math.PI * 2);
        brush.fill();
      });
    }

    function dotSize() { return MAP.d * view.scale * 0.46; }

    // All lines end beside "You meet only the best 3 to 5."
    function findLineEnd() {
      var box = section.getBoundingClientRect();
      var words = meet.getBoundingClientRect();
      view.endX = words.right - box.left + 14;
      view.endY = words.top - box.top + words.height / 2;
    }


    /* ---------- Choosing ---------- */

    var changedAt = 0;
    var countFrom = 0;
    var countTo = 0;
    var opened = false;        // true when all lines are there

    function choose(button) {
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', b === button);
        b.classList.remove('apn-next');
      });

      if (changedAt > 0 && now() - changedAt > 1500) opened = true;
      countFrom = countTo;
      countTo = Number(button.dataset.count);
      text.textContent = button.dataset.people + ' within our reach, across India.';
      changedAt = now();
      play();
    }


    /* ---------- Drawing ---------- */

    function circle(x, y, radius) {
      pen.beginPath();
      pen.arc(x, y, radius, 0, Math.PI * 2);
      pen.fill();
    }

    function draw() {
      var passed = now() - changedAt;
      var s = view.scale;
      var end = noMotion || opened;       // the lines are already there

      pen.clearRect(0, 0, view.width, view.height);

      // 1. India
      if (india.width && india.height) pen.drawImage(india, 0, 0, view.width, view.height);

      // 2. one line from each region to "You meet only the best 3 to 5."
      if (view.wide) {
        lines.forEach(function (line) {
          var part = end ? 1 : ease((passed - 250 - line.wait) / 900);
          if (part > 0) drawLine(view.left + line.x * s, view.top + line.y * s, part);
        });
        if (end || passed > 900) {
          pen.fillStyle = WHITE;
          circle(view.endX, view.endY, 6);
        }
        // after every change one doctor runs down each line
        if (opened && !noMotion) lines.forEach(function (line) {
          var u = (passed - 120 - line.wait * 0.5) / 1150;
          if (u <= 0 || u >= 1) return;
          var p = pointOn(view.left + line.x * s, view.top + line.y * s, u * u * (3 - 2 * u));
          pen.fillStyle = WHITE;
          circle(p.x, p.y, 4.6);
          pen.fillStyle = ORANGE;
          circle(p.x, p.y, 2.7);
        });
      }

      // 3. the big number
      var counted = noMotion ? 1 : ease(passed / 750);
      var value = counted === 1 ? countTo : Math.round((countFrom + (countTo - countFrom) * counted) / 10) * 10;
      number.textContent = format(value);

      return !noMotion && passed < 2300; // true: not finished yet
    }

    // A point on the line from (x, y) to the words, u from 0 to 1
    function pointOn(x, y, u) {
      var v = 1 - u;
      var middle = (x + view.endX) / 2;
      var a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
      return { x: a * x + (b + c) * middle + d * view.endX, y: (a + b) * y + (c + d) * view.endY };
    }

    function drawLine(x, y, part) {
      var steps = 50;
      pen.strokeStyle = 'rgba(255, 255, 255, .92)';
      pen.lineWidth = 2;
      pen.beginPath();
      for (var k = 0; k <= steps * part; k++) {
        var p = pointOn(x, y, k / steps);
        if (k) pen.lineTo(p.x, p.y); else pen.moveTo(p.x, p.y);
      }
      pen.stroke();

      var grow = Math.min(1, part * 3);
      pen.fillStyle = WHITE;
      circle(x, y, 6.2 * grow);
      pen.fillStyle = NAVY;
      circle(x, y, 3 * grow);
    }

    var frame = 0;

    function play() {
      if (frame) return;
      (function next() { frame = draw() ? requestAnimationFrame(next) : 0; })();
    }


    /* ---------- What the visitor does ---------- */

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        stopTour();
        text.setAttribute('aria-live', 'polite'); // screen readers: only what the visitor asked for
        choose(button);
      });
    });


    /* ---------- The page shows by itself how it works ---------- */

    var step = 0;
    var timer = 0;
    var left = TOUR_TIME;      // time until the next box
    var since = 0;
    var clicked = false;       // after a click the page never changes by itself again
    var inView = false;
    var pointed = false;       // the mouse is on the boxes: wait

    function showStep(i) {
      step = i % buttons.length;   // after the last box it begins again
      choose(buttons[step]);
      if (noMotion) return;
      void buttons[step].offsetWidth;
      buttons[step].classList.add('apn-next');
      left = TOUR_TIME;
      goOn();
    }

    function goOn() {
      clearTimeout(timer);
      if (clicked || noMotion) return;
      var wait = !inView || pointed || document.hidden || lists.contains(document.activeElement);
      lists.classList.toggle('apn-wait', wait);
      if (wait) return;
      since = now();
      timer = setTimeout(function () { showStep(step + 1); }, left);
    }

    function hold() {
      clearTimeout(timer);
      if (clicked || !since) return;
      left = Math.max(400, left - (now() - since));
      since = 0;
      lists.classList.add('apn-wait');
    }

    function stopTour() {
      clicked = true;
      clearTimeout(timer);
      lists.classList.remove('apn-wait');
    }

    lists.style.setProperty('--tour', TOUR_TIME + 'ms');
    lists.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { pointed = true; hold(); } });
    lists.addEventListener('pointerleave', function () { pointed = false; goOn(); });
    lists.addEventListener('focusin', hold);
    lists.addEventListener('focusout', goOn);
    document.addEventListener('visibilitychange', function () { if (document.hidden) hold(); else if (started) goOn(); });

    // Draw again when the page gets another size (window, phone turned, font arrived)
    function redraw() {
      measure();
      if (started) { draw(); play(); } else drawFirst();
    }


    /* ---------- Start ---------- */

    var started = false;
    function drawFirst() {
      var shown = number.textContent;
      draw();
      number.textContent = shown;
    }

    function start() {
      if (started) return;
      started = true;
      if (!clicked) showStep(0);   // someone was faster: leave what he chose
    }

    section.querySelector('.apn-years').textContent = Math.max(8, new Date().getFullYear() - START_YEAR);

    if ('IntersectionObserver' in window && !noMotion) {
      changedAt = Infinity; // nothing has started yet
      measure();
      drawFirst();
      new IntersectionObserver(function (entries) {
        inView = entries[entries.length - 1].isIntersecting;
        if (!inView) hold();
        else if (!started) start();
        else goOn();
      }, { rootMargin: '-25% 0px -25% 0px' }).observe(section); // when the page reaches the middle of the screen
    } else {
      measure();
      start();
    }

    if ('ResizeObserver' in window) new ResizeObserver(redraw).observe(section);
    window.addEventListener('resize', redraw);
    window.addEventListener('load', redraw);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(redraw);
  }


  /* ---------- Full width and exactly one screen, whatever site stands around it ---------- */

  function fitToSite(section) {
    var page = document.documentElement;

    // A theme may put the page into a narrow column: go to the full width of the window
    function fitWidth() {
      var style = section.style;
      style.width = style.maxWidth = style.marginLeft = '';
      openBoxes();
      var box = section.getBoundingClientRect();
      if (box.width > page.clientWidth - 0.2 && Math.abs(box.left) < 0.2) return;
      style.setProperty('max-width', 'none', 'important');
      style.setProperty('width', page.clientWidth + 'px', 'important');
      style.setProperty('margin-left', -box.left + 'px', 'important');
      var rest = section.getBoundingClientRect().left;
      if (Math.abs(rest) > 0.5) style.setProperty('margin-left', -box.left - rest + 'px', 'important');
    }

    // Some themes cut off everything outside their column ("overflow: hidden"). Not here.
    function openBoxes() {
      for (var box = section.parentElement; box && box !== document.body; box = box.parentElement) {
        var css = getComputedStyle(box);
        if (css.overflowX !== 'hidden' && css.overflowY !== 'hidden') continue;
        if (box.clientWidth < page.clientWidth - 1) {
          if (css.display === 'block') box.style.setProperty('display', 'flow-root', 'important');
          box.style.setProperty('overflow', 'visible', 'important');
        } else {
          box.style.setProperty('overflow', 'clip', 'important'); // the number can stay at the top on phones
        }
      }
    }

    // Height of the menu that stays at the top of the screen
    function menuHeight() {
      var list = [].slice.call(document.querySelectorAll('header, nav, #wpadminbar, [class*="header"]'));
      var top = document.elementFromPoint(window.innerWidth / 2, 2);
      for (; top && top !== document.body && top !== page; top = top.parentElement) list.push(top);

      return list.reduce(function (height, menu) {
        var css = getComputedStyle(menu);
        var box = menu.getBoundingClientRect();
        var start = css.position === 'fixed' ? Math.max(0, box.top) : css.position === 'sticky' ? parseFloat(css.top) : NaN;
        if (isNaN(start) || start > window.innerHeight * 0.3 || section.contains(menu)) return height;
        if (box.width < window.innerWidth * 0.6 || box.height > window.innerHeight * 0.35) return height;
        return Math.max(height, start + box.height);
      }, 0);
    }

    var menu = 0;

    function fit() {
      menu = Math.round(menuHeight());
      var space = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0; // the site may already keep a space
      fitWidth();
      section.style.setProperty('--header', menu + 'px');
      section.style.scrollMarginTop = menu - space + 'px'; // a menu link ends exactly below the menu
    }

    fit();
    window.addEventListener('load', fit);
    window.addEventListener('resize', fit);

    // Some menus get smaller on the way down: look again when the scrolling stops
    var timer = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { if (Math.round(menuHeight()) !== menu) fit(); }, 250);
    }, { passive: true });
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

























/* =========================================
   WHY AKSHAR - SIX CARD SCROLL REVEAL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

  const whySection = document.querySelector("#why-akshar");

  if (!whySection) return;

  const whyCards = whySection.querySelectorAll(
    ".why-advantage-card, .why-stay-card, .why-principles-card"
  );

  if (!whyCards.length) return;

  /* Fallback if IntersectionObserver is unavailable */
  if (!("IntersectionObserver" in window)) {
    whyCards.forEach(card => card.classList.add("active"));
    return;
  }

  const whyObserver = new IntersectionObserver(
    function (entries, observer) {

      entries.forEach(function (entry) {

        if (entry.isIntersecting) {

          entry.target.classList.add("active");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  whyCards.forEach(function (card) {
    whyObserver.observe(card);
  });

});













document.addEventListener("DOMContentLoaded", function () {

  const cards = document.querySelectorAll(".industry-card");

  cards.forEach(function (card) {

    card.addEventListener("click", function (event) {

      if (event.target.closest("a")) return;

      if (window.matchMedia("(hover: none)").matches) {

        const wasActive = card.classList.contains("is-active");

        cards.forEach(function (item) {
          item.classList.remove("is-active");
        });

        if (!wasActive) {
          card.classList.add("is-active");
        }

      }

    });

  });

});






// healthcare stats

document.addEventListener("DOMContentLoaded", function () {

  const section = document.querySelector(".healthcare-stats");

  if (!section) return;

  const counters = section.querySelectorAll(".count-number");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const formatter = new Intl.NumberFormat("en-IN");

  function animateCounter(counter) {

    const target = Number(counter.dataset.target);
    const duration = 2200;
    const startTime = performance.now();

    function update(currentTime) {

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Premium ease-out counting effect
      const eased = 1 - Math.pow(1 - progress, 4);

      const current = Math.floor(target * eased);

      counter.textContent = formatter.format(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = formatter.format(target);
      }
    }

    requestAnimationFrame(update);
  }

  if (reducedMotion) {
    counters.forEach(counter => {
      counter.textContent = formatter.format(
        Number(counter.dataset.target)
      );
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          counters.forEach((counter, index) => {

            // Slight stagger between each counter
            setTimeout(() => {
              animateCounter(counter);
            }, index * 160);

          });

          observer.unobserve(section);
        }

      });

    },
    {
      threshold: 0.3
    }
  );

  observer.observe(section);

});

document.addEventListener("DOMContentLoaded", () => {

  const revealElements = document.querySelectorAll(
    "#why-akshar .reveal"
  );

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, observerInstance) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observerInstance.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach(element => {
    observer.observe(element);
  });

});

document.addEventListener("DOMContentLoaded", () => {

  const networkSection = document.querySelector("#healthcare-network");

  if (!networkSection) return;

  if (!("IntersectionObserver" in window)) {
    networkSection.classList.add("bars-visible");
    return;
  }

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        networkSection.classList.add("bars-visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.2
  });

  observer.observe(networkSection);

});














/* =========================================
   HEALTHCARE ACCORDION
========================================= */

document.querySelectorAll(".healthcare-accordion").forEach(accordion => {

    const trigger = accordion.querySelector(
        ".healthcare-accordion-trigger"
    );

    const content = accordion.querySelector(
        ".healthcare-accordion-content"
    );

    if (!trigger || !content) return;

    trigger.addEventListener("click", () => {

        const isOpen =
            trigger.getAttribute("aria-expanded") === "true";

        // Toggle accessibility state
        trigger.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        content.setAttribute(
            "aria-hidden",
            String(isOpen)
        );

        // Toggle dropdown animation
        content.classList.toggle(
            "is-open",
            !isOpen
        );

    });

});




















/* =========================================
   AKSHAR TESTIMONIAL CAROUSEL
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const carousel = document.getElementById("testimonialCarousel");
    const track = document.getElementById("testimonialTrack");

    const prevBtn = document.getElementById("testimonialPrev");
    const nextBtn = document.getElementById("testimonialNext");

    const dotsContainer = document.getElementById("testimonialDots");

    if (!carousel || !track || !dotsContainer) return;

    const cards = Array.from(
        track.querySelectorAll(".testimonial-card")
    );

    if (cards.length === 0) return;

    let currentIndex = 0;
    let autoPlay = null;

    const interval = 5500;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* =====================================
       IMAGE FALLBACK
    ===================================== */

    cards.forEach(card => {

        const img = card.querySelector(".testimonial-avatar img");

        if (!img) return;

        const hideBrokenImage = () => {

            img.style.display = "none";

        };

        img.addEventListener("error", hideBrokenImage);

        if (img.complete && img.naturalWidth === 0) {

            hideBrokenImage();

        }

    });


    /* =====================================
       CREATE NAVIGATION DOTS
    ===================================== */

    dotsContainer.innerHTML = "";

    cards.forEach((card, index) => {

        const dot = document.createElement("button");

        dot.type = "button";

        dot.className = "testimonial-dot";

        dot.setAttribute(
            "aria-label",
            "Go to testimonial " + (index + 1)
        );

        dot.addEventListener("click", () => {

            goToSlide(index);

            restartAutoPlay();

        });

        dotsContainer.appendChild(dot);

    });


    const dots = Array.from(
        dotsContainer.querySelectorAll(".testimonial-dot")
    );


    /* =====================================
       UPDATE CAROUSEL
    ===================================== */

    function updateCarousel() {

        const activeCard = cards[currentIndex];

        const carouselWidth = carousel.clientWidth;

        const cardWidth = activeCard.offsetWidth;

        const cardPosition = activeCard.offsetLeft;

        const centerPosition =
            (carouselWidth - cardWidth) / 2 - cardPosition;


        /* CENTER ACTIVE CARD */

        track.style.transform =
            `translate3d(${centerPosition}px, 0, 0)`;


        /* UPDATE CARD STATES */

        cards.forEach((card, index) => {

            const isActive = index === currentIndex;

            card.classList.toggle("active", isActive);

            card.setAttribute(
                "aria-current",
                isActive ? "true" : "false"
            );

        });


        /* UPDATE DOTS */

        dots.forEach((dot, index) => {

            const isActive = index === currentIndex;

            dot.classList.toggle("active", isActive);

            dot.setAttribute(
                "aria-current",
                isActive ? "true" : "false"
            );

        });

    }


    /* =====================================
       GO TO SLIDE
    ===================================== */

    function goToSlide(index) {

        currentIndex =
            (index + cards.length) % cards.length;

        updateCarousel();

    }


    /* =====================================
       NEXT / PREVIOUS
    ===================================== */

    function nextSlide() {

        goToSlide(currentIndex + 1);

    }


    function previousSlide() {

        goToSlide(currentIndex - 1);

    }


    if (nextBtn) {

        nextBtn.addEventListener("click", () => {

            nextSlide();

            restartAutoPlay();

        });

    }


    if (prevBtn) {

        prevBtn.addEventListener("click", () => {

            previousSlide();

            restartAutoPlay();

        });

    }


    /* =====================================
       AUTOPLAY
    ===================================== */

    function startAutoPlay() {

        stopAutoPlay();

        if (reducedMotion.matches) return;

        autoPlay = setInterval(() => {

            nextSlide();

        }, interval);

    }


    function stopAutoPlay() {

        clearInterval(autoPlay);

        autoPlay = null;

    }


    function restartAutoPlay() {

        startAutoPlay();

    }


    /* PAUSE ON HOVER */

    carousel.addEventListener("mouseenter", stopAutoPlay);

    carousel.addEventListener("mouseleave", startAutoPlay);


    /* PAUSE WHEN TAB IS HIDDEN */

    document.addEventListener("visibilitychange", () => {

        if (document.hidden) {

            stopAutoPlay();

        } else {

            startAutoPlay();

        }

    });


    /* =====================================
       TOUCH SWIPE
    ===================================== */

    let touchStartX = 0;

    let touchEndX = 0;


    carousel.addEventListener("touchstart", event => {

        touchStartX = event.changedTouches[0].screenX;

        stopAutoPlay();

    }, { passive: true });


    carousel.addEventListener("touchend", event => {

        touchEndX = event.changedTouches[0].screenX;

        const difference = touchStartX - touchEndX;

        if (Math.abs(difference) > 50) {

            if (difference > 0) {

                nextSlide();

            } else {

                previousSlide();

            }

        }

        startAutoPlay();

    }, { passive: true });


    /* =====================================
       KEYBOARD SUPPORT
    ===================================== */

    carousel.addEventListener("keydown", event => {

        if (event.key === "ArrowRight") {

            nextSlide();

            restartAutoPlay();

        }

        if (event.key === "ArrowLeft") {

            previousSlide();

            restartAutoPlay();

        }

    });


    /* =====================================
       RESPONSIVE RESIZE
    ===================================== */

    let resizeTimer;

    window.addEventListener("resize", () => {

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {

            updateCarousel();

        }, 150);

    });


    /* =====================================
       REDUCED MOTION
    ===================================== */

    reducedMotion.addEventListener("change", () => {

        if (reducedMotion.matches) {

            stopAutoPlay();

        } else {

            startAutoPlay();

        }

    });


    /* =====================================
       INITIALISE
    ===================================== */

    requestAnimationFrame(() => {

        updateCarousel();

        startAutoPlay();

    });

});






// footer
document.getElementById("footer-year").textContent =
    new Date().getFullYear();










const hcObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("hc-visible");
            hcObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

document.querySelectorAll(".hc-reveal").forEach((element) => {
    element.classList.remove("hc-reveal");
    element.classList.add("hc-scroll-reveal");
    hcObserver.observe(element);
});









/* ================================================
   AKSHAR CONNECT FORM JAVASCRIPT
================================================ */


/* =================================================
   1. SWITCH BETWEEN HIRE AND JOB FORMS
================================================= */

const connectTabs = document.querySelectorAll(".connect-tab");

const connectForms = {
  hire: document.getElementById("hireForm"),
  job: document.getElementById("jobForm")
};

connectTabs.forEach(tab => {

  tab.addEventListener("click", () => {

    const selected = tab.dataset.tab;

    connectTabs.forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    Object.entries(connectForms).forEach(([key, form]) => {

      const isActive = key === selected;

      form.classList.toggle("active", isActive);

      // Disable hidden form fields
      form.querySelectorAll("input, select, textarea, button")
        .forEach(field => {
          field.disabled = !isActive;
        });

    });

  });

});


/* =================================================
   2. CONDITIONAL OTHER INDUSTRY FIELDS
================================================= */

function setupOtherIndustry(selectId, wrapperId, inputId) {

  const industrySelect = document.getElementById(selectId);
  const otherWrapper = document.getElementById(wrapperId);
  const otherInput = document.getElementById(inputId);

  function updateOtherIndustry() {

    const isOther = industrySelect.value === "Others";

    otherWrapper.hidden = !isOther;

    otherInput.required = isOther;

    otherInput.disabled = !isOther;

    if (!isOther) {
      otherInput.value = "";
    }

  }

  industrySelect.addEventListener("change", updateOtherIndustry);

  updateOtherIndustry();

}


/* Employer industry */

setupOtherIndustry(
  "hireIndustry",
  "hireOtherWrapper",
  "hireOtherIndustry"
);


/* Candidate industry */

setupOtherIndustry(
  "jobIndustry",
  "jobOtherWrapper",
  "jobOtherIndustry"
);


/* =================================================
   3. RESUME PDF VALIDATION
================================================= */

const resumeInput = document.getElementById("candidateResume");

const resumeFileName = document.getElementById("resumeFileName");

resumeInput.addEventListener("change", function () {

  const file = this.files[0];

  if (!file) {

    resumeFileName.textContent =
      "Click here to browse your PDF";

    return;
  }

  const isPDF =
    file.type === "application/pdf" &&
    file.name.toLowerCase().endsWith(".pdf");

  const maxSize = 5 * 1024 * 1024;

  if (!isPDF) {

    alert("Please upload your resume in PDF format only.");

    this.value = "";

    resumeFileName.textContent =
      "Click here to browse your PDF";

    return;
  }

  if (file.size > maxSize) {

    alert("File size must not exceed 5 MB.");

    this.value = "";

    resumeFileName.textContent =
      "Click here to browse your PDF";

    return;
  }

  resumeFileName.textContent = file.name;

});


/* =================================================
   4. FORM SUBMISSION VALIDATION
================================================= */

Object.values(connectForms).forEach(form => {

  form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (!this.reportValidity()) {
      return;
    }

    alert(
      "Form validated successfully. Please connect the website backend to receive and store submissions."
    );

  });

});


// INITIALISE HIDDEN FORM FIELDS

connectForms.job.querySelectorAll("input, textarea, button")
  .forEach(field => field.disabled = true);




/* ==========================================
   AKSHAR - EMPLOYER ENQUIRY GOOGLE SHEETS
========================================== */

document.addEventListener("DOMContentLoaded", function () {

  const employerForm = document.getElementById("hireForm");

  if (!employerForm) return;

  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbxqadhHmA-hthhrrN7wP6tRlrsCDnwmqld7moedaqBeJvmlRUCb26nA8tQGyNJLGlLq/exec";

  employerForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const submitButton =
      employerForm.querySelector('button[type="submit"]');

    const originalButtonHTML = submitButton.innerHTML;

    // Prevent multiple submissions
    submitButton.disabled = true;
    submitButton.innerHTML = "Submitting...";

    try {

      const formData = new FormData(employerForm);

      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(formData)
      });

      // Reset form after request completes
      employerForm.reset();

      // Refresh conditional industry field
      const industrySelect =
        document.getElementById("hireIndustry");

      if (industrySelect) {
        industrySelect.dispatchEvent(
          new Event("change")
        );
      }

      alert(
        "Thank you for contacting Akshar Placement Consultancy! " +
        "Your hiring enquiry has been submitted."
      );

    } catch (error) {

      console.error("Employer form submission error:", error);

      alert(
        "Unable to submit your enquiry. " +
        "Please try again or contact Akshar directly."
      );

    } finally {

      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHTML;

    }

  });

});
