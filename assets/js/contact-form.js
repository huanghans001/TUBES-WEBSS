const contactForm = document.querySelector('[data-contact-form]');

if (contactForm) {
  const summaryEl = document.getElementById('form-error-summary');
  const previewBox = document.querySelector('[data-wa-preview]');
  const previewText = document.querySelector('[data-wa-text]');
  const waSendLink = document.querySelector('[data-wa-send]');
  const copyBtn = document.querySelector('[data-wa-copy]');
  const statusEl = document.querySelector('[data-wa-status]');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  const fields = {
    name: contactForm.querySelector('#cf-name'),
    city: contactForm.querySelector('#cf-city'),
    stage: contactForm.querySelector('#cf-stage'),
    product: contactForm.querySelector('#cf-product'),
    channel: contactForm.querySelector('#cf-channel'),
    message: contactForm.querySelector('#cf-message'),
  };

  const setFieldError = (input, errorId, message) => {
    const errEl = document.getElementById(errorId);
    if (!errEl) return;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      input.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  };

  const clearStatus = () => {
    if (statusEl) {
      statusEl.hidden = true;
      statusEl.textContent = '';
    }
  };

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    clearStatus();

    const invalid = [];

    if (!fields.name.value.trim() || fields.name.value.trim().length < 2) {
      setFieldError(fields.name, 'cf-name-error', 'Isi nama lengkap Anda minimal 2 karakter.');
      invalid.push(fields.name);
    } else {
      setFieldError(fields.name, 'cf-name-error', '');
    }

    if (!fields.city.value.trim()) {
      setFieldError(fields.city, 'cf-city-error', 'Sebutkan kabupaten atau kota lokasi gedung walet.');
      invalid.push(fields.city);
    } else {
      setFieldError(fields.city, 'cf-city-error', '');
    }

    if (!fields.message.value.trim() || fields.message.value.trim().length < 10) {
      setFieldError(
        fields.message,
        'cf-message-error',
        'Tuliskan kebutuhan atau keluhan gedung walet minimal 10 karakter.'
      );
      invalid.push(fields.message);
    } else {
      setFieldError(fields.message, 'cf-message-error', '');
    }

    if (invalid.length > 0) {
      summaryEl.textContent = `Terdapat ${invalid.length} kolom yang perlu dilengkapi sebelum pesan disiapkan.`;
      summaryEl.hidden = false;
      previewBox.hidden = true;
      invalid[0].focus();
      return;
    }

    summaryEl.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Menyiapkan pesan...';

    const waNumber = fields.channel.value === '2' ? '628122326221' : '6281802222261';
    const compiled =
      `Halo PT Diamond Bhatara Walet,\n` +
      `Nama: ${fields.name.value.trim()}\n` +
      `Lokasi Gedung: ${fields.city.value.trim()}\n` +
      `Status Gedung: ${fields.stage.value}\n` +
      `Produk yang Ditanyakan: ${fields.product.value}\n` +
      `Pertanyaan / Pesanan: ${fields.message.value.trim()}`;

    window.setTimeout(() => {
      previewText.textContent = compiled;
      waSendLink.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(compiled)}`;
      previewBox.hidden = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Siapkan Pesan WhatsApp';
      waSendLink.focus();
    }, 180);
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = previewText.textContent || '';
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        statusEl.textContent = 'Teks pesan konsultasi berhasil disalin.';
        statusEl.hidden = false;
      } catch {
        statusEl.textContent = 'Salin teks secara manual dari kotak pratinjau di atas.';
        statusEl.hidden = false;
      }
    });
  }
}
