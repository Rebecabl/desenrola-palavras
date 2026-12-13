(() => {
  const STORAGE_CUSTOM_WORDS = "desenrola_custom_words_v1";
  const STORAGE_STARS = "desenrola_stars_v1";
  const STORAGE_SETTINGS = "desenrola_settings_v1";

  const state = {
    allWords: [],
    filteredWords: [],
    currentIndex: 0,
    mode: "conhecer", // conhecer | silabas | soletrar | falar
    filterWeekOnly: true,
    selectedCategory: "TODAS",
    stars: Number(localStorage.getItem(STORAGE_STARS) || 0),
    settings: {
      voiceRate: 0.9,
      voiceName: "",
      speechTolerance: 0.55,
      ...safeParse(localStorage.getItem(STORAGE_SETTINGS), {})
    },
    syllableProgress: [],
    letterProgress: [],
    activeRecognition: null
  };

  function safeParse(str, fallback) {
    try {
      return str ? JSON.parse(str) : fallback;
    } catch {
      return fallback;
    }
  }

  // Elementos DOM
  const el = {
    starsCount: document.getElementById("stars-count"),
    weekBadge: document.getElementById("week-badge"),
    totalWordsBadge: document.getElementById("total-words-badge"),
    btnFilterWeek: document.getElementById("btn-filter-week"),
    btnFilterAll: document.getElementById("btn-filter-all"),
    categorySelect: document.getElementById("category-select"),
    btnPrevWord: document.getElementById("btn-prev-word"),
    btnNextWord: document.getElementById("btn-next-word"),
    wordCounter: document.getElementById("word-counter"),
    modeTabs: document.querySelectorAll(".mode-tab"),
    wordEmoji: document.getElementById("word-emoji"),
    wordCategory: document.getElementById("word-category"),
    btnSpeakWord: document.getElementById("btn-speak-word"),
    btnSpeakSyllables: document.getElementById("btn-speak-syllables"),
    feedbackBanner: document.getElementById("feedback-banner"),

    // Painéis
    panels: {
      conhecer: document.getElementById("mode-conhecer"),
      silabas: document.getElementById("mode-silabas"),
      soletrar: document.getElementById("mode-soletrar"),
      falar: document.getElementById("mode-falar")
    },

    // Conhecer
    bigWordDisplay: document.getElementById("big-word-display"),
    syllablesPreview: document.getElementById("syllables-preview"),
    btnGoSilabas: document.getElementById("btn-go-silabas"),

    // Sílabas
    syllableSlots: document.getElementById("syllable-slots"),
    syllableChoices: document.getElementById("syllable-choices"),
    btnResetSyllables: document.getElementById("btn-reset-syllables"),
    btnGoSoletrar: document.getElementById("btn-go-soletrar"),

    // Soletrar
    letterSlots: document.getElementById("letter-slots"),
    letterChoices: document.getElementById("letter-choices"),
    btnHintLetter: document.getElementById("btn-hint-letter"),
    btnResetLetters: document.getElementById("btn-reset-letters"),
    btnGoFalar: document.getElementById("btn-go-falar"),

    // Falar e Frase
    speechTargetWord: document.getElementById("speech-target-word"),
    btnMicWord: document.getElementById("btn-mic-word"),
    btnCompanionOk: document.getElementById("btn-companion-ok"),
    speechHeard: document.getElementById("speech-heard"),
    sentencePrompt: document.getElementById("sentence-prompt"),
    sentenceOptions: document.getElementById("sentence-options"),
    fullSentenceBox: document.getElementById("full-sentence-box"),
    fullSentenceText: document.getElementById("full-sentence-text"),
    btnListenSentence: document.getElementById("btn-listen-sentence"),
    btnMicSentence: document.getElementById("btn-mic-sentence"),
    btnFinishWord: document.getElementById("btn-finish-word"),

    // Admin modal
    adminModal: document.getElementById("admin-modal"),
    btnOpenAdmin: document.getElementById("btn-open-admin"),
    btnCloseAdmin: document.getElementById("btn-close-admin"),
    voiceRateSelect: document.getElementById("voice-rate-select"),
    voiceNameSelect: document.getElementById("voice-name-select"),
    btnTestVoice: document.getElementById("btn-test-voice"),
    speechToleranceSelect: document.getElementById("speech-tolerance-select"),
    newWordText: document.getElementById("new-word-text"),
    newWordEmoji: document.getElementById("new-word-emoji"),
    newWordCategory: document.getElementById("new-word-category"),
    newWordSentence: document.getElementById("new-word-sentence"),
    btnAddSingleWord: document.getElementById("btn-add-single-word"),
    bulkWordsInput: document.getElementById("bulk-words-input"),
    btnImportBulk: document.getElementById("btn-import-bulk"),
    fileImportInput: document.getElementById("file-import-input"),
    btnClearCustom: document.getElementById("btn-clear-custom"),
    importStatus: document.getElementById("import-status")
  };

  // Inicialização
  function init() {
    loadWords();
    initVoices();
    bindEvents();
    applySettingsUI();
    updateStars(0);
    applyFilters();
  }

  function loadWords() {
    const curated = window.CURATED_WORDS || [];
    const seen = new Set(curated.map((w) => w.word));
    const extras = (window.EXTRA_WORDS || []).filter((w) => !seen.has(w.word));
    const customWords = safeParse(localStorage.getItem(STORAGE_CUSTOM_WORDS), []);
    state.allWords = [...curated, ...extras, ...customWords];
    el.totalWordsBadge.textContent = state.allWords.length;
    populateCategories();
  }

  function populateCategories() {
    const categories = Array.from(new Set(state.allWords.map((w) => w.category || "Extras"))).sort();
    const current = el.categorySelect.value || "TODAS";
    el.categorySelect.innerHTML = `<option value="TODAS">Todas as categorias</option>`;
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = cat;
      el.categorySelect.appendChild(opt);
    });
    if (categories.includes(current)) {
      el.categorySelect.value = current;
    }
  }

  function getActiveWeekCycle() {
    const realWeek = window.getCurrentWeekNumber();
    return ((realWeek - 1) % 10) + 1;
  }

  function applyFilters() {
    const weekCycle = getActiveWeekCycle();
    const realWeek = window.getCurrentWeekNumber();
    el.weekBadge.textContent = realWeek;

    state.filteredWords = state.allWords.filter((item) => {
      const catMatch = state.selectedCategory === "TODAS" || item.category === state.selectedCategory;
      if (!catMatch) return false;
      if (!state.filterWeekOnly) return true;
      return item.week === weekCycle || item.week === realWeek;
    });

    if (state.filteredWords.length === 0) {
      state.filteredWords = [...state.allWords];
    }

    state.currentIndex = 0;
    renderWord();
  }

  function currentWord() {
    return state.filteredWords[state.currentIndex] || state.allWords[0];
  }

  // Síntese de Voz (pt-BR com seleção da voz mais natural disponível)
  function getPtBrVoices() {
    if (!("speechSynthesis" in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];
    const ptBr = all.filter((v) => /pt[-_]br/i.test(v.lang));
    const ptAny = ptBr.length ? ptBr : all.filter((v) => /^pt/i.test(v.lang));

    const score = (v) => {
      const name = (v.name || "").toLowerCase();
      let s = 0;
      if (/pt[-_]br/i.test(v.lang)) s += 50;
      if (name.includes("natural") || name.includes("online")) s += 40;
      if (name.includes("google")) s += 35;
      if (name.includes("francisca") || name.includes("thalita") || name.includes("antonio")) s += 25;
      if (name.includes("maria") || name.includes("luciana")) s += 15;
      return s;
    };

    return [...ptAny].sort((a, b) => score(b) - score(a));
  }

  function initVoices() {
    if (!("speechSynthesis" in window)) return;
    const populate = () => {
      const voices = getPtBrVoices();
      const current = state.settings.voiceName || "";
      el.voiceNameSelect.innerHTML = `<option value="">Automática (melhor pt-BR)</option>`;
      voices.forEach((v) => {
        const opt = document.createElement("option");
        opt.value = v.name;
        opt.textContent = `${v.name} (${v.lang})`;
        el.voiceNameSelect.appendChild(opt);
      });
      if (current && voices.some((v) => v.name === current)) {
        el.voiceNameSelect.value = current;
      }
    };
    populate();
    window.speechSynthesis.onvoiceschanged = populate;
  }

  function pickVoice() {
    const voices = getPtBrVoices();
    if (!voices.length) return null;
    if (state.settings.voiceName) {
      const chosen = voices.find((v) => v.name === state.settings.voiceName);
      if (chosen) return chosen;
    }
    return voices[0];
  }

  function createUtterance(text, rate) {
    const utter = new SpeechSynthesisUtterance(String(text).toLowerCase());
    const voice = pickVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "pt-BR";
    }
    utter.rate = rate;
    utter.pitch = 1.0;
    return utter;
  }

  function speak(text, rateOverride = null) {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const rate = rateOverride ?? Number(state.settings.voiceRate || 0.9);
    window.speechSynthesis.speak(createUtterance(text, rate));
  }

  function speakSyllablesSlowly(syllables) {
    if (!("speechSynthesis" in window) || !syllables.length) return;
    window.speechSynthesis.cancel();
    const rate = Math.max(0.7, Number(state.settings.voiceRate || 0.9) - 0.15);
    let idx = 0;
    const next = () => {
      if (idx >= syllables.length) return;
      const utter = createUtterance(syllables[idx], rate);
      idx++;
      utter.onend = () => setTimeout(next, 220);
      window.speechSynthesis.speak(utter);
    };
    next();
  }

  // Feedback gentil (sempre positivo)
  function showFeedback(message, type = "success") {
    el.feedbackBanner.textContent = message;
    el.feedbackBanner.className = `feedback-banner ${type}`;
    el.feedbackBanner.classList.remove("hidden");
  }

  function hideFeedback() {
    el.feedbackBanner.classList.add("hidden");
  }

  function updateStars(delta) {
    state.stars += delta;
    localStorage.setItem(STORAGE_STARS, String(state.stars));
    el.starsCount.textContent = state.stars;
  }

  // Renderização principal
  function renderWord() {
    const item = currentWord();
    if (!item) return;

    hideFeedback();
    el.wordCounter.textContent = `${state.currentIndex + 1} / ${state.filteredWords.length}`;
    el.wordEmoji.textContent = item.emoji || "🌟";
    el.wordEmoji.setAttribute("aria-label", `Imagem de ${item.word}`);
    el.wordCategory.textContent = item.category || "Geral";

    renderConhecer(item);
    renderSilabas(item);
    renderSoletrar(item);
    renderFalar(item);
  }

  function switchMode(mode) {
    state.mode = mode;
    hideFeedback();
    el.modeTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.mode === mode);
    });
    Object.entries(el.panels).forEach(([key, panel]) => {
      panel.classList.toggle("hidden", key !== mode);
    });
  }

  // MODO 1: CONHECER
  function renderConhecer(item) {
    el.bigWordDisplay.textContent = item.word;
    el.syllablesPreview.innerHTML = "";
    item.syllables.forEach((syl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "syllable-pill";
      btn.textContent = syl;
      btn.addEventListener("click", () => speak(syl));
      el.syllablesPreview.appendChild(btn);
    });
  }

  // MODO 2: SÍLABAS
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function renderSilabas(item) {
    state.syllableProgress = [];
    el.btnGoSoletrar.classList.add("hidden");
    el.syllableSlots.innerHTML = "";
    el.syllableChoices.innerHTML = "";

    item.syllables.forEach(() => {
      const slot = document.createElement("div");
      slot.className = "slot-box";
      slot.textContent = "_";
      el.syllableSlots.appendChild(slot);
    });

    const shuffled = shuffle(item.syllables.map((syl, idx) => ({ syl, idx })));
    shuffled.forEach((entry) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-tile";
      btn.textContent = entry.syl;
      btn.addEventListener("click", () => {
        speak(entry.syl);
        const expected = item.syllables[state.syllableProgress.length];
        if (entry.syl === expected) {
          const slotEl = el.syllableSlots.children[state.syllableProgress.length];
          slotEl.textContent = entry.syl;
          slotEl.classList.add("filled");
          state.syllableProgress.push(entry.syl);
          btn.disabled = true;

          if (state.syllableProgress.length === item.syllables.length) {
            updateStars(1);
            showFeedback(`Muito bem! Você montou ${item.word}! ⭐`, "success");
            speak(item.word);
            el.btnGoSoletrar.classList.remove("hidden");
          }
        } else {
          showFeedback(`Quase! A próxima sílaba começa com "${expected[0]}". Tente de novo!`, "gentle");
        }
      });
      el.syllableChoices.appendChild(btn);
    });
  }

  // MODO 3: SOLETRAR
  function renderSoletrar(item) {
    const letters = [...item.word];
    state.letterProgress = [];
    el.btnGoFalar.classList.add("hidden");
    el.letterSlots.innerHTML = "";
    el.letterChoices.innerHTML = "";

    letters.forEach(() => {
      const slot = document.createElement("div");
      slot.className = "slot-box";
      slot.textContent = "_";
      el.letterSlots.appendChild(slot);
    });

    const shuffled = shuffle(letters.map((ch, idx) => ({ ch, idx })));
    shuffled.forEach((entry) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-tile";
      btn.dataset.letter = entry.ch;
      btn.textContent = entry.ch;
      btn.addEventListener("click", () => {
        speak(entry.ch);
        const expected = letters[state.letterProgress.length];
        if (entry.ch === expected) {
          const slotEl = el.letterSlots.children[state.letterProgress.length];
          slotEl.textContent = entry.ch;
          slotEl.classList.add("filled");
          state.letterProgress.push(entry.ch);
          btn.disabled = true;

          if (state.letterProgress.length === letters.length) {
            updateStars(1);
            showFeedback(`Parabéns! Você soletrou ${item.word} todinha! 🎉`, "success");
            speak(item.word);
            el.btnGoFalar.classList.remove("hidden");
          }
        } else {
          showFeedback(`Quase lá! A próxima letra é "${expected}". Você consegue!`, "gentle");
        }
      });
      el.letterChoices.appendChild(btn);
    });
  }

  // MODO 4: FALAR E COERÊNCIA
  function renderFalar(item) {
    el.speechTargetWord.textContent = item.word;
    el.speechHeard.textContent = "Toque no microfone quando estiver pronto.";
    el.sentencePrompt.textContent = item.prompt || `Complete a frase sobre ${item.word.toLowerCase()}:`;
    el.fullSentenceBox.classList.add("hidden");
    el.sentenceOptions.innerHTML = "";

    const options = item.options && item.options.length ? item.options : ["LEGAL", "BONITO", "IMPORTANTE"];
    shuffle(options).forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-tile";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        speak(opt);
        if (!item.correct || opt === item.correct) {
          const sentence = item.fullSentence || `${item.word} é muito legal!`;
          el.fullSentenceText.textContent = sentence;
          el.fullSentenceBox.classList.remove("hidden");
          updateStars(1);
          showFeedback("Que frase ótima! Agora tente ouvir ou falar a frase inteira! 💬", "success");
        } else {
          showFeedback("Boa tentativa! Vamos escolher a opção que combina mais com a imagem?", "gentle");
        }
      });
      el.sentenceOptions.appendChild(btn);
    });
  }

  // Normalização e distância de Levenshtein (comparação tolerante de fala)
  function normalizeText(str) {
    return (str || "")
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Z0-9 ]/g, "")
      .trim();
  }

  function similarity(a, b) {
    const s1 = normalizeText(a);
    const s2 = normalizeText(b);
    if (!s1 || !s2) return 0;
    if (s1 === s2 || s1.includes(s2) || s2.includes(s1)) return 1;

    const m = s1.length;
    const n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;

    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return 1 - dp[m][n] / Math.max(m, n);
  }

  function startSpeechRecognition(targetText, buttonEl, onSuccess) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      el.speechHeard.textContent = "Este navegador não suporta microfone automático. Use o botão 'Validar com Acompanhante'!";
      showFeedback("Sem problemas! Use o botão 'Validar com Acompanhante' ou teste no Google Chrome / Edge.", "gentle");
      return;
    }

    if (state.activeRecognition) {
      state.activeRecognition.stop();
    }

    const recognition = new SpeechRecognition();
    state.activeRecognition = recognition;
    recognition.lang = "pt-BR";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    buttonEl.classList.add("listening");
    el.speechHeard.textContent = "🎙️ Estou ouvindo... pode falar!";

    recognition.onresult = (event) => {
      const results = Array.from(event.results[0] || []);
      const transcripts = results.map((r) => r.transcript);
      const bestTranscript = transcripts[0] || "";
      el.speechHeard.textContent = `Você disse: "${bestTranscript}"`;

      const tolerance = Number(state.settings.speechTolerance || 0.55);
      const matched = transcripts.some((t) => similarity(t, targetText) >= tolerance);

      if (matched) {
        updateStars(2);
        showFeedback("Incrível! Você falou super bem! 🌟🌟", "success");
        onSuccess();
      } else {
        showFeedback("Muito bom tentar! Quer ouvir de novo e tentar mais uma vez, ou validar com acompanhante?", "gentle");
      }
    };

    recognition.onerror = () => {
      el.speechHeard.textContent = "Não consegui captar o áudio. Tente falar mais perto ou validar com acompanhante.";
    };

    recognition.onend = () => {
      buttonEl.classList.remove("listening");
      state.activeRecognition = null;
    };

    recognition.start();
  }

  // Eventos
  function bindEvents() {
    el.modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchMode(tab.dataset.mode));
    });

    el.btnFilterWeek.addEventListener("click", () => {
      state.filterWeekOnly = true;
      el.btnFilterWeek.classList.add("active");
      el.btnFilterAll.classList.remove("active");
      applyFilters();
    });

    el.btnFilterAll.addEventListener("click", () => {
      state.filterWeekOnly = false;
      el.btnFilterAll.classList.add("active");
      el.btnFilterWeek.classList.remove("active");
      applyFilters();
    });

    el.categorySelect.addEventListener("change", () => {
      state.selectedCategory = el.categorySelect.value;
      applyFilters();
    });

    el.btnPrevWord.addEventListener("click", () => {
      state.currentIndex = (state.currentIndex - 1 + state.filteredWords.length) % state.filteredWords.length;
      renderWord();
    });

    el.btnNextWord.addEventListener("click", () => {
      state.currentIndex = (state.currentIndex + 1) % state.filteredWords.length;
      renderWord();
    });

    el.btnSpeakWord.addEventListener("click", () => speak(currentWord().word));
    el.btnSpeakSyllables.addEventListener("click", () => speakSyllablesSlowly(currentWord().syllables));

    el.btnGoSilabas.addEventListener("click", () => switchMode("silabas"));
    el.btnResetSyllables.addEventListener("click", () => renderSilabas(currentWord()));
    el.btnGoSoletrar.addEventListener("click", () => switchMode("soletrar"));

    el.btnResetLetters.addEventListener("click", () => renderSoletrar(currentWord()));
    el.btnHintLetter.addEventListener("click", () => {
      const letters = [...currentWord().word];
      const next = letters[state.letterProgress.length];
      if (next) {
        speak(next);
        showFeedback(`Dica: a próxima letra é "${next}"!`, "gentle");
      }
    });
    el.btnGoFalar.addEventListener("click", () => switchMode("falar"));

    el.btnMicWord.addEventListener("click", () => {
      startSpeechRecognition(currentWord().word, el.btnMicWord, () => {});
    });

    el.btnCompanionOk.addEventListener("click", () => {
      updateStars(2);
      showFeedback("Ótimo esforço! Palavra validada com sucesso! 🌟🌟", "success");
    });

    el.btnListenSentence.addEventListener("click", () => {
      speak(el.fullSentenceText.textContent);
    });

    el.btnMicSentence.addEventListener("click", () => {
      startSpeechRecognition(el.fullSentenceText.textContent, el.btnMicSentence, () => {});
    });

    el.btnFinishWord.addEventListener("click", () => {
      state.currentIndex = (state.currentIndex + 1) % state.filteredWords.length;
      switchMode("conhecer");
      renderWord();
    });

    // Painel Professor / Responsável
    el.btnOpenAdmin.addEventListener("click", () => el.adminModal.classList.remove("hidden"));
    el.btnCloseAdmin.addEventListener("click", () => el.adminModal.classList.add("hidden"));

    el.voiceRateSelect.addEventListener("change", () => {
      state.settings.voiceRate = Number(el.voiceRateSelect.value);
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
    });

    el.voiceNameSelect.addEventListener("change", () => {
      state.settings.voiceName = el.voiceNameSelect.value;
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
    });

    el.btnTestVoice.addEventListener("click", () => {
      speak("Olá! Vamos desenrolar as palavras juntos!");
    });

    el.speechToleranceSelect.addEventListener("change", () => {
      state.settings.speechTolerance = Number(el.speechToleranceSelect.value);
      localStorage.setItem(STORAGE_SETTINGS, JSON.stringify(state.settings));
    });

    el.btnAddSingleWord.addEventListener("click", () => {
      const raw = el.newWordText.value.trim();
      if (!raw) return;
      const emoji = el.newWordEmoji.value.trim() || "🌟";
      const category = el.newWordCategory.value.trim() || "Personalizadas";
      const sentence = el.newWordSentence.value.trim();

      const card = window.buildWordCard(raw, category, emoji, getActiveWeekCycle());
      if (!card) return;
      if (sentence) {
        card.fullSentence = sentence;
      }

      saveCustomWords([card]);
      el.newWordText.value = "";
      el.newWordEmoji.value = "";
      el.newWordCategory.value = "";
      el.newWordSentence.value = "";
      el.importStatus.textContent = `Palavra "${card.word}" adicionada à semana atual!`;
    });

    el.btnImportBulk.addEventListener("click", () => {
      const rawText = el.bulkWordsInput.value;
      importWordsFromText(rawText);
    });

    el.fileImportInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const content = String(ev.target.result || "");
        if (file.name.endsWith(".json")) {
          const parsed = safeParse(content, []);
          if (Array.isArray(parsed)) {
            const cards = parsed
              .map((entry) =>
                typeof entry === "string"
                  ? window.buildWordCard(entry, "Importadas", "📘", getActiveWeekCycle())
                  : { ...window.buildWordCard(entry.word, entry.category || "Importadas", entry.emoji || "📘", entry.week || getActiveWeekCycle()), ...entry }
              )
              .filter(Boolean);
            saveCustomWords(cards);
            el.importStatus.textContent = `${cards.length} palavras importadas do JSON!`;
            return;
          }
        }
        importWordsFromText(content);
      };
      reader.readAsText(file, "UTF-8");
    });

    el.btnClearCustom.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_CUSTOM_WORDS);
      loadWords();
      applyFilters();
      el.importStatus.textContent = "Palavras extras removidas. Banco inicial restaurado.";
    });
  }

  function importWordsFromText(rawText) {
    const tokens = (rawText || "")
      .split(/[\n,;]+/)
      .map((t) => t.trim())
      .filter((t) => t.length >= 2);

    const existing = new Set(state.allWords.map((w) => w.word));
    const cards = [];
    const week = getActiveWeekCycle();

    for (const token of tokens) {
      const clean = token.toUpperCase().replace(/[^A-ZÁÉÍÓÚÂÊÎÔÛÃÕÇ-]/g, "");
      if (clean.length >= 2 && !existing.has(clean)) {
        existing.add(clean);
        const card = window.buildWordCard(clean, "Importadas", "📘", week);
        if (card) cards.push(card);
      }
    }

    if (cards.length > 0) {
      saveCustomWords(cards);
      el.bulkWordsInput.value = "";
      el.importStatus.textContent = `${cards.length} novas palavras importadas com sílabas automáticas!`;
    } else {
      el.importStatus.textContent = "Nenhuma palavra nova encontrada para importar.";
    }
  }

  function saveCustomWords(newCards) {
    const existing = safeParse(localStorage.getItem(STORAGE_CUSTOM_WORDS), []);
    const merged = [...existing, ...newCards];
    try {
      localStorage.setItem(STORAGE_CUSTOM_WORDS, JSON.stringify(merged));
    } catch {
      // Se passar do limite do localStorage (~5MB), mantém em memória na sessão
      el.importStatus.textContent = "Lista muito grande para salvar no navegador; carregada nesta sessão!";
    }
    const curated = window.CURATED_WORDS || [];
    const seen = new Set(curated.map((w) => w.word));
    const extras = (window.EXTRA_WORDS || []).filter((w) => !seen.has(w.word));
    state.allWords = [...curated, ...extras, ...merged];
    el.totalWordsBadge.textContent = state.allWords.length;
    populateCategories();
    applyFilters();
  }

  function applySettingsUI() {
    el.voiceRateSelect.value = String(state.settings.voiceRate || 0.9);
    el.speechToleranceSelect.value = String(state.settings.speechTolerance || 0.55);
  }

  init();
})();
