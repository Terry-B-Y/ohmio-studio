// Applied before the first paint so there's no flash of the wrong theme.
(function () {
  try {
    var t = localStorage.getItem('studio-theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
