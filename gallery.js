/* Anı galerisi — seçilen fotoğraflar ve notlar */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('memoryGrid');
  if (!grid) return;
  const memories = [
    ['assets/images/memory-01.png', '🌊 İlk Mersin’e gelişim'],
    ['assets/images/memory-02.png', '✨ En özel yıldönümümüz'],
    ['assets/images/memory-03.png', '🌿 İYTE aşkı'],
    ['assets/images/memory-04.jpg', '🚶‍♀️ Günlük gezilerimizden biri'],
    ['assets/images/memory-05.jpg', '🎶 Model konserimiz'],
    ['assets/images/memory-06.jpg', '🚌 İlk Ankara’ya gidişimiz'],
    ['assets/images/memory-07.jpg', '📷 Dijital kameramla ilk fotoğraflarımızdan']
  ];
  const heights = [310, 405, 350, 280, 390, 325, 355];
  grid.innerHTML = memories.map(([image, note], index) => `<button class="memory" style="--h:${heights[index]}px" data-src="${image}" data-note="${note}"><img loading="lazy" src="${image}" alt="${note}"><div>${note}</div></button>`).join('');
  grid.querySelectorAll('.memory').forEach(card => card.addEventListener('click', () => {
    const modal = document.getElementById('lightbox');
    document.querySelector('.lightbox-photo').style.backgroundImage = `url('${card.dataset.src}')`;
    document.getElementById('lightboxText').textContent = card.dataset.note;
    modal.classList.add('open');
  }));
});
