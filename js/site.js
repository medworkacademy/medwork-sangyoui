// 全ページ共通：スマホのメニューと、PCの「産業医契約」メニューの開閉
(function () {
  var hb = document.getElementById('hamburger');
  var mm = document.getElementById('mobileMenu');
  var group = document.querySelector('.nav-group');
  var toggle = group && group.querySelector('.nav-toggle');

  function setMobile(open) {
    mm.classList.toggle('open', open);
    hb.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function setGroup(open) {
    group.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (hb && mm) {
    hb.addEventListener('click', function () { setMobile(!mm.classList.contains('open')); });
    mm.addEventListener('click', function (e) { if (e.target.closest('a')) setMobile(false); });
  }
  if (toggle) {
    toggle.addEventListener('click', function () { setGroup(!group.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!group.contains(e.target)) setGroup(false); });
    group.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !group.contains(e.relatedTarget)) setGroup(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (mm && mm.classList.contains('open')) { setMobile(false); hb.focus(); }
    if (toggle && group.classList.contains('open')) { setGroup(false); toggle.focus(); }
  });
})();
