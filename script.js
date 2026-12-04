// Navegación local y soporte para menús desplegables en pantallas táctiles.
document.addEventListener('DOMContentLoaded', function () {
  var nav = document.getElementById('entel-nav-restored');
  if (!nav) return;
  nav.querySelectorAll('li.parent > a').forEach(function (link) {
    link.setAttribute('aria-haspopup', 'true');
    link.addEventListener('click', function (event) {
      var item = link.parentElement;
      if (!item.querySelector(':scope > .dropdown')) return;
      if (window.matchMedia('(max-width: 900px)').matches) {
        event.preventDefault();
        var wasOpen = item.classList.contains('entel-open');
        var siblings = item.parentElement ? item.parentElement.children : [];
        Array.prototype.forEach.call(siblings, function (sibling) {
          if (sibling !== item) sibling.classList.remove('entel-open');
        });
        item.classList.toggle('entel-open', !wasOpen);
      }
    });
  });
});
