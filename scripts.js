document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#subscribe-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]').value.trim();
    if (!email) return alert('Enter a valid email');
    let list = JSON.parse(localStorage.getItem('emails') || '[]');
    list.push({email, date: new Date().toISOString()});
    localStorage.setItem('emails', JSON.stringify(list));
    form.reset();
    const msg = document.createElement('div');
    msg.textContent = 'Thanks — you’re subscribed!';
    form.parentElement.appendChild(msg);
  });
});