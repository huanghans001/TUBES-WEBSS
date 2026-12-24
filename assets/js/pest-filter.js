const pestRoot = document.querySelector('[data-pest-directory]');

if (pestRoot) {
  const searchInput = pestRoot.querySelector('[data-pest-search]');
  const filterBtns = [...pestRoot.querySelectorAll('[data-pest-filter]')];
  const cards = [...pestRoot.querySelectorAll('[data-pest-card]')];
  const countLabel = pestRoot.querySelector('[data-pest-count]');
  const emptyState = pestRoot.querySelector('[data-pest-empty]');
  const resetBtn = pestRoot.querySelector('[data-pest-reset]');

  let activeCategory = 'semua';

  const applyFilter = () => {
    const query = (searchInput.value || '').trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const category = card.dataset.category || '';
      const keywords = (card.dataset.keywords || '').toLowerCase();
      const text = card.textContent.toLowerCase();

      const matchesCategory = activeCategory === 'semua' || category === activeCategory;
      const matchesQuery = query === '' || keywords.includes(query) || text.includes(query);
      const isVisible = matchesCategory && matchesQuery;

      card.hidden = !isVisible;
      if (isVisible) visibleCount += 1;
    });

    if (countLabel) {
      countLabel.textContent = `Menampilkan ${visibleCount} dari ${cards.length} jenis hama gedung walet.`;
    }
    if (emptyState) {
      emptyState.hidden = visibleCount > 0;
    }
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.pestFilter || 'semua';
      filterBtns.forEach((item) => item.setAttribute('aria-pressed', String(item === btn)));
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeCategory = 'semua';
      if (searchInput) searchInput.value = '';
      filterBtns.forEach((item) =>
        item.setAttribute('aria-pressed', String(item.dataset.pestFilter === 'semua'))
      );
      applyFilter();
      if (searchInput) searchInput.focus();
    });
  }

  applyFilter();
}
