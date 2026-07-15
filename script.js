/* ==========================================================================
   SammieDigital Deployment Framework — Interactions
   Vanilla JS. No dependencies, no build step.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Reading progress bar ---------- */
  var progressBar = document.getElementById('progress-bar');
  function updateProgress() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var sidebar = document.getElementById('sidebar');
  var overlay = document.getElementById('sidebarOverlay');

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('show');
    navToggle.setAttribute('aria-expanded', 'false');
  }
  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('show');
    navToggle.setAttribute('aria-expanded', 'true');
  }
  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var isOpen = sidebar.classList.contains('open');
      if (isOpen) { closeSidebar(); } else { openSidebar(); }
    });
  }
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Close mobile nav after clicking a link
  document.querySelectorAll('.sidebar nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  /* ---------- Scrollspy ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.sidebar nav a'));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute('href').replace('#', '');
      return document.getElementById(id);
    })
    .filter(Boolean);

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('href') === '#' + id);
    });
  }

  var spyObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
  );
  sections.forEach(function (s) { spyObserver.observe(s); });

  /* ---------- Fade-in reveal on scroll ---------- */
  var revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

  /* ---------- Pipeline step highlight (overview) ---------- */
  var pipelineSteps = document.querySelectorAll('.pipeline__step');
  var pipelineObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry, i) {
        var idx = Array.prototype.indexOf.call(pipelineSteps, entry.target);
        if (entry.isIntersecting) {
          setTimeout(function () {
            entry.target.classList.add('active');
          }, idx * 70);
        }
      });
    },
    { threshold: 0.5 }
  );
  pipelineSteps.forEach(function (step) { pipelineObserver.observe(step); });

  /* ---------- Timeline reveal (workflow section) ---------- */
  var timelineItems = document.querySelectorAll('.timeline__item');
  var timelineObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
        }
      });
    },
    { threshold: 0.4 }
  );
  timelineItems.forEach(function (item) { timelineObserver.observe(item); });

  /* ---------- Checklist persistence (session-only, resets on reload) ---------- */
  var STORAGE_PREFIX = 'sdf_checklist_';
  document.querySelectorAll('.check-list input[type="checkbox"]').forEach(function (box) {
    var key = STORAGE_PREFIX + box.id;
    try {
      var saved = sessionStorage.getItem(key);
      if (saved === '1') box.checked = true;
    } catch (e) { /* storage unavailable — proceed without persistence */ }

    box.addEventListener('change', function () {
      try {
        sessionStorage.setItem(key, box.checked ? '1' : '0');
      } catch (e) { /* ignore */ }
    });
  });

  /* ---------- Copy-to-clipboard for code blocks ---------- */
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var targetId = btn.getAttribute('data-copy-target');
      var codeEl = document.getElementById(targetId);
      if (!codeEl) return;
      var text = codeEl.textContent;

      function markCopied() {
        var originalHTML = btn.innerHTML;
        btn.classList.add('copied');
        btn.innerHTML = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><polyline points="20 6 9 17 4 12"/></svg>Copied';
        setTimeout(function () {
          btn.classList.remove('copied');
          btn.innerHTML = originalHTML;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function () {
          fallbackCopy(text);
          markCopied();
        });
      } else {
        fallbackCopy(text);
        markCopied();
      }
    });
  });

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) { /* ignore */ }
    document.body.removeChild(ta);
  }

  /* ---------- Back to top ---------- */
  var backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', function () {
    if (window.scrollY > 600) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }, { passive: true });
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Collapsible sections (if present) ---------- */
  document.querySelectorAll('.collapsible__trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var wrapper = trigger.closest('.collapsible');
      var panel = wrapper.querySelector('.collapsible__panel');
      var isOpen = wrapper.classList.toggle('open');
      panel.style.maxHeight = isOpen ? panel.scrollHeight + 'px' : '0';
    });
  });

})();
