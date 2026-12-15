(() => {
  'use strict';
  const c = window.ESTER_CONFIG;
  const wa = (message = c.mensagem) => `https://wa.me/${c.whatsapp}?text=${encodeURIComponent(message)}`;
  document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.waMessage || c.mensagem));
  document.querySelectorAll('[data-instagram]').forEach(a => a.href = c.instagram);
  document.querySelectorAll('[data-logo]').forEach(img => { if (c.logo) { img.addEventListener('error', () => { if (!img.src.endsWith('/assets/logo.svg')) img.src = 'assets/logo.svg'; }, {once: true}); img.src = c.logo; } });
  document.querySelectorAll('[data-crefito]').forEach(el => el.textContent = c.crefito);
  const photo = document.querySelector('[data-photo]');
  if (c.foto && photo) {
    photo.addEventListener('load', () => { photo.hidden = false; document.querySelector('.hero-art').hidden = true; }, {once: true});
    photo.src = c.foto;
  }
  const list = document.getElementById('clinic-list');
  const element = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const link = (text, url, cls) => { const a = element('a', cls, text); a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a; };
  if (c.google) {
    document.querySelectorAll('[data-google]').forEach(a => a.href = c.google.url);
    const fields = { 'data-rating': c.google.nota, 'data-review-total': c.google.total, 'data-review-date': c.google.data };
    Object.entries(fields).forEach(([key, value]) => document.querySelectorAll(`[${key}]`).forEach(el => el.textContent = value));
    const stars = document.querySelector('.rating-stars');
    if (stars) { const score = Math.max(0, Math.min(5, Number(String(c.google.nota).replace(',', '.')) || 0)); stars.textContent = '★'.repeat(Math.round(score)) + '☆'.repeat(5 - Math.round(score)); stars.setAttribute('aria-label', `${c.google.nota} de 5 estrelas`); }
  }
  const testimonials = document.getElementById('testimonial-list');
  if (testimonials && Array.isArray(c.depoimentos)) {
    c.depoimentos.filter(item => item.texto && item.data).forEach(item => {
      const card = element('article', 'testimonial-card');
      card.append(element('blockquote', '', item.texto), element('p', 'testimonial-author', item.autor || 'Paciente (identidade preservada)'), element('small', '', `Depoimento coletado em ${item.data}`));
      testimonials.append(card);
    });
    testimonials.hidden = !testimonials.childElementCount;
  }
  if (list) c.clinicas.forEach((clinic, i) => {
    const card = element('article', 'location-card');
    const top = element('div', 'location-top');
    const pin = element('span', 'location-pin'); pin.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#pin"/></svg>';
    top.append(pin, element('span', 'location-index', `UNIDADE 0${i + 1}`));
    card.append(top, element('h3', '', clinic.nome), element('p', 'location-bairro', clinic.bairro), element('address', '', clinic.endereco));
    const actions = element('div', 'location-actions');
    actions.append(link('Agendar nesta unidade', wa(`Olá, Dra. Ester! Gostaria de informações sobre a avaliação na unidade ${clinic.nome}.`), 'button outline'));
    if (clinic.mapa) actions.append(link('Como chegar ↗', clinic.mapa, 'text-link'));
    card.append(actions); list.append(card);
  });
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#nav');
  if (menu && nav) {
    const close = () => { menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menu'); nav.classList.remove('open'); };
    menu.addEventListener('click', () => { if (menu.getAttribute('aria-expanded') === 'true') close(); else { menu.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-label', 'Fechar menu'); nav.classList.add('open'); } });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', () => { if (window.innerWidth > 900) close(); });
  }
  const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();
})();
