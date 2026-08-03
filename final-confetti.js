/* Final bölümüne girildiğinde uzun süreli konfeti gösterir. */
document.addEventListener('DOMContentLoaded', () => {
  const finalSection = document.getElementById('final');
  const layer = document.getElementById('confetti');
  if (!finalSection || !layer) return;

  let hasPlayed = false;
  const celebrate = () => {
    if (hasPlayed) return;
    hasPlayed = true;
    const colors = ['#ff6b35', '#ff8c42', '#ffb347', '#ffd166', '#fff3df', '#d65f2e'];
    for (let i = 0; i < 220; i += 1) {
      window.setTimeout(() => {
        const piece = document.createElement('i');
        piece.style.left = `${20 + Math.random() * 60}%`;
        piece.style.top = `${3 + Math.random() * 16}%`;
        piece.style.background = colors[i % colors.length];
        piece.style.borderRadius = i % 4 === 0 ? '50%' : '1px';
        piece.style.setProperty('--x', `${Math.random() * 1100 - 550}px`);
        piece.style.setProperty('--turn', `${Math.random() * 1440 - 720}deg`);
        layer.appendChild(piece);
        window.setTimeout(() => piece.remove(), 9000);
      }, i * 12);
    }
  };

  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) celebrate();
  }, { threshold: 0.28 }).observe(finalSection);
});
