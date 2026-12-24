const dialog = document.getElementById('gallery-lightbox');
const triggers = [...document.querySelectorAll('[data-lightbox-src]')];

if (dialog && triggers.length > 0) {
  const imgEl = dialog.querySelector('[data-lightbox-img]');
  const titleEl = dialog.querySelector('[data-lightbox-title]');
  const captionEl = dialog.querySelector('[data-lightbox-caption]');
  const counterEl = dialog.querySelector('[data-lightbox-counter]');
  const loadingEl = dialog.querySelector('[data-lightbox-loading]');
  const errorEl = dialog.querySelector('[data-lightbox-error]');
  const prevBtn = dialog.querySelector('[data-lightbox-prev]');
  const nextBtn = dialog.querySelector('[data-lightbox-next]');
  const closeBtn = dialog.querySelector('[data-lightbox-close]');

  let currentIndex = 0;
  let lastTrigger = null;

  const renderSlide = (index) => {
    currentIndex = (index + triggers.length) % triggers.length;
    const item = triggers[currentIndex];
    const src = item.dataset.lightboxSrc;
    const title = item.dataset.lightboxTitle || 'Foto Produk';
    const caption = item.dataset.lightboxCaption || '';

    titleEl.textContent = title;
    captionEl.textContent = caption;
    counterEl.textContent = `${currentIndex + 1} / ${triggers.length}`;
    loadingEl.hidden = false;
    errorEl.hidden = true;
    imgEl.hidden = true;
    dialog.setAttribute('aria-busy', 'true');

    imgEl.onload = () => {
      loadingEl.hidden = true;
      imgEl.hidden = false;
      dialog.removeAttribute('aria-busy');
    };

    imgEl.onerror = () => {
      loadingEl.hidden = true;
      errorEl.hidden = false;
      dialog.removeAttribute('aria-busy');
    };

    imgEl.alt = caption || title;
    imgEl.src = src;
  };

  triggers.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      lastTrigger = btn;
      renderSlide(idx);
      dialog.showModal();
      closeBtn.focus();
    });
  });

  if (prevBtn) prevBtn.addEventListener('click', () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderSlide(currentIndex + 1));
  if (closeBtn) closeBtn.addEventListener('click', () => dialog.close());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') renderSlide(currentIndex - 1);
    if (event.key === 'ArrowRight') renderSlide(currentIndex + 1);
  });

  dialog.addEventListener('close', () => {
    if (lastTrigger) lastTrigger.focus();
  });
}
