(function () {
  const flashcard = document.getElementById("flashcard");
  const flashWord = document.getElementById("flash-word");
  const flashTranslation = document.getElementById("flash-translation");
  let flashIdx = 0;

  function showFlash() {
    const v = VOCABULARY[flashIdx];
    flashWord.textContent = v.word;
    flashTranslation.textContent = v.translation;
    flashcard.classList.remove("flipped");
  }
  flashcard.addEventListener("click", () => flashcard.classList.toggle("flipped"));
  document.getElementById("flash-flip").addEventListener("click", () => flashcard.classList.toggle("flipped"));
  document.getElementById("flash-prev").addEventListener("click", () => { flashIdx = (flashIdx - 1 + VOCABULARY.length) % VOCABULARY.length; showFlash(); });
  document.getElementById("flash-next").addEventListener("click", () => { flashIdx = (flashIdx + 1) % VOCABULARY.length; showFlash(); });
  document.getElementById("flash-random").addEventListener("click", () => { flashIdx = Math.floor(Math.random() * VOCABULARY.length); showFlash(); });
  showFlash();

  const typingPrompt = document.getElementById("typing-prompt");
  const typingInput = document.getElementById("typing-input");
  const typingResult = document.getElementById("typing-result");
  let typingIdx = Math.floor(Math.random() * TYPING_CHALLENGES.length);

  function nextTyping() {
    typingIdx = Math.floor(Math.random() * TYPING_CHALLENGES.length);
    typingPrompt.textContent = TYPING_CHALLENGES[typingIdx];
    typingInput.value = "";
    typingResult.textContent = "";
  }
  typingInput.addEventListener("keyup", e => {
    if (e.key !== "Enter") return;
    const correct = typingInput.value.trim() === TYPING_CHALLENGES[typingIdx];
    typingResult.textContent = correct ? "Correct!" : "Try again.";
    typingResult.className = "typing-result " + (correct ? "correct" : "wrong");
  });
  document.getElementById("typing-next").addEventListener("click", nextTyping);
  nextTyping();

  const pronounceWord = document.getElementById("pronounce-word");
  const pronounceListening = document.getElementById("pronounce-listening");
  const pronounceFeedback = document.getElementById("pronounce-feedback");
  const words = VOCABULARY.slice(0, 50).map(v => v.word);

  document.getElementById("pronounce-start").addEventListener("click", () => {
    pronounceWord.textContent = words[Math.floor(Math.random() * words.length)];
    pronounceListening.style.display = "block";
    pronounceFeedback.textContent = "";
    setTimeout(() => {
      pronounceListening.style.display = "none";
      const msgs = ["Good attempt", "Try to stress the first syllable", "Practice again"];
      pronounceFeedback.textContent = msgs[Math.floor(Math.random() * msgs.length)];
    }, 2000);
  });

  const MATCH_WORDS = [["Hello", "Salom"], ["Book", "Kitob"], ["Water", "Suv"], ["Food", "Ovqat"], ["House", "Uy"]];
  const matchPairs = document.getElementById("match-pairs");
  const matchStatus = document.getElementById("match-status");

  function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }

  function initMatch() {
    const pairs = shuffle(MATCH_WORDS).slice(0, 4);
    const eng = shuffle(pairs.map(p => p[0]));
    const uzb = shuffle(pairs.map(p => p[1]));
    let selEng = null, selUzb = null, matched = 0;

    matchPairs.innerHTML = "<div class='match-column'><h4>English</h4>" + eng.map((e, i) => `<button class='match-btn' data-type='eng' data-idx='${pairs.findIndex(p=>p[0]===e)}'>${e}</button>`).join("") + "</div><div class='match-column'><h4>Uzbek</h4>" + uzb.map((u, i) => `<button class='match-btn' data-type='uzb' data-idx='${pairs.findIndex(p=>p[1]===u)}'>${u}</button>`).join("") + "</div>";
    matchStatus.textContent = "";

    matchPairs.querySelectorAll(".match-btn").forEach(btn => {
      btn.addEventListener("click", function () {
        if (this.classList.contains("matched")) return;
        const type = this.dataset.type;
        const idx = parseInt(this.dataset.idx);
        if (type === "eng") { selEng = idx; selUzb = null; matchPairs.querySelectorAll("[data-type='uzb']").forEach(b => b.classList.remove("selected")); this.classList.add("selected"); }
        else { selUzb = idx; this.classList.add("selected"); }
        if (selEng !== null && selUzb !== null) {
          if (selEng === selUzb) {
            matchPairs.querySelectorAll("[data-idx='" + selEng + "']").forEach(b => { b.classList.add("matched"); b.classList.remove("selected"); });
            matched++;
          }
          matchPairs.querySelectorAll(".selected").forEach(b => b.classList.remove("selected"));
          selEng = selUzb = null;
          if (matched === pairs.length) matchStatus.textContent = "Well done!";
        }
      });
    });
  }
  document.getElementById("match-reset").addEventListener("click", initMatch);
  initMatch();
})();
