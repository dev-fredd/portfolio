const toggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('#menu');

function closeMenu() {
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
  document.body.classList.remove('menu-open');
}

toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.body.classList.toggle('menu-open', open);
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    toggle.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 768) closeMenu();
});
document.querySelector('#year').textContent = new Date().getFullYear();

const sections = document.querySelectorAll('main section[id]');
const sideLinks = document.querySelectorAll('.side-nav a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      sideLinks.forEach(link => {
        if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => observer.observe(section));
}

// Las capturas ilustrativas se mantienen identificadas y pueden ampliarse con teclado o táctil.
const projectGalleries = [
  { selector: '.visual-data', name: 'Reportes históricos', images: ['assets/reportes-anonimo-escritorio.svg', 'assets/reportes-anonimo-tableta.svg', 'assets/reportes-anonimo-movil.svg'], views: ['vista ilustrativa anonimizada de escritorio', 'vista ilustrativa anonimizada de tableta', 'vista ilustrativa anonimizada móvil'] },
  { selector: '.visual-platform', name: 'Plataforma empresarial', images: ['assets/plataforma-anonima-contabilidad.svg', 'assets/plataforma-anonima-cartera.svg', 'assets/plataforma-anonima-movil.svg'], views: ['contabilidad ilustrativa anonimizada', 'cartera ilustrativa anonimizada', 'consulta móvil ilustrativa anonimizada'] },
  { selector: '.project-screens:has(img[src*="meq-"])', name: 'MEQ Ingeniería', images: ['assets/meq-escritorio.png', 'assets/meq-tableta.png', 'assets/meq-servicios-adaptable.png'], views: ['escritorio', 'tableta', 'servicios en vista vertical'] },
  { selector: '.project-screens:has(img[src*="seycoc-"])', name: 'SEYCOC', images: ['assets/seycoc-escritorio.png', 'assets/seycoc-tableta.png', 'assets/seycoc-movil.png'], views: ['escritorio', 'tableta', 'móvil'] },
  ...['mezza', 'workflow', 'legal', 'psicosocial'].map(name => ({
    selector: name === 'psicosocial' ? '.panel-preview:not(.mezza-preview)' : `.${name}-preview`,
    name: name[0].toUpperCase() + name.slice(1),
    images: [`assets/${name}-ilustracion-grande.png`, `assets/${name}-ilustracion-mediana.png`, `assets/${name}-vista-movil.svg`],
    views: ['vista ilustrativa amplia', 'vista ilustrativa mediana', 'vista ilustrativa móvil']
  })),
  { selector: '.jagobot-diagrams', name: 'Jagobot', images: ['assets/jagobot-arquitectura.svg?v=3', 'assets/jagobot-flujo-n8n.svg?v=3', 'assets/jagobot-telegram.svg'], views: ['arquitectura propuesta', 'flujo conceptual n8n', 'conversación móvil ilustrativa'] }
];

const lightbox = document.createElement('dialog');
lightbox.className = 'image-lightbox';
lightbox.setAttribute('aria-label', 'Vista ampliada del proyecto');
lightbox.innerHTML = '<div class="lightbox-header"><p></p><button type="button" class="lightbox-close" aria-label="Cerrar imagen ampliada">✕</button></div><div class="lightbox-content"><img alt=""></div>';
document.body.append(lightbox);
const lightboxImage = lightbox.querySelector('img');
const lightboxCaption = lightbox.querySelector('p');
lightbox.querySelector('button').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });

projectGalleries.forEach(({ selector, name, images, views }) => {
  const original = document.querySelector(selector);
  if (!original) return;
  const gallery = document.createElement('div');
  gallery.className = 'project-gallery';
  gallery.setAttribute('aria-label', `Vistas de ${name}`);
  images.forEach((src, index) => {
    const button = document.createElement('button');
    const label = `${name}: ${views[index]}`;
    button.className = `gallery-view gallery-view-${index + 1}`;
    button.type = 'button';
    button.setAttribute('aria-label', `Ampliar ${label}`);
    const image = document.createElement('img');
    image.src = src;
    image.alt = label;
    image.loading = 'lazy';
    button.append(image);
    button.addEventListener('click', () => {
      lightboxImage.src = src;
      lightboxImage.alt = label;
      lightboxCaption.textContent = label;
      lightbox.showModal();
    });
    gallery.append(button);
  });
  original.replaceWith(gallery);
});

