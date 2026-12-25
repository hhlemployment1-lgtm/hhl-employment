const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
menu.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();
  const d = new FormData(this);
  const name = String(d.get('name') || '').trim();
  const phone = String(d.get('phone') || '').trim();
  const type = String(d.get('type') || '').trim();
  const message = String(d.get('message') || '').trim();
  if (!name || !phone || !type) return alert('Please fill in your name, mobile number and enquiry type.');
  const body = `Hello HHL Employment,\n\nI would like to make an enquiry.\nName: ${name}\nMobile: ${phone}\nEnquiry type: ${type}\nMessage: ${message || 'Not provided'}`;
  window.open('https://wa.me/918128504036?text=' + encodeURIComponent(body), '_blank', 'noopener');
});
