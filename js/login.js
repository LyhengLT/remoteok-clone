const logoBtn = document.getElementById('login-logo-btn');
const logoDropdown = document.getElementById('logo-dropdown');

logoBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  logoDropdown.classList.toggle('open');
});

logoBtn.addEventListener('dblclick', function(e) {
  e.stopPropagation();
  window.location.href = '../index.html';
});

document.addEventListener('click', function() {
  logoDropdown.classList.remove('open');
});