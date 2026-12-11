// Applied before the first paint so there's no flash of the wrong theme.
(function () {
  try {
    var t = localStorage.getItem('studio-theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();

// The Home Screen icon. iOS copies it once, when you tap Add to Home Screen, and has no dark slot for web apps
// (it darkens a light icon itself, which turns the black mark on yellow into black on black). So the page
// offers the icon that matches the phone right now: yellow mark on dark in dark mode (the default in
// index.html), black on yellow in light mode. To change it on the phone: switch the phone's appearance,
// then remove Studio from the Home Screen and add it again from Safari.
(function () {
  try {
    var link = document.getElementById('touch-icon');
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var set = function () { if (link) link.href = mq.matches ? './apple-touch-icon-dark.png' : './apple-touch-icon.png'; };
    set();
    if (mq.addEventListener) mq.addEventListener('change', set); else if (mq.addListener) mq.addListener(set);
  } catch (e) {}
})();
