/* ==========================================================================
   Shared JavaScript & jQuery for Harsha M's Portfolio, Resume & Bio-data
   ========================================================================== */

(function () {
  const savedTheme = localStorage.getItem('site-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
})();

$(document).ready(function () {
  const $html = $('html');
  const $themeBtn = $('#theme-toggle');
  const $hamburger = $('#hamburger-btn');
  const $navLinks = $('#nav-links');
  const $toast = $('#toast-notification');
  const $splashOverlay = $('#splash-overlay');
  let toastTimer = null;

  // 0. Full-Screen Loading & Welcome Splash Sequence (once per session)
  if ($splashOverlay.length && $html.hasClass('splash-active')) {
    const $loader = $('#splash-loader');
    const $welcome = $('#splash-welcome');

    sessionStorage.setItem('splash-seen', '1');

    // Phase 1 (~1.3s) -> Phase 2 Welcome Message (~1.4s)
    setTimeout(function () {
      $loader.fadeOut(220, function () {
        $welcome.addClass('is-active');
      });
    }, 1300);

    // Phase 3 (~2.95s) -> Reveal Main Site & Restore Scroll
    setTimeout(function () {
      $splashOverlay.addClass('is-exiting');
      setTimeout(function () {
        $html.removeClass('splash-active');
        $splashOverlay.css({ display: 'none', pointerEvents: 'none' }).remove();
      }, 350);
    }, 2950);
  }

  // 1. Theme Toggle (persisted in localStorage)
  function updateThemeIcon(theme) {
    if (theme === 'dark') {
      $themeBtn.html('&#9728;&#65039;').attr('aria-label', 'Switch to light mode').attr('title', 'Switch to light mode');
    } else {
      $themeBtn.html('&#127769;').attr('aria-label', 'Switch to dark mode').attr('title', 'Switch to dark mode');
    }
  }

  updateThemeIcon($html.attr('data-theme') || 'light');

  $themeBtn.on('click', function () {
    const nextTheme = $html.attr('data-theme') === 'dark' ? 'light' : 'dark';
    $html.attr('data-theme', nextTheme);
    localStorage.setItem('site-theme', nextTheme);
    updateThemeIcon(nextTheme);
  });

  // 2. Active Navigation Pill Highlighting
  const pathParts = window.location.pathname.split('/');
  let currentPage = pathParts[pathParts.length - 1] || 'index.html';
  if (!currentPage.includes('.html')) {
    currentPage = 'index.html';
  }

  $navLinks.find('a').each(function () {
    const linkHref = $(this).attr('href');
    if (linkHref === currentPage) {
      $(this).addClass('active').attr('aria-current', 'page');
    } else {
      $(this).removeClass('active').removeAttr('aria-current');
    }
  });

  // 3. Mobile Hamburger Drawer
  $hamburger.on('click', function (e) {
    e.stopPropagation();
    $(this).toggleClass('open');
    $navLinks.toggleClass('open');
    $(this).attr('aria-expanded', $navLinks.hasClass('open'));
  });

  $navLinks.find('a').on('click', function () {
    $hamburger.removeClass('open').attr('aria-expanded', 'false');
    $navLinks.removeClass('open');
  });

  $(document).on('click', function (e) {
    if (!$(e.target).closest('.navbar').length && $navLinks.hasClass('open')) {
      $hamburger.removeClass('open').attr('aria-expanded', 'false');
      $navLinks.removeClass('open');
    }
  });

  // 4. Copy-to-Clipboard with Toast Notification
  function showToast(message) {
    if (!$toast.length) return;
    $toast.text(message).addClass('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $toast.removeClass('show');
    }, 2400);
  }

  $('.copy-btn').on('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    const textToCopy = $(this).data('copy');
    const label = $(this).data('label') || 'Value';

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(textToCopy).then(function () {
        showToast(label + ' copied: ' + textToCopy);
      });
    } else {
      const $temp = $('<input>');
      $('body').append($temp);
      $temp.val(textToCopy).select();
      document.execCommand('copy');
      $temp.remove();
      showToast(label + ' copied: ' + textToCopy);
    }
  });

  // 5. jQuery Category Filtering on Projects Page
  const $filterBtns = $('.filter-btn');
  const $projectCards = $('.project-card');

  if ($filterBtns.length && $projectCards.length) {
    $filterBtns.on('click', function () {
      const selectedCategory = $(this).data('filter');

      $filterBtns.removeClass('active');
      $(this).addClass('active');

      $projectCards.each(function () {
        const $card = $(this);
        const categories = String($card.data('category') || '').split(' ');

        if (selectedCategory === 'all' || categories.includes(selectedCategory)) {
          $card.stop(true, true).fadeIn(220);
        } else {
          $card.stop(true, true).fadeOut(160);
        }
      });
    });
  }

  // 6. Scroll-Reveal Fade-Up Animations
  const fadeElements = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }
});