// Solo se desplaza automáticamente cuando hay al menos cuatro tarjetas y desbordan.
const webList = document.querySelector('#web-previews');
const webSection = document.querySelector('.more-work');
const webToggle = document.querySelector('.web-carousel-toggle');
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const originalWebCards = [...webList.children];
let carouselActive = false;
let carouselPaused = motionPreference.matches;
let carouselHovered = false;
let carouselFocused = false;
let carouselVisible = true;
let carouselFrame = 0;
let previousFrame = 0;
let carouselPosition = 0;
let firstCopy = null;

function updateCarouselButton() {
  webToggle.textContent = carouselPaused ? 'Reanudar desplazamiento' : 'Pausar desplazamiento';
}

function animateWebCarousel(time) {
  if (!carouselActive) return;
  const moving = !carouselPaused && !carouselHovered && !carouselFocused && carouselVisible && !document.hidden;
  webList.classList.toggle('is-moving', moving);
  if (moving && previousFrame) {
    const distance = firstCopy.offsetLeft - originalWebCards[0].offsetLeft;
    carouselPosition += Math.min((time - previousFrame) / 1000, 0.05) * 24;
    if (distance > 0 && carouselPosition >= distance) carouselPosition -= distance;
    webList.scrollLeft = carouselPosition;
  }
  if (!moving) carouselPosition = webList.scrollLeft;
  previousFrame = moving ? time : 0;
  carouselFrame = requestAnimationFrame(animateWebCarousel);
}

function configureWebCarousel() {
  if (carouselActive) {
    cancelAnimationFrame(carouselFrame);
    webList.querySelectorAll('[data-carousel-copy]').forEach(card => card.remove());
    carouselActive = false;
    firstCopy = null;
    webList.classList.remove('is-moving');
    previousFrame = 0;
  }
  webToggle.hidden = true;
  if (originalWebCards.length < 4 || webList.scrollWidth <= webList.clientWidth + 1) return;
  originalWebCards.forEach(card => {
    const copy = card.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.setAttribute('data-carousel-copy', '');
    copy.querySelectorAll('a, button').forEach(control => control.setAttribute('tabindex', '-1'));
    webList.append(copy);
    if (!firstCopy) firstCopy = copy;
  });
  carouselActive = true;
  carouselPosition = webList.scrollLeft;
  webToggle.hidden = false;
  updateCarouselButton();
  carouselFrame = requestAnimationFrame(animateWebCarousel);
}

webToggle.addEventListener('click', () => {
  carouselPaused = !carouselPaused;
  updateCarouselButton();
});
webSection.addEventListener('pointerenter', event => { if (event.pointerType !== 'touch') carouselHovered = true; });
webSection.addEventListener('pointerleave', () => { carouselHovered = false; });
webSection.addEventListener('pointerdown', () => { carouselHovered = true; });
window.addEventListener('pointerup', event => { carouselHovered = event.pointerType !== 'touch' && webSection.matches(':hover'); });
webSection.addEventListener('focusin', () => { carouselFocused = true; });
webSection.addEventListener('focusout', event => { carouselFocused = webSection.contains(event.relatedTarget); });
motionPreference.addEventListener('change', event => {
  if (event.matches) carouselPaused = true;
  updateCarouselButton();
});
if ('IntersectionObserver' in window) {
  new IntersectionObserver(entries => { carouselVisible = entries[0].isIntersecting; }).observe(webSection);
}
let carouselResizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(carouselResizeTimer);
  carouselResizeTimer = setTimeout(configureWebCarousel, 150);
});
configureWebCarousel();

const contactForm = document.querySelector('.contact-form');
const contactStatus = contactForm.querySelector('.contact-status');
const contactSubmit = contactForm.querySelector('.contact-submit');

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  contactSubmit.disabled = true;
  contactForm.setAttribute('aria-busy', 'true');
  contactStatus.dataset.state = 'sending';
  contactStatus.textContent = 'Enviando mensaje…';

  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      body: new FormData(contactForm),
      headers: { Accept: 'application/json' }
    });
    if (!response.ok) {
      contactStatus.dataset.state = 'error';
      contactStatus.textContent = response.status === 429
        ? 'Se alcanzó el límite de envíos. Inténtalo más tarde o escríbeme directamente por correo.'
        : 'No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por correo.';
      return;
    }
    contactForm.reset();
    contactStatus.dataset.state = 'success';
    contactStatus.textContent = 'Mensaje enviado. Gracias por escribirme; te responderé pronto.';
  } catch {
    contactStatus.dataset.state = 'error';
    contactStatus.textContent = 'No se pudo enviar el mensaje. Revisa tu conexión o escríbeme directamente por correo.';
  } finally {
    contactSubmit.disabled = false;
    contactForm.removeAttribute('aria-busy');
  }
});
