(function () {
  const PAGE_SIZE = 50;
  const listEl = document.getElementById("vocabulary-list");
  const searchEl = document.getElementById("vocab-search");
  const categoryEl = document.getElementById("vocab-category");
  const counterEl = document.getElementById("word-counter");
  const paginationEl = document.getElementById("pagination");

  const categories = [...new Set(VOCABULARY.map(v => v.category))].sort();
  categories.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c;
    opt.textContent = c;
    categoryEl.appendChild(opt);
  });

  function getFiltered() {
    const q = (searchEl.value || "").toLowerCase().trim();
    const cat = categoryEl.value || "";
    return VOCABULARY.filter(v => {
      const matchSearch = !q || v.word.toLowerCase().includes(q) || v.translation.toLowerCase().includes(q);
      const matchCat = !cat || v.category === cat;
      return matchSearch && matchCat;
    });
  }

  function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
      const t = document.createElement("span");
      t.textContent = "Copied!";
      t.className = "copy-toast";
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 800);
    });
  }

  function render(page = 0) {
    const filtered = getFiltered();
    const total = filtered.length;
    const start = page * PAGE_SIZE;
    const chunk = filtered.slice(start, start + PAGE_SIZE);

    counterEl.textContent = total + " words";
    const attr = s => (s + "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    listEl.innerHTML = chunk.map(v =>
      `<div class="vocab-card"><span class="eng">${v.word}</span><span class="sep">—</span><span class="uzb">${v.translation}</span><span class="cat">${v.category}</span><button class="copy-btn" data-word="${attr(v.word)}" data-translation="${attr(v.translation)}">Copy</button></div>`
    ).join("");

    listEl.querySelectorAll(".copy-btn").forEach(btn => {
      btn.addEventListener("click", () => copyText(btn.dataset.word + " — " + btn.dataset.translation));
    });

    const totalPages = Math.ceil(total / PAGE_SIZE);
    if (totalPages <= 1) {
      paginationEl.innerHTML = "";
      return;
    }
    let html = "";
    for (let i = 0; i < totalPages; i++) {
      html += `<button class="page-btn ${i === page ? "active" : ""}" data-page="${i}">${i + 1}</button>`;
    }
    paginationEl.innerHTML = html;
    paginationEl.querySelectorAll(".page-btn").forEach(btn => {
      btn.addEventListener("click", () => render(parseInt(btn.dataset.page)));
    });
  }

  searchEl.addEventListener("input", () => render(0));
  categoryEl.addEventListener("change", () => render(0));
  render(0);
})();
