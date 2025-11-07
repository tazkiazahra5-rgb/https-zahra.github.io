// Tahun footer
document.getElementById('year').textContent = new Date().getFullYear();

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger.addEventListener('click', () => navMenu.classList.toggle('show'));
[...navMenu.querySelectorAll('a')].forEach(a=>{
  a.addEventListener('click',()=>navMenu.classList.remove('show'));
});

// Modal (project & CV)
document.querySelectorAll('[data-modal-target]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const sel = btn.getAttribute('data-modal-target');
    const modal = document.querySelector(sel);
    if (modal) modal.classList.add('show');
  });
});
document.querySelectorAll('[data-close]').forEach(btn=>{
  btn.addEventListener('click', ()=> {
    const m = btn.closest('.modal');
    if (m) m.classList.remove('show');
  });
});
document.querySelectorAll('.modal').forEach(m=>{
  m.addEventListener('click', e=>{
    if(e.target === m) m.classList.remove('show');
  });
});

// Form "Kirim" (simulasi)
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const fd = new FormData(form);
  const nama = fd.get('nama')?.trim();
  const email = fd.get('email')?.trim();
  const pesan = fd.get('pesan')?.trim();

  if(!nama || !email || !pesan){
    formMsg.textContent = 'Lengkapi semua field ya.';
    formMsg.style.color = '#e14b7b';
    return;
  }
  formMsg.textContent = 'Terima kasih! Pesanmu terkirim (simulasi).';
  formMsg.style.color = '';
  form.reset();
});
