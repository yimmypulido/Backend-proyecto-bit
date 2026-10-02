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

  const img = scrolly.querySelector('.scrolly__img');
  const glow = scrolly.querySelector('.scrolly__glow');
  const steps = [...scrolly.querySelectorAll('.scrolly__step')];

  if (!steps.length) return;

  // Estado inicial: la imagen aparece al entrar en la sección
  const enterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrolly.dataset.active = 'true';
          img.style.transform = 'scale(1) rotate(0deg)';
        }
      });
    },
    { threshold: 0.2 }
  );
  enterObserver.observe(scrolly);

  // Si el usuario reduce movimiento, mostramos todo estático
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) {
    scrolly.dataset.active = 'true';
    steps.forEach((s) => s.classList.add('is-active'));
    img.style.transform = 'scale(1) rotate(0deg)';
    return;
  }

  // Scroll suave entre pasos: la imagen rota/escala según el paso activo
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const step = entry.target;
        if (!entry.isIntersecting) {
          step.classList.remove('is-active');
          return;
        }

        steps.forEach((s) => s.classList.toggle('is-active', s === step));

        const index = Number(step.dataset.step || 1);
        const progress = index / (steps.length + 1);
        const scale = 1 + progress * 0.22;
        const rotate = progress * 16;

        img.style.transform = `scale(${scale.toFixed(3)}) rotate(${rotate.toFixed(2)}deg)`;

        if (glow) {
          const glowScale = 1 + progress * 0.5;
          glow.style.transform = `scale(${glowScale.toFixed(3)})`;
          glow.style.opacity = String(1 - progress * 0.35);
        }

        scrolly.dataset.step = String(index);
      });
    },
    { threshold: 0.55, rootMargin: '-15% 0px -15% 0px' }
  );

  steps.forEach((step) => stepObserver.observe(step));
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