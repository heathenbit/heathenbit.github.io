(function () {
  var overlay, img, closeBtn;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'image-popup-overlay';
    overlay.innerHTML =
      '<button type="button" class="image-popup-close" aria-label="Chiudi">&times;</button>' +
      '<img class="image-popup-image" alt="">';
    document.body.appendChild(overlay);
    img = overlay.querySelector('.image-popup-image');
    closeBtn = overlay.querySelector('.image-popup-close');

    overlay.addEventListener('click', function (e) {
      if (e.target !== img) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') close();
    });
  }

  function open(src) {
    if (!overlay) build();
    img.src = src;
    document.body.classList.add('image-popup-open');
    requestAnimationFrame(function () {
      overlay.classList.add('open');
    });
  }

  function close() {
    if (!overlay || !overlay.classList.contains('open')) return;
    overlay.classList.remove('open');
    document.body.classList.remove('image-popup-open');
    setTimeout(function () { img.src = ''; }, 300);
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('.image-popup, .image-popup-link');
    if (!link) return;
    e.preventDefault();

    var isLight = document.documentElement.getAttribute('data-theme') === 'light';
    var src =
      (isLight && link.getAttribute('data-light')) ||
      link.getAttribute('data-popup-image') ||
      link.getAttribute('href');

    open(src);
  });
})();