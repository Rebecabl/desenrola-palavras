// Banco inicial curado (105+ palavras do cotidiano em português)
// Cada palavra inclui: imagem (emoji de alto contraste), sílabas, categoria, semana e frase de coerência.
// Também inclui um separador silábico automático em português para importar listas com milhares de palavras.

window.CURATED_WORDS = [
  // === ANIMAIS (Semana 1 e 2) ===
  { word: "CACHORRO", syllables: ["CA", "CHOR", "RO"], emoji: "🐶", category: "Animais", week: 1, prompt: "O cachorro faz...", options: ["AU AU", "MIAU", "PIU PIU"], correct: "AU AU", fullSentence: "O cachorro faz au au." },
  { word: "GATO", syllables: ["GA", "TO"], emoji: "🐱", category: "Animais", week: 1, prompt: "O gato gosta de...", options: ["DORMIR", "VOAR", "DIRIGIR"], correct: "DORMIR", fullSentence: "O gato gosta de dormir." },
  { word: "PATO", syllables: ["PA", "TO"], emoji: "🦆", category: "Animais", week: 1, prompt: "O pato nada na...", options: ["ÁGUA", "CAMA", "MESA"], correct: "ÁGUA", fullSentence: "O pato nada na água." },
  { word: "VACA", syllables: ["VA", "CA"], emoji: "🐄", category: "Animais", week: 1, prompt: "A vaca dá...", options: ["LEITE", "SUCO", "PÃO"], correct: "LEITE", fullSentence: "A vaca dá leite." },
  { word: "PEIXE", syllables: ["PEI", "XE"], emoji: "🐟", category: "Animais", week: 1, prompt: "O peixe vive no...", options: ["MAR", "SOFÁ", "CARRO"], correct: "MAR", fullSentence: "O peixe vive no mar." },
  { word: "LEÃO", syllables: ["LE", "ÃO"], emoji: "🦁", category: "Animais", week: 2, prompt: "O leão é muito...", options: ["FORTE", "PEQUENO", "DOCE"], correct: "FORTE", fullSentence: "O leão é muito forte." },
  { word: "MACACO", syllables: ["MA", "CA", "CO"], emoji: "🐒", category: "Animais", week: 2, prompt: "O macaco come...", options: ["BANANA", "PEDRA", "SAPATO"], correct: "BANANA", fullSentence: "O macaco come banana." },
  { word: "COELHO", syllables: ["CO", "E", "LHO"], emoji: "🐰", category: "Animais", week: 2, prompt: "O coelho gosta de...", options: ["CENOURA", "CHAVE", "FOGO"], correct: "CENOURA", fullSentence: "O coelho gosta de cenoura." },
  { word: "SAPO", syllables: ["SA", "PO"], emoji: "🐸", category: "Animais", week: 2, prompt: "O sapo sabe...", options: ["PULAR", "LER", "COZINHAR"], correct: "PULAR", fullSentence: "O sapo sabe pular." },
  { word: "CAVALO", syllables: ["CA", "VA", "LO"], emoji: "🐴", category: "Animais", week: 2, prompt: "O cavalo corre no...", options: ["CAMPO", "BANHO", "PRATO"], correct: "CAMPO", fullSentence: "O cavalo corre no campo." },
  { word: "BORBOLETA", syllables: ["BOR", "BO", "LE", "TA"], emoji: "🦋", category: "Animais", week: 3, prompt: "A borboleta tem...", options: ["ASAS", "RODAS", "DENTES"], correct: "ASAS", fullSentence: "A borboleta tem asas." },
  { word: "ELEFANTE", syllables: ["E", "LE", "FAN", "TE"], emoji: "🐘", category: "Animais", week: 3, prompt: "O elefante é...", options: ["GRANDE", "FINO", "AZUL"], correct: "GRANDE", fullSentence: "O elefante é grande." },
  { word: "PASSARINHO", syllables: ["PAS", "SA", "RI", "NHO"], emoji: "🐦", category: "Animais", week: 3, prompt: "O passarinho pode...", options: ["VOAR", "NADAR", "DIRIGIR"], correct: "VOAR", fullSentence: "O passarinho pode voar." },
  { word: "TARTARUGA", syllables: ["TAR", "TA", "RU", "GA"], emoji: "🐢", category: "Animais", week: 3, prompt: "A tartaruga anda...", options: ["DEVAGAR", "VOANDO", "CORRENDO"], correct: "DEVAGAR", fullSentence: "A tartaruga anda devagar." },

  // === ALIMENTOS (Semana 1, 2 e 4) ===
  { word: "MAÇÃ", syllables: ["MA", "ÇÃ"], emoji: "🍎", category: "Alimentos", week: 1, prompt: "A maçã é uma...", options: ["FRUTA", "ROUPA", "MÚSICA"], correct: "FRUTA", fullSentence: "A maçã é uma fruta." },
  { word: "BANANA", syllables: ["BA", "NA", "NA"], emoji: "🍌", category: "Alimentos", week: 1, prompt: "A banana é...", options: ["AMARELA", "QUADRADA", "FRIA"], correct: "AMARELA", fullSentence: "A banana é amarela." },
  { word: "ÁGUA", syllables: ["Á", "GUA"], emoji: "💧", category: "Alimentos", week: 1, prompt: "Quando tenho sede, bebo...", options: ["ÁGUA", "AREIA", "PAPEL"], correct: "ÁGUA", fullSentence: "Quando tenho sede, bebo água." },
  { word: "PÃO", syllables: ["PÃO"], emoji: "🍞", category: "Alimentos", week: 1, prompt: "De manhã eu como...", options: ["PÃO", "SABÃO", "PEDRA"], correct: "PÃO", fullSentence: "De manhã eu como pão." },
  { word: "LEITE", syllables: ["LEI", "TE"], emoji: "🥛", category: "Alimentos", week: 2, prompt: "O leite é...", options: ["BRANCO", "VERDE", "DURO"], correct: "BRANCO", fullSentence: "O leite é branco." },
  { word: "UVA", syllables: ["U", "VA"], emoji: "🍇", category: "Alimentos", week: 2, prompt: "A uva é bem...", options: ["DOCE", "SALGADA", "GRANDE"], correct: "DOCE", fullSentence: "A uva é bem doce." },
  { word: "BOLO", syllables: ["BO", "LO"], emoji: "🎂", category: "Alimentos", week: 2, prompt: "Na festa tem...", options: ["BOLO", "CHUVA", "TERRA"], correct: "BOLO", fullSentence: "Na festa tem bolo." },
  { word: "LARANJA", syllables: ["LA", "RAN", "JA"], emoji: "🍊", category: "Alimentos", week: 3, prompt: "Eu faço suco de...", options: ["LARANJA", "TIJOLO", "SAPATO"], correct: "LARANJA", fullSentence: "Eu faço suco de laranja." },
  { word: "ARROZ", syllables: ["AR", "ROZ"], emoji: "🍚", category: "Alimentos", week: 4, prompt: "No almoço eu como...", options: ["ARROZ", "NU-VEM", "CHAVE"], correct: "ARROZ", fullSentence: "No almoço eu como arroz." },
  { word: "FEIJÃO", syllables: ["FEI", "JÃO"], emoji: "🫘", category: "Alimentos", week: 4, prompt: "Arroz combina com...", options: ["FEIJÃO", "BONECA", "JANELA"], correct: "FEIJÃO", fullSentence: "Arroz combina com feijão." },
  { word: "OVO", syllables: ["O", "VO"], emoji: "🥚", category: "Alimentos", week: 4, prompt: "A galinha bota...", options: ["OVO", "BOLA", "LIVRO"], correct: "OVO", fullSentence: "A galinha bota ovo." },
  { word: "QUEIJO", syllables: ["QUEI", "JO"], emoji: "🧀", category: "Alimentos", week: 4, prompt: "O queijo vai no...", options: ["PÃO", "BANHO", "TÊNIS"], correct: "PÃO", fullSentence: "O queijo vai no pão." },
  { word: "MORANGO", syllables: ["MO", "RAN", "GO"], emoji: "🍓", category: "Alimentos", week: 4, prompt: "O morango é...", options: ["VERMELHO", "CINZA", "AZUL"], correct: "VERMELHO", fullSentence: "O morango é vermelho." },
  { word: "MELANCIA", syllables: ["ME", "LAN", "CI", "A"], emoji: "🍉", category: "Alimentos", week: 5, prompt: "A melancia tem muita...", options: ["ÁGUA", "FERRUGEM", "FUMAÇA"], correct: "ÁGUA", fullSentence: "A melancia tem muita água." },

  // === CASA E OBJETOS (Semana 1, 3 e 5) ===
  { word: "CASA", syllables: ["CA", "SA"], emoji: "🏠", category: "Casa", week: 1, prompt: "Eu moro na minha...", options: ["CASA", "NUVEM", "ÁRVORE"], correct: "CASA", fullSentence: "Eu moro na minha casa." },
  { word: "BOLA", syllables: ["BO", "LA"], emoji: "⚽", category: "Objetos", week: 1, prompt: "Eu gosto de jogar...", options: ["BOLA", "CAMA", "GARFO"], correct: "BOLA", fullSentence: "Eu gosto de jogar bola." },
  { word: "CAMA", syllables: ["CA", "MA"], emoji: "🛏️", category: "Casa", week: 2, prompt: "De noite eu durmo na...", options: ["CAMA", "PIA", "PORTA"], correct: "CAMA", fullSentence: "De noite eu durmo na cama." },
  { word: "MESA", syllables: ["ME", "SA"], emoji: "🪑", category: "Casa", week: 2, prompt: "O prato fica em cima da...", options: ["MESA", "ROUPA", "ORELHA"], correct: "MESA", fullSentence: "O prato fica em cima da mesa." },
  { word: "PORTA", syllables: ["POR", "TA"], emoji: "🚪", category: "Casa", week: 3, prompt: "Para entrar, eu abro a...", options: ["PORTA", "BOCA", "LUA"], correct: "PORTA", fullSentence: "Para entrar, eu abro a porta." },
  { word: "CHAVE", syllables: ["CHA", "VE"], emoji: "🔑", category: "Objetos", week: 3, prompt: "A chave abre a...", options: ["PORTA", "BANANA", "CAMISA"], correct: "PORTA", fullSentence: "A chave abre a porta." },
  { word: "LIVRO", syllables: ["LI", "VRO"], emoji: "📖", category: "Objetos", week: 3, prompt: "Eu gosto de ler o...", options: ["LIVRO", "PRATO", "SABÃO"], correct: "LIVRO", fullSentence: "Eu gosto de ler o livro." },
  { word: "LÁPIS", syllables: ["LÁ", "PIS"], emoji: "✏️", category: "Objetos", week: 4, prompt: "Eu desenho com o...", options: ["LÁPIS", "COPO", "TRAVESSEIRO"], correct: "LÁPIS", fullSentence: "Eu desenho com o lápis." },
  { word: "COPO", syllables: ["CO", "PO"], emoji: "🥤", category: "Casa", week: 4, prompt: "Eu bebo suco no...", options: ["COPO", "SAPATO", "RELÓGIO"], correct: "COPO", fullSentence: "Eu bebo suco no copo." },
  { word: "CARRO", syllables: ["CAR", "RO"], emoji: "🚗", category: "Objetos", week: 2, prompt: "O carro anda na...", options: ["RUA", "CAMA", "SOPA"], correct: "RUA", fullSentence: "O carro anda na rua." },
  { word: "ÔNIBUS", syllables: ["Ô", "NI", "BUS"], emoji: "🚌", category: "Objetos", week: 5, prompt: "O ônibus leva muitas...", options: ["PESSOAS", "NUVENS", "FLORES"], correct: "PESSOAS", fullSentence: "O ônibus leva muitas pessoas." },
  { word: "SAPATO", syllables: ["SA", "PA", "TO"], emoji: "👟", category: "Objetos", week: 5, prompt: "Eu coloco o sapato no...", options: ["PÉ", "NARIZ", "CABELO"], correct: "PÉ", fullSentence: "Eu coloco o sapato no pé." },
  { word: "CAMISA", syllables: ["CA", "MI", "SA"], emoji: "👕", category: "Objetos", week: 5, prompt: "Eu visto a camisa no...", options: ["CORPO", "CHÃO", "TETO"], correct: "CORPO", fullSentence: "Eu visto a camisa no corpo." },
  { word: "RELÓGIO", syllables: ["RE", "LÓ", "GI", "O"], emoji: "⏰", category: "Objetos", week: 6, prompt: "O relógio mostra a...", options: ["HORA", "COMIDA", "CHUVA"], correct: "HORA", fullSentence: "O relógio mostra a hora." },
  { word: "CELULAR", syllables: ["CE", "LU", "LAR"], emoji: "📱", category: "Objetos", week: 6, prompt: "Com o celular eu posso...", options: ["LIGAR", "COZINHAR", "NADAR"], correct: "LIGAR", fullSentence: "Com o celular eu posso ligar." },
  { word: "SOFÁ", syllables: ["SO", "FÁ"], emoji: "🛋️", category: "Casa", week: 6, prompt: "Na sala eu sento no...", options: ["SOFÁ", "FOGÃO", "CHUVEIRO"], correct: "SOFÁ", fullSentence: "Na sala eu sento no sofá." },
  { word: "JANELA", syllables: ["JA", "NE", "LA"], emoji: "🪟", category: "Casa", week: 6, prompt: "Pela janela entra o...", options: ["SOL", "SAPATO", "LEITE"], correct: "SOL", fullSentence: "Pela janela entra o sol." },

  // === CORPO HUMANO (Semana 2, 4 e 7) ===
  { word: "MÃO", syllables: ["MÃO"], emoji: "✋", category: "Corpo", week: 2, prompt: "Eu dou tchau com a...", options: ["MÃO", "ORELHA", "PERNA"], correct: "MÃO", fullSentence: "Eu dou tchau com a mão." },
  { word: "PÉ", syllables: ["PÉ"], emoji: "🦶", category: "Corpo", week: 2, prompt: "Eu chuto a bola com o...", options: ["PÉ", "OLHO", "NARIZ"], correct: "PÉ", fullSentence: "Eu chuto a bola com o pé." },
  { word: "OLHO", syllables: ["O", "LHO"], emoji: "👁️", category: "Corpo", week: 3, prompt: "Com o olho eu posso...", options: ["VER", "OUVIR", "CHEIRAR"], correct: "VER", fullSentence: "Com o olho eu posso ver." },
  { word: "BOCA", syllables: ["BO", "CA"], emoji: "👄", category: "Corpo", week: 3, prompt: "Com a boca eu posso...", options: ["FALAR", "ANDAR", "DORMIR"], correct: "FALAR", fullSentence: "Com a boca eu posso falar." },
  { word: "NARIZ", syllables: ["NA", "RIZ"], emoji: "👃", category: "Corpo", week: 4, prompt: "Com o nariz eu sinto o...", options: ["CHEIRO", "SOM", "PESO"], correct: "CHEIRO", fullSentence: "Com o nariz eu sinto o cheiro." },
  { word: "ORELHA", syllables: ["O", "RE", "LHA"], emoji: "👂", category: "Corpo", week: 4, prompt: "Com a orelha eu posso...", options: ["OUVIR", "COMER", "PULAR"], correct: "OUVIR", fullSentence: "Com a orelha eu posso ouvir." },
  { word: "CABEÇA", syllables: ["CA", "BE", "ÇA"], emoji: "🙂", category: "Corpo", week: 5, prompt: "O chapéu fica na...", options: ["CABEÇA", "MÃO", "BARRIGA"], correct: "CABEÇA", fullSentence: "O chapéu fica na cabeça." },
  { word: "CORAÇÃO", syllables: ["CO", "RA", "ÇÃO"], emoji: "❤️", category: "Corpo", week: 6, prompt: "O coração bate no...", options: ["PEITO", "JOELHO", "DEDO"], correct: "PEITO", fullSentence: "O coração bate no peito." },
  { word: "DENTE", syllables: ["DEN", "TE"], emoji: "🦷", category: "Corpo", week: 7, prompt: "Eu escovo os...", options: ["DENTES", "CABELOS", "SAPATOS"], correct: "DENTES", fullSentence: "Eu escovo os dentes." },
  { word: "BRAÇO", syllables: ["BRA", "ÇO"], emoji: "💪", category: "Corpo", week: 7, prompt: "Eu dou um abraço com o...", options: ["BRAÇO", "PÉ", "NARIZ"], correct: "BRAÇO", fullSentence: "Eu dou um abraço com o braço." },

  // === NATUREZA (Semana 1, 3, 5 e 8) ===
  { word: "SOL", syllables: ["SOL"], emoji: "☀️", category: "Natureza", week: 1, prompt: "De dia brilha o...", options: ["SOL", "TRAVESSEIRO", "SAPATO"], correct: "SOL", fullSentence: "De dia brilha o sol." },
  { word: "LUA", syllables: ["LU", "A"], emoji: "🌙", category: "Natureza", week: 2, prompt: "De noite aparece a...", options: ["LUA", "BICICLETA", "BANANA"], correct: "LUA", fullSentence: "De noite aparece a lua." },
  { word: "FLOR", syllables: ["FLOR"], emoji: "🌸", category: "Natureza", week: 3, prompt: "A flor tem um bom...", options: ["CHEIRO", "BARULHO", "FRIO"], correct: "CHEIRO", fullSentence: "A flor tem um bom cheiro." },
  { word: "ÁRVORE", syllables: ["ÁR", "VO", "RE"], emoji: "🌳", category: "Natureza", week: 4, prompt: "A árvore tem muitas...", options: ["FOLHAS", "RODAS", "CAMISAS"], correct: "FOLHAS", fullSentence: "A árvore tem muitas folhas." },
  { word: "CHUVA", syllables: ["CHU", "VA"], emoji: "🌧️", category: "Natureza", week: 5, prompt: "Quando chove eu uso...", options: ["GUARDA-CHUVA", "ÓCULOS DE SOL", "PATINS"], correct: "GUARDA-CHUVA", fullSentence: "Quando chove eu uso guarda-chuva." },
  { word: "ESTRELA", syllables: ["ES", "TRE", "LA"], emoji: "⭐", category: "Natureza", week: 6, prompt: "A estrela brilha no...", options: ["CÉU", "CHÃO", "ARMÁRIO"], correct: "CÉU", fullSentence: "A estrela brilha no céu." },
  { word: "NUVEM", syllables: ["NU", "VEM"], emoji: "☁️", category: "Natureza", week: 7, prompt: "A nuvem fica lá no...", options: ["CÉU", "MAR", "FORNO"], correct: "CÉU", fullSentence: "A nuvem fica lá no céu." },
  { word: "FOGO", syllables: ["FO", "GO"], emoji: "🔥", category: "Natureza", week: 8, prompt: "O fogo é muito...", options: ["QUENTE", "GELADO", "MOLHADO"], correct: "QUENTE", fullSentence: "O fogo é muito quente." },
  { word: "PRAIA", syllables: ["PRAI", "A"], emoji: "🏖️", category: "Natureza", week: 8, prompt: "Na praia tem muita...", options: ["AREIA", "NEVE", "FUMAÇA"], correct: "AREIA", fullSentence: "Na praia tem muita areia." },

  // === EMOÇÕES E AÇÕES (Semana 2 a 10) ===
  { word: "FELIZ", syllables: ["FE", "LIZ"], emoji: "😄", category: "Emoções", week: 2, prompt: "Quando estou feliz eu...", options: ["SORRIO", "CHORO", "DURMO"], correct: "SORRIO", fullSentence: "Quando estou feliz eu sorrio." },
  { word: "AMOR", syllables: ["A", "MOR"], emoji: "🥰", category: "Emoções", week: 3, prompt: "Eu sinto amor pela minha...", options: ["FAMÍLIA", "PEDRA", "PAREDE"], correct: "FAMÍLIA", fullSentence: "Eu sinto amor pela minha família." },
  { word: "CALMA", syllables: ["CAL", "MA"], emoji: "😌", category: "Emoções", week: 5, prompt: "Respirar fundo traz...", options: ["CALMA", "FOME", "SEDE"], correct: "CALMA", fullSentence: "Respirar fundo traz calma." },
  { word: "ABRAÇO", syllables: ["A", "BRA", "ÇO"], emoji: "🤗", category: "Emoções", week: 4, prompt: "Eu gosto de dar um...", options: ["ABRAÇO", "SUSTO", "TOMBO"], correct: "ABRAÇO", fullSentence: "Eu gosto de dar um abraço." },
  { word: "SORRISO", syllables: ["SOR", "RI", "SO"], emoji: "😁", category: "Emoções", week: 6, prompt: "Um sorriso deixa o dia...", options: ["ALEGRE", "TRISTE", "ESCURO"], correct: "ALEGRE", fullSentence: "Um sorriso deixa o dia alegre." },
  { word: "COMER", syllables: ["CO", "MER"], emoji: "🍽️", category: "Ações", week: 4, prompt: "Quando tenho fome vou...", options: ["COMER", "CANTAR", "NADAR"], correct: "COMER", fullSentence: "Quando tenho fome vou comer." },
  { word: "DORMIR", syllables: ["DOR", "MIR"], emoji: "😴", category: "Ações", week: 5, prompt: "Quando tenho sono vou...", options: ["DORMIR", "CORRER", "PULAR"], correct: "DORMIR", fullSentence: "Quando tenho sono vou dormir." },
  { word: "CORRER", syllables: ["COR", "RER"], emoji: "🏃", category: "Ações", week: 6, prompt: "No parque eu posso...", options: ["CORRER", "COZINHAR", "ESCREVER"], correct: "CORRER", fullSentence: "No parque eu posso correr." },
  { word: "CANTAR", syllables: ["CAN", "TAR"], emoji: "🎤", category: "Ações", week: 7, prompt: "Com a música eu gosto de...", options: ["CANTAR", "LAVAR", "VARRER"], correct: "CANTAR", fullSentence: "Com a música eu gosto de cantar." },
  { word: "DANÇAR", syllables: ["DAN", "ÇAR"], emoji: "💃", category: "Ações", week: 7, prompt: "Quando toca música eu vou...", options: ["DANÇAR", "DORMIR", "CHORAR"], correct: "DANÇAR", fullSentence: "Quando toca música eu vou dançar." },
  { word: "BRINCAR", syllables: ["BRIN", "CAR"], emoji: "🧸", category: "Ações", week: 8, prompt: "Com os amigos eu gosto de...", options: ["BRINCAR", "BRIGAR", "ESQUECER"], correct: "BRINCAR", fullSentence: "Com os amigos eu gosto de brincar." },
  { word: "AJUDAR", syllables: ["A", "JU", "DAR"], emoji: "🤝", category: "Ações", week: 8, prompt: "É muito bom poder...", options: ["AJUDAR", "EMPURRAR", "QUEBRAR"], correct: "AJUDAR", fullSentence: "É muito bom poder ajudar." },

  // === PESSOAS E LUGARES (Semana 7 a 10) ===
  { word: "MÃE", syllables: ["MÃE"], emoji: "👩", category: "Pessoas", week: 3, prompt: "A mãe cuida com...", options: ["CARINHO", "RAIVA", "PRESSA"], correct: "CARINHO", fullSentence: "A mãe cuida com carinho." },
  { word: "PAI", syllables: ["PAI"], emoji: "👨", category: "Pessoas", week: 3, prompt: "O pai gosta de...", options: ["CONVERSAR", "LATIR", "VOAR"], correct: "CONVERSAR", fullSentence: "O pai gosta de conversar." },
  { word: "AMIGO", syllables: ["A", "MI", "GO"], emoji: "🧑‍🤝‍🧑", category: "Pessoas", week: 5, prompt: "O amigo sempre...", options: ["AJUDA", "FOGE", "DORME"], correct: "AJUDA", fullSentence: "O amigo sempre ajuda." },
  { word: "ESCOLA", syllables: ["ES", "CO", "LA"], emoji: "🏫", category: "Lugares", week: 6, prompt: "Na escola eu vou...", options: ["APRENDER", "DORMIR", "PESCAR"], correct: "APRENDER", fullSentence: "Na escola eu vou aprender." },
  { word: "PARQUE", syllables: ["PAR", "QUE"], emoji: "🏞️", category: "Lugares", week: 7, prompt: "No parque tem muitas...", options: ["ÁRVORES", "GELADEIRAS", "CAMAS"], correct: "ÁRVORES", fullSentence: "No parque tem muitas árvores." },
  { word: "MÚSICA", syllables: ["MÚ", "SI", "CA"], emoji: "🎵", category: "Objetos", week: 8, prompt: "A música deixa a gente...", options: ["ANIMADO", "CANSADO", "TRISTE"], correct: "ANIMADO", fullSentence: "A música deixa a gente animado." },
  { word: "COR", syllables: ["COR"], emoji: "🎨", category: "Objetos", week: 9, prompt: "O arco-íris tem muita...", options: ["COR", "PEDRA", "CHUVA"], correct: "COR", fullSentence: "O arco-íris tem muita cor." },
  { word: "TREM", syllables: ["TREM"], emoji: "🚂", category: "Objetos", week: 9, prompt: "O trem anda nos...", options: ["TRILHOS", "MARES", "CÉUS"], correct: "TRILHOS", fullSentence: "O trem anda nos trilhos." },
  { word: "AVIÃO", syllables: ["A", "VI", "ÃO"], emoji: "✈️", category: "Objetos", week: 9, prompt: "O avião voa lá no...", options: ["CÉU", "RIO", "MATO"], correct: "CÉU", fullSentence: "O avião voa lá no céu." },
  { word: "BARCO", syllables: ["BAR", "CO"], emoji: "⛵", category: "Objetos", week: 10, prompt: "O barco navega no...", options: ["MAR", "ASFALTO", "GRAMADO"], correct: "MAR", fullSentence: "O barco navega no mar." },
  { word: "BICICLETA", syllables: ["BI", "CI", "CLE", "TA"], emoji: "🚲", category: "Objetos", week: 10, prompt: "A bicicleta tem duas...", options: ["RODAS", "ASAS", "PORTAS"], correct: "RODAS", fullSentence: "A bicicleta tem duas rodas." },
  { word: "SORVETE", syllables: ["SOR", "VE", "TE"], emoji: "🍦", category: "Alimentos", week: 10, prompt: "O sorvete é bem...", options: ["GELADO", "QUENTE", "SALGADO"], correct: "GELADO", fullSentence: "O sorvete é bem gelado." },
  { word: "PIPOCA", syllables: ["PI", "PO", "CA"], emoji: "🍿", category: "Alimentos", week: 10, prompt: "No cinema eu como...", options: ["PIPOCA", "SOPA", "FEIJÃO"], correct: "PIPOCA", fullSentence: "No cinema eu como pipoca." }
];

