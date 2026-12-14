document.documentElement.classList.add('js');

(function () {
  var body = document.body;
  var query = new URLSearchParams(window.location.search);
  if (query.get('sample') === '1') body.classList.add('show-sample');

  var toggle = document.getElementById('menu-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('menu-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { observer.observe(el); });
  }

  var form = document.getElementById('inquiry-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var category = form.elements['category'].value;
      var need = form.elements['need'].value.trim();
      var subject = 'Inquiry - Risewell Tech - ' + category;
      var lines = [
        'Category: ' + category,
        '',
        'Requirement:',
        need || '(not specified)',
        '',
        'Sample address. Replace with the real inbox before launch.'
      ];
      window.location.href = 'mailto:sales@risewell.example?subject=' +
        encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
    });
  }
})();
