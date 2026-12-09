// Banco expandido de palavras reais do cotidiano em português (distribuído nas 52 semanas do ano)
// Formato compacto: [PALAVRA, EMOJI, CATEGORIA]
window.EXTRA_WORD_ENTRIES = [
  // Animais
  ["ABELHA", "🐝", "Animais"], ["FORMIGA", "🐜", "Animais"], ["ARANHA", "🕷️", "Animais"],
  ["CORUJA", "🦉", "Animais"], ["ÁGUIA", "🦅", "Animais"], ["PINGUIM", "🐧", "Animais"],
  ["GOLFINHO", "🐬", "Animais"], ["BALEIA", "🐋", "Animais"], ["TUBARÃO", "🦈", "Animais"],
  ["POLVO", "🐙", "Animais"], ["CARANGUEJO", "🦀", "Animais"], ["JACARÉ", "🐊", "Animais"],
  ["COBRA", "🐍", "Animais"], ["LAGARTO", "🦎", "Animais"], ["CAMELO", "🐪", "Animais"],
  ["GIRAFA", "🦒", "Animais"], ["ZEBRA", "🦓", "Animais"], ["TIGRE", "🐯", "Animais"],
  ["URSO", "🐻", "Animais"], ["PANDA", "🐼", "Animais"], ["RAPOSA", "🦊", "Animais"],
  ["LOBO", "🐺", "Animais"], ["PORCO", "🐷", "Animais"], ["OVELHA", "🐑", "Animais"],
  ["CABRA", "🐐", "Animais"], ["GALINHA", "🐔", "Animais"], ["GALO", "🐓", "Animais"],
  ["PINTINHO", "🐥", "Animais"], ["POMBO", "🕊️", "Animais"], ["PAPAGAIO", "🦜", "Animais"],
  ["CORVO", "🐦‍⬛", "Animais"], ["ESQUILO", "🐿️", "Animais"], ["RATO", "🐭", "Animais"],
  ["MORCEGO", "🦇", "Animais"], ["CARACOL", "🐌", "Animais"], ["JOANINHA", "🐞", "Animais"],
  ["CANGURU", "🦘", "Animais"], ["HIPOPÓTAMO", "🦛", "Animais"], ["RINOCERONTE", "🦏", "Animais"],

  // Alimentos e Bebidas
  ["ABACAXI", "🍍", "Alimentos"], ["ABACATE", "🥑", "Alimentos"], ["PERA", "🍐", "Alimentos"],
  ["PÊSSEGO", "🍑", "Alimentos"], ["CEREJA", "🍒", "Alimentos"], ["KIWI", "🥝", "Alimentos"],
  ["COCO", "🥥", "Alimentos"], ["LIMÃO", "🍋", "Alimentos"], ["TOMATE", "🍅", "Alimentos"],
  ["BATATA", "🥔", "Alimentos"], ["CENOURA", "🥕", "Alimentos"], ["MILHO", "🌽", "Alimentos"],
  ["BRÓCOLIS", "🥦", "Alimentos"], ["ALFACE", "🥬", "Alimentos"], ["CEBOLA", "🧅", "Alimentos"],
  ["ALHO", "🧄", "Alimentos"], ["PIMENTA", "🌶️", "Alimentos"], ["COGUMELO", "🍄", "Alimentos"],
  ["AMENDOIM", "🥜", "Alimentos"], ["CASTANHA", "🌰", "Alimentos"], ["BISCOITO", "🍪", "Alimentos"],
  ["CHOCOLATE", "🍫", "Alimentos"], ["BALA", "🍬", "Alimentos"], ["PIRULITO", "🍭", "Alimentos"],
  ["PUDIM", "🍮", "Alimentos"], ["MEL", "🍯", "Alimentos"], ["SUCO", "🧃", "Alimentos"],
  ["CAFÉ", "☕", "Alimentos"], ["CHÁ", "🍵", "Alimentos"], ["MANTEIGA", "🧈", "Alimentos"],
  ["SALADA", "🥗", "Alimentos"], ["SOPA", "🍲", "Alimentos"], ["MACARRÃO", "🍝", "Alimentos"],
  ["PIZZA", "🍕", "Alimentos"], ["SANDUÍCHE", "🥪", "Alimentos"], ["TORTA", "🥧", "Alimentos"],
  ["CARNE", "🥩", "Alimentos"], ["FRANGO", "🍗", "Alimentos"], ["PEIXE", "🐟", "Alimentos"],

  // Casa e Móveis
  ["QUARTO", "🛏️", "Casa"], ["SALA", "🛋️", "Casa"], ["COZINHA", "🍳", "Casa"],
  ["BANHEIRO", "🚿", "Casa"], ["QUINTAL", "🌿", "Casa"], ["GARAGEM", "🚗", "Casa"],
  ["TELHADO", "🏠", "Casa"], ["PAREDE", "🧱", "Casa"], ["CHÃO", "🪵", "Casa"],
  ["ESCADA", "🪜", "Casa"], ["CADEIRA", "🪑", "Casa"], ["ARMÁRIO", "🗄️", "Casa"],
  ["ESPELHO", "🪞", "Casa"], ["TAPETE", "🧶", "Casa"], ["CORTINA", "🪟", "Casa"],
  ["TRAVESSEIRO", "🛌", "Casa"], ["COBERTOR", "🧣", "Casa"], ["LENÇOL", "🛏️", "Casa"],
  ["GELADEIRA", "🧊", "Casa"], ["FOGÃO", "🔥", "Casa"], ["PIA", "🚰", "Casa"],
  ["CHUVEIRO", "🚿", "Casa"], ["TORNEIRA", "🚰", "Casa"], ["VASO", "🪴", "Casa"],
  ["LÂMPADA", "💡", "Casa"], ["VASSOURA", "🧹", "Casa"], ["BALDE", "🪣", "Casa"],
  ["SABÃO", "🧼", "Casa"], ["TOALHA", "🧻", "Casa"], ["ESCOVA", "🪥", "Casa"],

  // Objetos e Escola
  ["CADERNO", "📓", "Escola"], ["CANETA", "🖊️", "Escola"], ["BORRACHA", "🧽", "Escola"],
  ["RÉGUA", "📏", "Escola"], ["TESOURA", "✂️", "Escola"], ["COLA", "🧴", "Escola"],
  ["MOCHILA", "🎒", "Escola"], ["ESTOJO", "👝", "Escola"], ["QUADRO", "🖼️", "Escola"],
  ["PAPEL", "📄", "Escola"], ["PINCEL", "🖌️", "Escola"], ["TINTA", "🎨", "Escola"],
  ["PRATO", "🍽️", "Objetos"], ["GARFO", "🍴", "Objetos"], ["FACA", "🔪", "Objetos"],
  ["COLHER", "🥄", "Objetos"], ["PANELA", "🍳", "Objetos"], ["GARRAFA", "🍾", "Objetos"],
  ["XÍCARA", "☕", "Objetos"], ["ÓCULOS", "👓", "Objetos"], ["GUARDA-CHUVA", "☂️", "Objetos"],
  ["TELEFONE", "☎️", "Objetos"], ["COMPUTADOR", "💻", "Objetos"], ["TELEVISÃO", "📺", "Objetos"],
  ["RÁDIO", "📻", "Objetos"], ["CÂMERA", "📷", "Objetos"], ["VIOLÃO", "🎸", "Objetos"],
  ["TAMBOR", "🥁", "Objetos"], ["PIANO", "🎹", "Objetos"], ["FLAUTA", "🪈", "Objetos"],
  ["BONECA", "🪆", "Objetos"], ["PIPA", "🪁", "Objetos"], ["BALÃO", "🎈", "Objetos"],
  ["PRESENTE", "🎁", "Objetos"], ["COROA", "👑", "Objetos"], ["ANEL", "💍", "Objetos"],

  // Roupas e Acessórios
  ["CALÇA", "👖", "Roupas"], ["VESTIDO", "👗", "Roupas"], ["SAIA", "👗", "Roupas"],
  ["CASACO", "🧥", "Roupas"], ["MEIA", "🧦", "Roupas"], ["TÊNIS", "👟", "Roupas"],
  ["SANDÁLIA", "🩴", "Roupas"], ["BOTA", "🥾", "Roupas"], ["CHAPÉU", "👒", "Roupas"],
  ["BONÉ", "🧢", "Roupas"], ["LUVA", "🧤", "Roupas"], ["CACHECOL", "🧣", "Roupas"],
  ["CINTO", "🥋", "Roupas"], ["BOLSA", "👜", "Roupas"], ["PIJAMA", "🛌", "Roupas"],

  // Corpo Humano
  ["CABELO", "💇", "Corpo"], ["ROSTO", "😊", "Corpo"], ["TESTA", "🙂", "Corpo"],
  ["SOBRANCELHA", "🤨", "Corpo"], ["BOCHECHA", "😊", "Corpo"], ["QUEIXO", "🧑", "Corpo"],
  ["PESCOÇO", "🧣", "Corpo"], ["OMBRO", "💪", "Corpo"], ["COTOVELO", "💪", "Corpo"],
  ["DEDO", "👆", "Corpo"], ["UNHA", "💅", "Corpo"], ["PEITO", "🫁", "Corpo"],
  ["BARRIGA", "🧍", "Corpo"], ["COSTAS", "🧍", "Corpo"], ["PERNA", "🦵", "Corpo"],
  ["JOELHO", "🦵", "Corpo"], ["TORNOZELO", "🦶", "Corpo"], ["LÍNGUA", "👅", "Corpo"],

  // Natureza e Tempo
  ["CÉU", "🌤️", "Natureza"], ["ARCO-ÍRIS", "🌈", "Natureza"], ["VENTO", "💨", "Natureza"],
  ["RAIO", "⚡", "Natureza"], ["TROVÃO", "⛈️", "Natureza"], ["NEVE", "❄️", "Natureza"],
  ["GELO", "🧊", "Natureza"], ["MAR", "🌊", "Natureza"], ["RIO", "🏞️", "Natureza"],
  ["LAGO", "🏞️", "Natureza"], ["CACHOEIRA", "🌊", "Natureza"], ["MONTANHA", "⛰️", "Natureza"],
  ["PEDRA", "🪨", "Natureza"], ["AREIA", "🏖️", "Natureza"], ["TERRA", "🌍", "Natureza"],
  ["FOLHA", "🍃", "Natureza"], ["GALHO", "🌿", "Natureza"], ["RAIZ", "🌱", "Natureza"],
  ["SEMENTE", "🌱", "Natureza"], ["GRAMA", "🌿", "Natureza"], ["ROSA", "🌹", "Natureza"],
  ["GIRASSOL", "🌻", "Natureza"], ["CACTUS", "🌵", "Natureza"], ["PALMEIRA", "🌴", "Natureza"],

  // Transportes e Lugares
  ["MOTO", "🏍️", "Transportes"], ["CAMINHÃO", "🚚", "Transportes"], ["TRATOR", "🚜", "Transportes"],
  ["METRÔ", "🚇", "Transportes"], ["TÁXI", "🚕", "Transportes"], ["AMBULÂNCIA", "🚑", "Transportes"],
  ["BOMBEIRO", "🚒", "Transportes"], ["POLÍCIA", "🚓", "Transportes"], ["NAVIO", "🚢", "Transportes"],
  ["FOGUETE", "🚀", "Transportes"], ["HELICÓPTERO", "🚁", "Transportes"], ["PATINS", "🛼", "Transportes"],
  ["CIDADE", "🏙️", "Lugares"], ["BAIRRO", "🏘️", "Lugares"], ["RUA", "🛣️", "Lugares"],
  ["PRAÇA", "🏞️", "Lugares"], ["MERCADO", "🛒", "Lugares"], ["PADARIA", "🥖", "Lugares"],
  ["FARMÁCIA", "💊", "Lugares"], ["HOSPITAL", "🏥", "Lugares"], ["IGREJA", "⛪", "Lugares"],
  ["CINEMA", "🎬", "Lugares"], ["CIRCO", "🎪", "Lugares"], ["FAZENDA", "🚜", "Lugares"],

  // Pessoas e Profissões
  ["BEBÊ", "👶", "Pessoas"], ["CRIANÇA", "🧒", "Pessoas"], ["JOVEM", "🧑", "Pessoas"],
  ["AVÔ", "👴", "Pessoas"], ["AVÓ", "👵", "Pessoas"], ["IRMÃO", "👦", "Pessoas"],
  ["IRMÃ", "👧", "Pessoas"], ["TIO", "👨", "Pessoas"], ["TIA", "👩", "Pessoas"],
  ["PRIMO", "🧑", "Pessoas"], ["PROFESSOR", "👩‍🏫", "Pessoas"], ["MÉDICO", "👩‍⚕️", "Pessoas"],
  ["DENTISTA", "🦷", "Pessoas"], ["COZINHEIRO", "👨‍🍳", "Pessoas"], ["PADEIRO", "🥖", "Pessoas"],
  ["ARTISTA", "🎨", "Pessoas"], ["CANTOR", "🎤", "Pessoas"], ["ATLETA", "🏃", "Pessoas"],

  // Emoções, Cores, Ações e Qualidades
  ["ALEGRIA", "😄", "Emoções"], ["CARINHO", "🤗", "Emoções"], ["PAZ", "🕊️", "Emoções"],
  ["CORAGEM", "🦁", "Emoções"], ["RESPEITO", "🤝", "Emoções"], ["SAUDADE", "💭", "Emoções"],
  ["SURPRESA", "😮", "Emoções"], ["VERMELHO", "🔴", "Cores"], ["AZUL", "🔵", "Cores"],
  ["AMARELO", "🟡", "Cores"], ["VERDE", "🟢", "Cores"], ["LARANJA", "🟠", "Cores"],
  ["ROXO", "🟣", "Cores"], ["ROSA", "🩷", "Cores"], ["PRETO", "⚫", "Cores"],
  ["BRANCO", "⚪", "Cores"], ["MARROM", "🟤", "Cores"], ["DOURADO", "✨", "Cores"],
  ["ANDAR", "🚶", "Ações"], ["PULAR", "🦘", "Ações"], ["NADAR", "🏊", "Ações"],
  ["LER", "📖", "Ações"], ["ESCREVER", "✍️", "Ações"], ["DESENHAR", "🖍️", "Ações"],
  ["PINTAR", "🎨", "Ações"], ["OUVIR", "👂", "Ações"], ["OLHAR", "👀", "Ações"],
  ["SORRIR", "😊", "Ações"], ["ABRAÇAR", "🤗", "Ações"], ["BEBER", "🥤", "Ações"],
  ["ACORDAR", "⏰", "Ações"], ["LAVAR", "🧼", "Ações"], ["ESCOVAR", "🪥", "Ações"],
  ["VESTIR", "👕", "Ações"], ["SENTAR", "🪑", "Ações"], ["LEVANTAR", "🧍", "Ações"],
  ["GRANDE", "🐘", "Qualidades"], ["PEQUENO", "🐜", "Qualidades"], ["ALTO", "🦒", "Qualidades"],
  ["BAIXO", "🐢", "Qualidades"], ["FORTE", "💪", "Qualidades"], ["DOCE", "🍯", "Qualidades"],
  ["QUENTE", "🔥", "Qualidades"], ["FRIO", "❄️", "Qualidades"], ["NOVO", "✨", "Qualidades"],
  ["BONITO", "🌸", "Qualidades"], ["LIMPO", "🧼", "Qualidades"], ["FELIZ", "😄", "Qualidades"]
];

window.EXTRA_WORDS = window.EXTRA_WORD_ENTRIES.map((entry, idx) => {
  const [word, emoji, category] = entry;
  const week = (idx % 52) + 1;
  const card = window.buildWordCard(word, category, emoji, week);
  return {
    ...card,
    prompt: `Vamos praticar a palavra ${word.toLowerCase()}! Ela é...`,
    options: ["MUITO LEGAL", "IMPORTANTE", "FÁCIL DE LER"],
    correct: "MUITO LEGAL",
    fullSentence: `Eu sei falar e escrever ${word.toLowerCase()}.`
  };
});
