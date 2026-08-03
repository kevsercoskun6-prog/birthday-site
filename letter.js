/* Sade kâğıt görünümündeki doğum günü mektubu. */
document.addEventListener('DOMContentLoaded', () => {
  const envelope = document.getElementById('birthdayEnvelope');
  if (!envelope) return;
  const wrapper = envelope.closest('.envelope-wrap');
  wrapper.outerHTML = `<article class="letter-paper readable-letter" id="letterPaper"><div class="corner"></div><h3>Canım Sevgilim,</h3><p>Seni her şeyden çok seviyorum. Bu doğum gününde senden uzaktayım ama bu diğer doğum günlerinde yanında olmayacağım anlamına gelmiyor. Benim sevgim sana ulaşıyorsa bu beni her şeyden çok mutlu eder.</p><p>Sana çok değer veriyorum, iyi ki benimlesin. 22 yaşın sana başarı, sağlık ve mutluluk getirsin. Umarım güzel bir yaş geçirirsin ve her şey gönlünce olur.</p><p>Seninle gurur duyuyorum ve duymaya devam edeceğim. Dünyanın en yakışıklı erkeğisin. Seni her şeyden çok seviyorum. Bana her konuda koşulsuz şartsız destek olduğun için çok teşekkür ederim. İyi ki varsın.</p><p>İyi ki doğmuşsun, iyi ki canımın içi sevgilim olmuşsun. Sana hayranlığım, aşkım ve sevgim hiçbir zaman bitmeyecek. Seni çok seviyorum.</p></article>`;
});
