/* =========================================================
   AKSHAR INDUSTRY PAGES
   One file for all five pages, and for HTML, PHP and WordPress. No library needed.
   1. Each answer draws itself once into its small picture, when it comes into view.
   2. The page gets the full width and the right height in every site.
   Without this file everything is still visible.
========================================================= */

(function () {
  'use strict';

  function init() {
    var section = document.getElementById('akshar-industry');
    if (!section || section.getAttribute('data-ready')) return;
    section.setAttribute('data-ready', 'yes');

    fitToSite(section);

    var noMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (noMotion || !('IntersectionObserver' in window)) return;

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('aip-run');
        entry.target.classList.remove('aip-wait');
        watcher.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -20% 0px' });

    // If this file comes late and the visitor already reads the answers, nothing is hidden again
    [].forEach.call(section.querySelectorAll('.aip-answers article'), function (answer) {
      if (answer.getBoundingClientRect().top < window.innerHeight) return;
      answer.classList.add('aip-wait');
      watcher.observe(answer);
    });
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

    // Some menus get much smaller on the way down: look again when the scrolling stops
    var timer = 0;
    window.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { if (Math.abs(menuHeight() - menu) > 12) fit(); }, 250);
    }, { passive: true });
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
