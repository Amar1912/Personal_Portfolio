document.getElementById('membershipForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const form = e.currentTarget;
  const name = form.name.value;
  const msg = document.getElementById('formMsg');
  msg.textContent = `Thanks ${name}! We'll reach out to you via email.`;
  msg.classList.add('muted');
  form.reset();
});
