/* ==========================================================================
   PASTELES DE LA ABUELA — Interacciones
   Módulos: nav · reveal · scrollytelling · filtros · form · año
   ========================================================================== */

/* --------------------------------------------------------------------------
   Módulo: Navegación móvil
   -------------------------------------------------------------------------- */

function initNav() {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (!toggle || !menu) return;

  const close = () => {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menú');
    document.body.style.overflow = '';
  };

  const open = () => {
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Cerrar menú');
  };

  toggle.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', close));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      close();
      toggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1000 && menu.classList.contains('is-open')) close();
  });
}

/* --------------------------------------------------------------------------
   Módulo: Scroll reveal
   -------------------------------------------------------------------------- */

function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (items.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Módulo: Scrollytelling
   -------------------------------------------------------------------------- */

function initScrolly() {
  const scrolly = document.querySelector('.scrolly');
  if (!scrolly) return;

  const figure = scrolly.querySelector('.scrolly__figure');
  const stepsWrap = scrolly.querySelector('.scrolly__steps');
  const steps = [...scrolly.querySelectorAll('.scrolly__step')];

  if (!stepsWrap || !steps.length) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clamp01 = (n) => Math.min(1, Math.max(0, n));

  /* Progreso continuo: 0 cuando los pasos entran, 1 cuando salen por debajo */
  const readProgress = () => {
    const rect = stepsWrap.getBoundingClientRect();
    const vh = window.innerHeight;

    // Recorrido útil: desde que el bloque entra por abajo hasta que termina
    const start = vh * 0.85;
    const total = rect.height + vh * 0.75;
    return clamp01((start - rect.top) / total);
  };

  let ticking = false;

  const apply = () => {
    ticking = false;

    const progress = reduceMotion ? 0.75 : readProgress();

    if (figure) figure.style.setProperty('--p', progress.toFixed(4));

    if (progress > 0.02) scrolly.dataset.active = 'true';

    // Las etiquetas se revelan por tramos
    const step = Math.min(steps.length, Math.floor(progress * (steps.length + 1)));
    if (scrolly.dataset.step !== String(step)) {
      scrolly.dataset.step = String(step);
    }
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(apply);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  /* Resalta el paso que está en el centro de la pantalla */
  if (!reduceMotion) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            steps.forEach((s) => s.classList.toggle('is-active', s === entry.target));
          }
        });
      },
      { threshold: 0.5, rootMargin: '-20% 0px -20% 0px' }
    );

    steps.forEach((step) => stepObserver.observe(step));
  } else {
    steps.forEach((s) => s.classList.add('is-active'));
  }

  apply();
}

/* --------------------------------------------------------------------------
   Módulo: Filtros de productos
   -------------------------------------------------------------------------- */

function initFilters() {
  const filterButtons = document.querySelectorAll('.filter');
  const grid = document.querySelector('#productGrid');
  const emptyState = document.querySelector('#emptyState');
  if (!filterButtons.length || !grid) return;

  const cards = [...grid.querySelectorAll('.card')];

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((b) => b.classList.toggle('is-active', b === button));

      let visible = 0;

      cards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);

        if (match) {
          visible += 1;
          card.classList.remove('is-filtering');
          void card.offsetWidth; // reinicia la animación
          card.classList.add('is-filtering');
        }
      });

      if (emptyState) emptyState.hidden = visible > 0;
    });
  });
}

/* --------------------------------------------------------------------------
   Módulo: Formulario de pedido → WhatsApp
   -------------------------------------------------------------------------- */

const WHATSAPP_NUMBER = '573209394803';

function initOrderForm() {
  const form = document.querySelector('#orderForm');
  if (!form) return;

  const totalEl = document.querySelector('#orderTotal');
  const statusEl = document.querySelector('#formStatus');
  const productBoxes = [...form.querySelectorAll('input[name="producto"]')];

  const formatMoney = (value) =>
    new Intl.NumberFormat('es-CO', { maximumFractionDigits: 0 }).format(value);

  // Total estimado en vivo
  const updateTotal = () => {
    const total = productBoxes.reduce((sum, box) => {
      if (!box.checked) return sum;
      return sum + Number(box.dataset.precio || 0);
    }, 0);

    if (totalEl) totalEl.textContent = `$${formatMoney(total)}`;
    return total;
  };

  productBoxes.forEach((box) => box.addEventListener('change', updateTotal));
  updateTotal();

  const showError = (fieldName, message) => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);

    field?.classList.add('is-invalid');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
  };

  const clearError = (fieldName) => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    const errorEl = form.querySelector(`[data-error-for="${fieldName}"]`);

    field?.classList.remove('is-invalid');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }
  };

  const validate = () => {
    const errors = [];
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const direccion = form.elements.direccion.value.trim();

    ['name', 'phone', 'direccion', 'producto'].forEach(clearError);

    if (name.length < 3) {
      showError('name', 'Escribe tu nombre (mínimo 3 letras).');
      errors.push('name');
    }

    if (!/^[0-9\s+-]{7,15}$/.test(phone)) {
      showError('phone', 'Escribe un teléfono válido (solo números).');
      errors.push('phone');
    }

    if (direccion.length < 6) {
      showError('direccion', 'Escribe la dirección completa donde te entregamos.');
      errors.push('direccion');
    }

    const selected = productBoxes.filter((b) => b.checked);
    if (selected.length === 0) {
      showError('producto', 'Elige al menos un producto.');
      errors.push('producto');
    }

    return errors;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const errors = validate();

    if (statusEl) {
      statusEl.className = 'form__status';
      statusEl.classList.remove('is-visible');
    }

    if (errors.length > 0) {
      if (statusEl) {
        statusEl.textContent = 'Revisa los campos marcados.';
        statusEl.classList.add('is-visible', 'is-error');
      }
      form.querySelector('.is-invalid')?.focus();
      return;
    }

    const data = new FormData(form);
    const productos = productBoxes
      .filter((b) => b.checked)
      .map((b) => `• ${b.value} — $${formatMoney(Number(b.dataset.precio || 0))}`);
    const total = updateTotal();

    const lines = [
      'Hola Pasteles de la Abuela 👋',
      'Quiero hacer este pedido:',
      '',
      ...productos,
      '',
      `*Total estimado:* $${formatMoney(total)}`,
      '',
      `*Nombre:* ${data.get('name')}`,
      `*Teléfono:* ${data.get('phone')}`,
      `*Dirección:* ${data.get('direccion')}`,
      `*Barrio:* ${data.get('barrio')}`,
    ];

    const comentarios = String(data.get('comentarios') || '').trim();
    if (comentarios) lines.push(`*Notas:* ${comentarios}`);

    if (statusEl) {
      statusEl.textContent = 'Abriendo WhatsApp…';
      statusEl.classList.add('is-visible', 'is-ok');
    }

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank');
  });

  // Validación en vivo al salir del campo
  ['name', 'phone', 'direccion'].forEach((fieldName) => {
    form.elements[fieldName]?.addEventListener('blur', () => {
      if (form.elements[fieldName].value.trim()) {
        validate();
      }
    });
  });
}

/* --------------------------------------------------------------------------
   Módulo: Año en el footer
   -------------------------------------------------------------------------- */

function initYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = year;
  });
}

/* --------------------------------------------------------------------------
   Init
   -------------------------------------------------------------------------- */

initNav();
initReveal();
initScrolly();
initFilters();
initOrderForm();
initYear();