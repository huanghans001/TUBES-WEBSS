const formatIndoDate = (date) =>
  new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);

const initCalculator = (root) => {
  const form = root.querySelector('[data-calc-form]');
  const bottleInput = root.querySelector('[data-calc-bottles]');
  const dateInput = root.querySelector('[data-calc-date]');
  const errorBox = root.querySelector('[data-calc-error]');
  const statusBox = root.querySelector('[data-calc-status]');
  const resetBtn = root.querySelector('[data-calc-reset]');
  const copyBtn = root.querySelector('[data-calc-copy]');
  const waLink = root.querySelector('[data-calc-wa]');

  const outWater = root.querySelector('[data-out-water]');
  const outInterval = root.querySelector('[data-out-interval]');
  const outWindow = root.querySelector('[data-out-window]');
  const outQuarter = root.querySelector('[data-out-quarter]');
  const outNextDate = root.querySelector('[data-out-next-date]');
  const outNote = root.querySelector('[data-out-note]');

  let latestSummary = '';

  const showStatus = (message) => {
    if (!statusBox) return;
    statusBox.textContent = '';
    statusBox.hidden = false;
    window.requestAnimationFrame(() => {
      statusBox.textContent = message;
    });
  };

  const calculate = () => {
    const product = form.querySelector('input[name="calc-product"]:checked')?.value || 'plus';
    const stage = form.querySelector('input[name="calc-stage"]:checked')?.value || 'produksi';
    const rawBottles = Number.parseInt(bottleInput.value, 10);

    if (Number.isNaN(rawBottles) || rawBottles < 1 || rawBottles > 200) {
      bottleInput.setAttribute('aria-invalid', 'true');
      errorBox.textContent = 'Masukkan jumlah botol antara 1 sampai 200 botol per sesi penyemprotan.';
      errorBox.hidden = false;
      copyBtn.disabled = true;
      return;
    }

    bottleInput.removeAttribute('aria-invalid');
    errorBox.hidden = true;
    copyBtn.disabled = false;

    const waterLiters = rawBottles * 15;
    const isPlus = product === 'plus';
    const isNewBuilding = stage === 'baru';

    const intervalDays = isPlus && isNewBuilding ? 15 : 30;
    const intervalText = isPlus && isNewBuilding ? '15 hari sekali' : '1 bulan sekali';
    const sprayWindow = isPlus ? '10.00 - 14.00 WIB' : '09.00 - 12.00 WIB';
    const sessionsPerQuarter = intervalDays === 15 ? 6 : 3;
    const quarterBottles = rawBottles * sessionsPerQuarter;

    outWater.textContent = `${waterLiters} liter`;
    outInterval.textContent = intervalText;
    outWindow.textContent = sprayWindow;
    outQuarter.textContent = `${quarterBottles} botol`;

    if (dateInput.value) {
      const baseDate = new Date(`${dateInput.value}T09:00:00`);
      if (!Number.isNaN(baseDate.getTime())) {
        const nextDate = new Date(baseDate.getTime() + intervalDays * 86400000);
        outNextDate.textContent = formatIndoDate(nextDate);
      } else {
        outNextDate.textContent = 'Isi tanggal semprot terakhir';
      }
    } else {
      outNextDate.textContent = 'Pilih tanggal di samping untuk menghitung jadwal';
    }

    const productLabel = isPlus
      ? 'Diamond Plus (Pembasmi Hama + Perangsang Walet)'
      : 'Obat Pembasmi Hama Walet Diamond (Reguler)';
    const stageLabel = isNewBuilding ? 'Gedung Baru' : 'Gedung Sudah Produksi';
    const wholesaleHint =
      quarterBottles >= 40
        ? ' Kebutuhan triwulan sudah mendekati atau melampaui 1 dus grosir (isi 50 botol).'
        : ' Untuk pengadaan rutin kelompok atau gedung besar, tersedia juga kemasan dus isi 50 botol.';

    outNote.textContent =
      `Campurkan ${rawBottles} botol ${productLabel} ke dalam ${waterLiters} liter air (${rawBottles} tangki 15L). ` +
      `Semprotkan merata ke sirip, papan, sarang, dan tembok pada jam ${sprayWindow}.${wholesaleHint}`;

    latestSummary =
      `Ringkasan Takaran PT Diamond Bhatara Walet\n` +
      `Produk: ${productLabel}\n` +
      `Status Gedung: ${stageLabel}\n` +
      `Takaran per Sesi: ${rawBottles} botol + ${waterLiters} liter air\n` +
      `Jadwal Semprot: ${intervalText} (jam ${sprayWindow})\n` +
      `Estimasi 3 Bulan: ${quarterBottles} botol` +
      (dateInput.value ? `\nJadwal Semprot Berikutnya: ${outNextDate.textContent}` : '');

    if (waLink) {
      const waText = encodeURIComponent(
        `Halo PT Diamond Bhatara Walet, saya ingin konsultasi takaran produk.\n${latestSummary}`
      );
      waLink.href = `https://wa.me/6281802222261?text=${waText}`;
    }
  };

  form.addEventListener('input', calculate);
  form.addEventListener('change', calculate);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    calculate();
    showStatus('Perhitungan takaran diperbarui.');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      if (!latestSummary) return;
      try {
        await navigator.clipboard.writeText(latestSummary);
        showStatus('Ringkasan takaran berhasil disalin ke papan klip.');
      } catch {
        const helper = document.createElement('textarea');
        helper.value = latestSummary;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        showStatus('Ringkasan takaran berhasil disalin.');
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      dateInput.value = '';
      calculate();
      showStatus('Kalkulator dikembalikan ke takaran dasar 1 botol untuk 15 liter air.');
    });
  }

  calculate();
};

document.querySelectorAll('[data-calculator]').forEach(initCalculator);
