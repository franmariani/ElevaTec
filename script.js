(function () {
  var menuButton = document.querySelector('.menu-toggle');
  var navigation = document.querySelector('#site-nav');
  var year = document.querySelector('[data-current-year]');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  if (!menuButton || !navigation) return;

  menuButton.addEventListener('click', function () {
    var isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navigation.addEventListener('click', function (event) {
    if (event.target.tagName === 'A' && navigation.classList.contains('is-open')) {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
}());
