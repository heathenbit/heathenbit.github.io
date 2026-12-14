(function () {
  var link = document.getElementById('favicon');
  if (!link) return;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    var t = document.documentElement.getAttribute('data-theme');
    if (t === 'light' || t === 'dark') return t;
    try {
      t = localStorage.getItem('theme');
      if (t === 'light' || t === 'dark') return t;
    } catch (e) {}
    return mq.matches ? 'dark' : 'light';
  }

  function apply() {
    link.href = currentTheme() === 'light' ? link.dataset.light : link.dataset.dark;
  }

  apply();
  new MutationObserver(apply).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme', 'class']
  });
  mq.addEventListener('change', apply);
})();