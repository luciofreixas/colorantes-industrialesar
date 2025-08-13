function toggleMenu(){
  const nav = document.querySelector('.nav');
  nav.classList.toggle('is-open');
}
function handleSubmit(e){
  e.preventDefault();
  alert('Gracias por tu consulta. Integraremos un backend/servicio de formularios para recibir envíos.');
}
function setupShowMore(){
  document.querySelectorAll('[data-toggle="more"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.target;
      const target = document.getElementById(targetId);
      if (!target) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      target.classList.toggle('more-collapsed');
      btn.setAttribute('aria-expanded', (!expanded).toString());
      btn.textContent = expanded ? 'Ver más' : 'Ver menos';
    });
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
  setupShowMore();
});
