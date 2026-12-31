
//DARK MODE
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  var btn = document.getElementById('themeBtn');
  if (btn) { btn.textContent = dark ? '☀︎' : '☾'; }
}

function toggleTheme() {
  var dark = !document.body.classList.contains('dark');
  setTheme(dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

setTheme(localStorage.getItem('theme') === 'dark');
