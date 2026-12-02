(() => {
  'use strict';
  // PERSONALIZAR: número do WhatsApp com DDI + DDD, apenas dígitos (demonstrativo)
  const WHATSAPP_NUMBER = '5500900000000';
  document.documentElement.classList.add('js');
  document.getElementById('ano').textContent = new Date().getFullYear();
  const $ = (s, c = document) => [...c.querySelectorAll(s)];

  // Navbar + menu mobile
  const nav = document.getElementById('nav'), menu = document.getElementById('menu'), burger = document.getElementById('burger');
  const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const setMenu = o => { menu.classList.toggle('open', o); document.body.classList.toggle('lock', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu'); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Revelação ao rolar (texto e imagens)
  const els = $('.rv, .ph:not(.fig)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
    els.forEach(el => io.observe(el));
  } else els.forEach(el => el.classList.add('in'));

  // Especialidades: item ativo troca a imagem
  const items = $('.it'), figs = $('.fig');
  const act = i => { items.forEach((it, k) => it.classList.toggle('on', k === i)); figs.forEach((f, k) => f.classList.toggle('on', k === i)); };
  items.forEach((it, i) => ['mouseenter', 'focus', 'click'].forEach(ev => it.addEventListener(ev, () => act(i))));

  // Profundidade: leve paralaxe nas formas
  const par = $('[data-p]');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let tick = false;
    const move = () => { tick = false; par.forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; el.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * -el.dataset.p).toFixed(1)}px,0)`; }); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(move); } }, { passive: true }); move();
  }

  // FAQ
  $('.acc button').forEach(btn => btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') === 'true';
    $('.acc button').forEach(b => { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).classList.remove('open'); });
    if (!open) { btn.setAttribute('aria-expanded', 'true'); document.getElementById(btn.getAttribute('aria-controls')).classList.add('open'); }
  }));

  // Formulário -> WhatsApp (sem backend; nenhum agendamento é efetivado aqui)
  const form = document.getElementById('form'), status = document.getElementById('status');
  const rules = {
    nome: v => v.trim().split(/\s+/).length >= 2 ? '' : 'Informe nome e sobrenome.',
    telefone: v => { const d = v.replace(/\D/g, ''); return d.length >= 10 && d.length <= 13 ? '' : 'Informe um telefone com DDD.'; },
    tipo: v => v ? '' : 'Escolha um tipo de atendimento.',
    horario: v => v ? '' : 'Escolha uma preferência de horário.'
  };
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach(n => {
      const f = form.elements[n], msg = rules[n](f.value);
      f.classList.toggle('invalid', !!msg); f.setAttribute('aria-invalid', !!msg);
      f.parentElement.querySelector('.err').textContent = msg;
      if (msg && ok) { f.focus(); ok = false; }
    });
    if (!ok) { status.textContent = 'Revise os campos destacados.'; return; }
    const d = Object.fromEntries(new FormData(form));
    const t = `Olá! Gostaria de solicitar um agendamento na DermaCare.\n\nNome: ${d.nome.trim()}\nTelefone: ${d.telefone.trim()}\nAtendimento: ${d.tipo}\nPreferência de horário: ${d.horario}`;
    status.textContent = 'Abrindo o WhatsApp para você enviar a solicitação…';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t)}`, '_blank', 'noopener');
  });
})();