(function () {
  const questions = [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
  let current = 0;
  let score = 0;
  const progressEl = document.getElementById("quiz-progress");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("result-feedback");
  const resultEl = document.getElementById("quiz-result");
  const scoreTextEl = document.getElementById("score-text");
  const restartBtn = document.getElementById("restart-btn");

  resultEl.style.display = "none";

  function showQuestion() {
    if (current >= questions.length) {
      resultEl.style.display = "block";
      questionEl.style.display = optionsEl.style.display = progressEl.style.display = feedbackEl.style.display = "none";
      scoreTextEl.textContent = "Score: " + score + " / " + questions.length;
      return;
    }
    const q = questions[current];
    progressEl.textContent = "Question " + (current + 1) + " / " + questions.length;
    questionEl.textContent = q.question;
    questionEl.style.display = "block";
    optionsEl.style.display = "block";
    feedbackEl.textContent = "";
    feedbackEl.className = "result-feedback";

    const opts = [...q.options].sort(() => Math.random() - 0.5);
    optionsEl.innerHTML = opts.map(o =>
      `<button class="option-btn" data-answer="${o}">${o}</button>`
    ).join("");

    optionsEl.querySelectorAll(".option-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        if (btn.disabled) return;
        optionsEl.querySelectorAll(".option-btn").forEach(b => b.disabled = true);
        const correct = btn.dataset.answer === q.answer;
        if (correct) score++;
        btn.classList.add(correct ? "correct" : "wrong");
        feedbackEl.textContent = correct ? "Correct!" : "Wrong. Answer: " + q.answer;
        feedbackEl.className = "result-feedback " + (correct ? "correct" : "wrong");
        setTimeout(() => {
          current++;
          showQuestion();
        }, 800);
      });
    });
  }

  function start() {
    current = 0;
    score = 0;
    resultEl.style.display = "none";
    progressEl.style.display = questionEl.style.display = optionsEl.style.display = feedbackEl.style.display = "block";
    showQuestion();
  }

  restartBtn.addEventListener("click", start);
  start();
})();
