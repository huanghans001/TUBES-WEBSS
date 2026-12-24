document.querySelectorAll('[data-authenticity-check]').forEach((container) => {
  const inputs = [...container.querySelectorAll('input[type="checkbox"]')];
  const output = container.querySelector('[data-check-result]');
  const resetBtn = container.querySelector('[data-check-reset]');

  const update = () => {
    const checked = inputs.filter((input) => input.checked).length;
    const total = inputs.length;

    if (checked === 0) {
      output.textContent = `Belum ada poin yang dicentang (0 dari ${total}). Centang setiap ciri yang sesuai pada botol dan dus di tangan Anda.`;
      return;
    }

    if (checked < total) {
      output.textContent = `${checked} dari ${total} ciri keaslian terpenuhi. Periksa sisa poin di atas sebelum menyemprotkan produk ke dalam gedung walet.`;
      return;
    }

    output.textContent = `Seluruh ${total} dari ${total} ciri fisik kemasan asli PT Diamond Bhatara Walet terpenuhi.`;
  };

  inputs.forEach((input) => input.addEventListener('change', update));

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      inputs.forEach((input) => {
        input.checked = false;
      });
      update();
    });
  }

  update();
});
