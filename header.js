/* =====================================================
   header.js — هدر، منوی کشویی، فوتر مشترک همه صفحات
   ===================================================== */
(function(){
  "use strict";

  var headerHTML =
    '<div class="overlay" id="overlay"></div>' +

    '<header class="topbar">' +
      '<div class="topbar-row">' +
        '<a href="/" class="brand">' +
          '<span class="brand-mark">♪</span>' +
          '<span>' +
            'کانون موسیقی' +
            '<span class="brand-sub">دانشگاه علوم پزشکی اراک</span>' +
          '</span>' +
        '</a>' +
        '<div class="topbar-actions">' +
          '<button class="theme" id="themeBtn" title="تغییر تم">' +
            '<svg class="moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>' +
            '<svg class="sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>' +
          '</button>' +
          '<button class="burger" id="menuToggle" aria-label="منو" aria-expanded="false">' +
            '<span></span><span></span><span></span>' +
          '</button>' +
        '</div>' +
      '</div>' +
    '</header>' +

    '<nav class="side-menu" id="sideMenu" aria-hidden="true">' +
      '<div class="side-menu-head">' +
        '<span>منو</span>' +
        '<button class="menu-close" id="menuClose" aria-label="بستن">✕</button>' +
      '</div>' +
      '<ul class="menu-list">' +
        '<li><a href="/">خانه</a></li>' +
        '<li><a href="/news/">اخبار</a></li>' +
        '<li class="has-submenu">' +
          '<button class="submenu-toggle" type="button" aria-expanded="false">' +
            'اجراها <span class="arrow">▾</span>' +
          '</button>' +
          '<ul class="submenu">' +
            '<li><a href="/performances/videos/">ویدیوها</a></li>' +
            '<li><a href="/performances/music/">موسیقی</a></li>' +
          '</ul>' +
        '</li>' +
        '<li><a href="/archive/">آموزش و آرشیو</a></li>' +
        '<li><a href="/announcements/">اطلاعیه‌ها</a></li>' +
        '<li><a href="/council/">شورای مرکزی</a></li>' +
        '<li><a href="/about/">درباره ما</a></li>' +
        '<li><a href="/social/">شبکه‌های اجتماعی</a></li>' +
        '<li><a href="/join/">عضویت</a></li>' +
      '</ul>' +
    '</nav>';

  var footerHTML =
    '<footer class="foot">' +
      '<div class="foot-cols">' +
        '<div>' +
          '<h4>کانون موسیقی</h4>' +
          '<p>دانشگاه علوم پزشکی اراک</p>' +
        '</div>' +
        '<div>' +
          '<h4>لینک‌های سریع</h4>' +
          '<a href="/about/">درباره ما</a>' +
          '<a href="/news/">اخبار</a>' +
          '<a href="/join/">عضویت</a>' +
        '</div>' +
        '<div>' +
          '<h4>شبکه‌های اجتماعی</h4>' +
          '<a href="/social/">شبکه‌های اجتماعی</a>' +
        '</div>' +
      '</div>' +
      '<div class="foot-end">© ۱۴۰۴ کانون موسیقی دانشگاه علوم پزشکی اراک</div>' +
    '</footer>';

  function injectHeader(){
    var holder = document.getElementById('site-header');
    if(!holder){
      holder = document.createElement('div');
      holder.id = 'site-header';
      document.body.insertBefore(holder, document.body.firstChild);
    }
    holder.innerHTML = headerHTML;
  }

  function injectFooter(){
    var holder = document.getElementById('site-footer');
    if(!holder){
      holder = document.createElement('div');
      holder.id = 'site-footer';
      document.body.appendChild(holder);
    }
    holder.innerHTML = footerHTML;
  }

  function initHeader(){
    var menuToggle = document.getElementById('menuToggle');
    var menuClose  = document.getElementById('menuClose');
    var sideMenu   = document.getElementById('sideMenu');
    var overlay    = document.getElementById('overlay');
    var subBtns    = document.querySelectorAll('.submenu-toggle');
    var themeBtn   = document.getElementById('themeBtn');

    /* ---------- تم ---------- */
    var saved = localStorage.getItem('aums_theme_v3');
    if(saved === 'night') document.body.classList.add('night');
    else if(saved === 'day') document.body.classList.remove('night');
    else if(window.matchMedia('(prefers-color-scheme: dark)').matches) document.body.classList.add('night');

    if(themeBtn){
      themeBtn.addEventListener('click', function(){
        document.body.classList.toggle('night');
        localStorage.setItem('aums_theme_v3',
          document.body.classList.contains('night') ? 'night' : 'day');
      });
    }

    /* ---------- باز/بسته منو ---------- */
    function openMenu(){
      sideMenu.classList.add('open');
      overlay.classList.add('show');
      menuToggle.classList.add('open');
      menuToggle.setAttribute('aria-expanded', 'true');
      sideMenu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu(){
      sideMenu.classList.remove('open');
      overlay.classList.remove('show');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      sideMenu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if(menuToggle) menuToggle.addEventListener('click', function(){
      if(sideMenu.classList.contains('open')) closeMenu();
      else openMenu();
    });
    if(menuClose) menuClose.addEventListener('click', closeMenu);
    if(overlay)   overlay.addEventListener('click', closeMenu);

    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape') closeMenu();
    });

    /* ---------- زیرمنو (اجراها) ---------- */
    subBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var submenu = btn.nextElementSibling;
        var isOpen = btn.getAttribute('aria-expanded') === 'true';

        subBtns.forEach(function(other){
          if(other !== btn){
            other.setAttribute('aria-expanded', 'false');
            other.nextElementSibling.classList.remove('open');
          }
        });

        btn.setAttribute('aria-expanded', String(!isOpen));
        submenu.classList.toggle('open', !isOpen);
      });
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){
      injectHeader();
      injectFooter();
      initHeader();
    });
  } else {
    injectHeader();
    injectFooter();
    initHeader();
  }
})();
