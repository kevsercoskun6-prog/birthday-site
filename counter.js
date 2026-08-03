/* Bağımsız sayaç: 20 Ekim 2022'den itibaren geçen süreyi gösterir. */
document.addEventListener('DOMContentLoaded', () => {
  const counter = document.getElementById('counterGrid');
  if (!counter) return;

  const startDate = new Date('2022-10-20T00:00:00');
  const labels = ['Yıl', 'Ay', 'Gün', 'Saat', 'Dakika', 'Saniye'];

  const update = () => {
    const totalSeconds = Math.max(0, Math.floor((Date.now() - startDate) / 1000));
    const values = [
      Math.floor(totalSeconds / 31557600),
      Math.floor((totalSeconds % 31557600) / 2629800),
      Math.floor((totalSeconds % 2629800) / 86400),
      Math.floor((totalSeconds % 86400) / 3600),
      Math.floor((totalSeconds % 3600) / 60),
      totalSeconds % 60
    ];
    counter.innerHTML = values.map((value, index) => `<div><b>${String(value).padStart(2, '0')}</b><span>${labels[index]}</span></div>`).join('');
  };

  update();
  window.setInterval(update, 1000);
});
