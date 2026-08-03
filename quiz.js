/* Beş soruluk bağımsız mini quiz */
document.addEventListener('DOMContentLoaded', () => {
  const box = document.getElementById('quizCard');
  if (!box) return;
  const questions = [
    { question:'Birlikte ilk kez hangi şehre gittik?', choices:['İzmir','Ankara','Mersin'], correct:1 },
    { question:'İlk fotoğrafımızı nerede çektik?', choices:['Calipso','Vapur','Cafe Luce'], correct:2 },
    { question:'En sevdiğimiz ortak tatlı hangisi?', choices:['Pablo Cup','Atölye Waffle','Keroz Waffle'], correct:1 },
    { question:'Birlikte yapmayı en sevdiğimiz aktivite nedir?', choices:['Mimarlıkta sabahlamak','Kampüs/köyde yürümek','Cafe Illada dizi/film izlemek'], correct:2 },
    { question:'Beraber bindiğimiz ilk toplu taşıma aracı neydi?', choices:['Metro','Vapur','Dolmuş'], correct:1 }
  ];
  let index = 0;
  let score = 0;
  const draw = () => {
    if (index === questions.length) {
      box.innerHTML = `<p class="quiz-step">Oyun bitti</p><h3>${score} / ${questions.length} doğru ♡</h3><p class="feedback">Birlikte biriktirdiğimiz anılar ne güzel.</p><button class="button" id="restartQuiz">Yeniden Oyna</button>`;
      document.getElementById('restartQuiz').onclick = () => { index = 0; score = 0; draw(); };
      return;
    }
    const item = questions[index];
    box.innerHTML = `<p class="quiz-step">Soru ${index + 1} / ${questions.length}</p><h3>${item.question}</h3><div class="answers">${item.choices.map((choice, choiceIndex) => `<button class="answer" data-answer="${choiceIndex}">${choice}</button>`).join('')}</div><p class="feedback"></p>`;
    box.querySelectorAll('.answer').forEach(button => {
      button.onclick = () => {
        const correct = Number(button.dataset.answer) === item.correct;
        button.classList.add(correct ? 'correct' : 'wrong');
        box.querySelectorAll('.answer').forEach(answer => answer.disabled = true);
        box.querySelector('.feedback').textContent = correct ? 'Doğru! Harika hatırlıyorsun ✦' : 'Çok yakındın! Yeni bir anı için güzel bir bahane.';
        if (correct) {
          score += 1;
          if (typeof window.burst === 'function') window.burst();
        }
        window.setTimeout(() => { index += 1; draw(); }, 1100);
      };
    });
  };
  draw();
});
