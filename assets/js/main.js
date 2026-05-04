document.addEventListener('DOMContentLoaded', () => {
  // Scroll animations
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

  // Solution tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.solution-slide').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
      tab.classList.add('active');
      const idx = tab.dataset.index;
      document.querySelector(`.solution-slide[data-index="${idx}"]`).classList.add('active');
      document.querySelector(`.dot[data-index="${idx}"]`).classList.add('active');
    });
  });

  // Dots navigation
  document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = dot.dataset.index;
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.solution-slide').forEach(s => s.classList.remove('active'));
      document.querySelectorAll('.dot').forEach(d => d.classList.remove('active'));
      document.querySelector(`.tab[data-index="${idx}"]`).classList.add('active');
      document.querySelector(`.solution-slide[data-index="${idx}"]`).classList.add('active');
      dot.classList.add('active');
    });
  });

  // Pricing tabs
  document.querySelectorAll('.pricing-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.pricing-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // Typewriter effect for floating search
  const phrases = [
    'Vender com as melhores taxas',
    'Maquininha grátis com Pix',
    'Receber pagamentos pelo celular',
    'Link de pagamento sem mensalidade',
    'Vender com mais segurança'
  ];
  const input = document.querySelector('.floating-search input');
  if (input) {
    let pIdx = 0, cIdx = 0, deleting = false;
    function type() {
      const phrase = phrases[pIdx];
      if (!deleting) {
        input.placeholder = phrase.substring(0, cIdx + 1);
        cIdx++;
        if (cIdx === phrase.length) { deleting = true; setTimeout(type, 2000); return; }
        setTimeout(type, 60);
      } else {
        input.placeholder = phrase.substring(0, cIdx - 1);
        cIdx--;
        if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; setTimeout(type, 400); return; }
        setTimeout(type, 30);
      }
    }
    type();
  }

  // Counter animation for stats
  document.querySelectorAll('.stat .number em').forEach(el => {
    const target = parseInt(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const io = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let current = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = current + suffix;
        }, 40);
        io.unobserve(el);
      }
    }, { threshold: 0.5 });
    io.observe(el);
  });
});