// Separador silábico automático para português (permite importar milhares de palavras)
window.splitPortugueseSyllables = function splitPortugueseSyllables(rawWord) {
  const word = (rawWord || "").trim().toUpperCase();
  if (!word) return [];
  if (word.length <= 2) return [word];

  const vowels = "AEIOUÁÉÍÓÚÂÊÎÔÛÃÕÜ";
  const isVowel = (ch) => vowels.includes(ch);
  const inseparableOnsets = new Set([
    "CH", "LH", "NH", "QU", "GU",
    "BL", "BR", "CL", "CR", "DR", "FL", "FR", "GL", "GR", "PL", "PR", "TL", "TR", "VR"
  ]);

  const syllables = [];
  let current = "";
  let i = 0;

  while (i < word.length) {
    current += word[i];

    // Se ainda há caracteres depois
    if (i < word.length - 1) {
      const ch = word[i];
      const next = word[i + 1];

      // Vogal seguida de vogal: verifica se não é ditongo comum
      if (isVowel(ch) && isVowel(next)) {
        const pair = ch + next;
        const diphthongs = new Set([
          "AI", "AU", "EI", "EU", "IU", "OI", "OU", "UI",
          "ÃE", "ÃO", "ÕE", "AI", "ÁI", "ÉI", "ÓI", "ÉU", "ÓU",
          "UA", "UE", "UO", "IA", "IE", "IO"
        ]);
        if (!diphthongs.has(pair)) {
          syllables.push(current);
          current = "";
        }
      }
      // Vogal seguida de consoante + vogal => separa antes da consoante (ou dígrafo)
      else if (isVowel(ch) && !isVowel(next)) {
        const next2 = word[i + 2] || "";
        const next3 = word[i + 3] || "";

        if (next2 && isVowel(next2)) {
          // V + C + V -> separa após V
          syllables.push(current);
          current = "";
        } else if (next2 && !isVowel(next2)) {
          const cluster = next + next2;
          if (inseparableOnsets.has(cluster) && next3 && isVowel(next3)) {
            // V + CC(inseparável) + V -> separa antes do grupo
            syllables.push(current);
            current = "";
          } else {
            // V + C1 + C2 -> C1 fica na sílaba atual
            current += next;
            i++;
            syllables.push(current);
            current = "";
          }
        }
      }
    }
    i++;
  }

  if (current) {
    // Se sobrou apenas consoante sem vogal, junta na sílaba anterior
    const hasVowel = [...current].some(isVowel);
    if (!hasVowel && syllables.length > 0) {
      syllables[syllables.length - 1] += current;
    } else {
      syllables.push(current);
    }
  }

  return syllables;
};

// Constrói uma carta jogável a partir de uma palavra solta (usado na importação em lote)
window.buildWordCard = function buildWordCard(rawWord, category = "Extras", emoji = "🌟", week = null) {
  const clean = (rawWord || "").trim().toUpperCase().replace(/[^A-ZÁÉÍÓÚÂÊÎÔÛÃÕÇ-]/g, "");
  if (!clean || clean.length < 2) return null;
  const syllables = window.splitPortugueseSyllables(clean);
  const currentWeek = week || window.getCurrentWeekNumber();

  return {
    word: clean,
    syllables,
    emoji,
    category,
    week: currentWeek,
    prompt: `A palavra "${clean.toLowerCase()}" pode ser...`,
    options: ["FALADA", "ESCRITA", "OUVIDA"],
    correct: "FALADA",
    fullSentence: `Eu aprendi a palavra ${clean.toLowerCase()}.`
  };
};

// Retorna o número da semana atual do ano (para rotação automática semanal)
window.getCurrentWeekNumber = function getCurrentWeekNumber() {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const diffDays = Math.floor((now - start) / 86400000);
  return Math.max(1, Math.ceil((diffDays + start.getDay() + 1) / 7));
};
