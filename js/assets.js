const PIECE_NEO_BASE = 'https://images.chesscomfiles.com/chess-themes/pieces/neo/150/';
const PIECE_CBURNETT_BASE = 'https://lichess1.org/assets/piece/cburnett/';

function getPieceUrls(color, type) {
  const neo = `${PIECE_NEO_BASE}${color}${type}.png`;
  const cburnett = `${PIECE_CBURNETT_BASE}${color}${type.toUpperCase()}.svg`;
  return { neo, cburnett };
}

function createPieceImg(color, type) {
  const { neo, cburnett } = getPieceUrls(color, type);
  const img = document.createElement('img');
  img.src = neo;
  img.alt = color + type;
  img.draggable = false;
  img.onerror = function () {
    if (this.dataset.fallback) return;
    this.dataset.fallback = '1';
    this.src = cburnett;
  };
  return img;
}

const CLASS_META = {
  brilliant:  { label: 'Genialny',      color: '#1baca6', bg: 'linear-gradient(135deg, #2be0d7 0%, #1baca6 55%, #0f827d 100%)', main: true,  mood: 'brilliant' },
  great:      { label: 'Wspaniały',     color: '#5c8bb0', bg: 'linear-gradient(135deg, #7cb4e0 0%, #5c8bb0 60%, #3d698c 100%)', main: true,  mood: 'happy' },
  best:       { label: 'Najlepszy',     color: '#96bc4b', bg: 'linear-gradient(135deg, #aad459 0%, #8eb542 100%)', main: true,  mood: 'happy' },
  excellent:  { label: 'Doskonały',     color: '#96bc4b', bg: 'linear-gradient(135deg, #a4cc56 0%, #88ad40 100%)', main: false, mood: 'happy' },
  good:       { label: 'Bardzo dobry',  color: '#96af8b', bg: 'linear-gradient(135deg, #a2bd96 0%, #849e79 100%)', main: true,  mood: 'neutral' },
  forced:     { label: 'Wymuszony',     color: '#7c8b99', bg: 'linear-gradient(135deg, #8f9fad 0%, #687785 100%)', main: false, mood: 'neutral' },
  book:       { label: 'Książkowy',     color: '#a88865', bg: 'linear-gradient(135deg, #ba9975 0%, #947453 100%)', main: false, mood: 'neutral' },
  inaccuracy: { label: 'Niedokładność', color: '#f7c631', bg: 'linear-gradient(135deg, #ffd44d 0%, #e5b21e 100%)', main: false, mood: 'thinking' },
  mistake:    { label: 'Błąd',          color: '#ffa459', bg: 'linear-gradient(135deg, #ffb473 0%, #eb8a3b 100%)', main: true,  mood: 'thinking' },
  miss:       { label: 'Przeoczenie',   color: '#ff7769', bg: 'linear-gradient(135deg, #ff8b7e 0%, #e65c4e 100%)', main: true,  mood: 'thinking' },
  blunder:    { label: 'Poważny błąd',  color: '#fa412d', bg: 'linear-gradient(135deg, #ff5f4d 0%, #fa412d 55%, #c92414 100%)', main: true,  mood: 'blunder' }
};

const PIECE_FORMS = {
  p: { g: 'm', nom: 'pion',    acc: 'piona',   gen: 'piona',   ins: 'pionem',   dat: 'pionowi' },
  n: { g: 'm', nom: 'skoczek', acc: 'skoczka', gen: 'skoczka', ins: 'skoczkiem', dat: 'skoczkowi' },
  b: { g: 'm', nom: 'goniec',  acc: 'gońca',   gen: 'gońca',   ins: 'gońcem',   dat: 'gońcowi' },
  r: { g: 'f', nom: 'wieża',   acc: 'wieżę',   gen: 'wieży',   ins: 'wieżą',    dat: 'wieży' },
  q: { g: 'm', nom: 'hetman',  acc: 'hetmana', gen: 'hetmana', ins: 'hetmanem', dat: 'hetmanowi' },
  k: { g: 'm', nom: 'król',    acc: 'króla',   gen: 'króla',   ins: 'królem',   dat: 'królowi' }
};

const ADJ_FORMS = {
  bezbronny:    { m: { nom: 'bezbronny',    acc: 'bezbronnego',   gen: 'bezbronnego',   ins: 'bezbronnym',   dat: 'bezbronnemu' },
                  f: { nom: 'bezbronna',    acc: 'bezbronną',     gen: 'bezbronnej',    ins: 'bezbronną',    dat: 'bezbronnej' } },
  niebroniony:  { m: { nom: 'niebroniony',  acc: 'niebronionego', gen: 'niebronionego', ins: 'niebronionym', dat: 'niebronionemu' },
                  f: { nom: 'niebroniona',  acc: 'niebronioną',   gen: 'niebronionej',  ins: 'niebronioną',  dat: 'niebronionej' } },
  zagrozony:    { m: { nom: 'zagrożony',    acc: 'zagrożonego',   gen: 'zagrożonego',   ins: 'zagrożonym',   dat: 'zagrożonemu' },
                  f: { nom: 'zagrożona',    acc: 'zagrożoną',     gen: 'zagrożonej',    ins: 'zagrożoną',    dat: 'zagrożonej' } },
  atakowany:    { m: { nom: 'atakowany',    acc: 'atakowanego',   gen: 'atakowanego',   ins: 'atakowanym',   dat: 'atakowanemu' },
                  f: { nom: 'atakowana',    acc: 'atakowaną',     gen: 'atakowanej',    ins: 'atakowaną',    dat: 'atakowanej' } },
  darmowy:      { m: { nom: 'darmowy',      acc: 'darmowego',     gen: 'darmowego',     ins: 'darmowym',     dat: 'darmowemu' },
                  f: { nom: 'darmowa',      acc: 'darmową',       gen: 'darmowej',      ins: 'darmową',      dat: 'darmowej' } },
  uwieziony:    { m: { nom: 'uwięziony',    acc: 'uwięzionego',   gen: 'uwięzionego',   ins: 'uwięzionym',   dat: 'uwięzionemu' },
                  f: { nom: 'uwięziona',    acc: 'uwięzioną',     gen: 'uwięzionej',    ins: 'uwięzioną',    dat: 'uwięzionej' } },
  wrogi:        { m: { nom: 'wrogi',        acc: 'wrogiego',      gen: 'wrogiego',      ins: 'wrogim',       dat: 'wrogiemu' },
                  f: { nom: 'wroga',        acc: 'wrogą',         gen: 'wrogiej',       ins: 'wrogą',        dat: 'wrogiej' } },
  cenniejszy:   { m: { nom: 'cenniejszy',   acc: 'cenniejszego',  gen: 'cenniejszego',  ins: 'cenniejszym',  dat: 'cenniejszemu' },
                  f: { nom: 'cenniejsza',   acc: 'cenniejszą',    gen: 'cenniejszej',   ins: 'cenniejszą',   dat: 'cenniejszej' } },
  zwiazany:     { m: { nom: 'związany',     acc: 'związanego',    gen: 'związanego',    ins: 'związanym',    dat: 'związanemu' },
                  f: { nom: 'związana',     acc: 'związaną',      gen: 'związanej',     ins: 'związaną',     dat: 'związanej' } },
  przeciazony:  { m: { nom: 'przeciążony',  acc: 'przeciążonego', gen: 'przeciążonego', ins: 'przeciążonym', dat: 'przeciążonemu' },
                  f: { nom: 'przeciążona',  acc: 'przeciążoną',   gen: 'przeciążonej',  ins: 'przeciążoną',  dat: 'przeciążonej' } },
  aktywny:      { m: { nom: 'aktywny',      acc: 'aktywnego',     gen: 'aktywnego',     ins: 'aktywnym',     dat: 'aktywnemu' },
                  f: { nom: 'aktywna',      acc: 'aktywną',       gen: 'aktywnej',      ins: 'aktywną',      dat: 'aktywnej' } },
  twoj:         { m: { nom: 'Twój',         acc: 'Twojego',       gen: 'Twojego',       ins: 'Twoim',        dat: 'Twojemu' },
                  f: { nom: 'Twoja',        acc: 'Twoją',         gen: 'Twojej',        ins: 'Twoją',        dat: 'Twojej' } },
  swoj:         { m: { nom: 'swój',         acc: 'swojego',       gen: 'swojego',       ins: 'swoim',        dat: 'swojemu' },
                  f: { nom: 'swoja',        acc: 'swoją',         gen: 'swojej',        ins: 'swoją',        dat: 'swojej' } },
  jego:         { m: { nom: 'jego',         acc: 'jego',          gen: 'jego',          ins: 'jego',         dat: 'jego' },
                  f: { nom: 'jego',         acc: 'jego',          gen: 'jego',          ins: 'jego',         dat: 'jego' } },
  ten:          { m: { nom: 'ten',          acc: 'tego',          gen: 'tego',          ins: 'tym',          dat: 'temu' },
                  f: { nom: 'ta',           acc: 'tę',            gen: 'tej',           ins: 'tą',           dat: 'tej' } },
  szachujacy:   { m: { nom: 'szachujący',   acc: 'szachującego',  gen: 'szachującego',  ins: 'szachującym',  dat: 'szachującemu' },
                  f: { nom: 'szachująca',   acc: 'szachującą',    gen: 'szachującej',   ins: 'szachującą',   dat: 'szachującej' } }
};

function pf(type, form = 'nom') {
  const row = PIECE_FORMS[type] || { g: 'f', nom: 'figura', acc: 'figurę', gen: 'figury', ins: 'figurą', dat: 'figurze' };
  return row[form] || row.nom;
}

function ap(adjKey, pieceType, form = 'nom', includeNoun = true) {
  const row = PIECE_FORMS[pieceType] || { g: 'f', nom: 'figura', acc: 'figurę', gen: 'figury', ins: 'figurą', dat: 'figurze' };
  const adjSet = ADJ_FORMS[adjKey];
  const adjWord = adjSet && adjSet[row.g] ? (adjSet[row.g][form] || adjSet[row.g].nom) : '';
  const noun = row[form] || row.nom;
  if (!includeNoun) return adjWord;
  return adjWord ? `${adjWord} ${noun}` : noun;
}

function apText(adjKey, pieceType, form = 'nom', includeNoun = true) {
  return ap(adjKey, pieceType, form, includeNoun);
}

function capFirst(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function piecePronAcc(type) {
  const row = PIECE_FORMS[type] || { g: 'f' };
  return row.g === 'f' ? 'ją' : 'go';
}

const MOTIF_LABELS = {
  forced: 'Ruch wymuszony',
  missed_mate: 'Przeoczony mat',
  missed_free_piece: 'Niezbita figura rywala',
  missed_tactic: 'Przeoczona taktyka',
  pin: 'Solidne związanie',
  skewer: 'Spaghetti',
  strong_fork: 'Mocne widełki',
  fork: 'Widełki',
  discovered_check: 'Szach z odsłony',
  discovered_attack: 'Atak z odsłony',
  discovered_battery: 'Bateria z groźbą odkrycia',
  overloaded_defender: 'Przeciążony obrońca',
  deflection: 'Odciągnięcie obrońcy',
  decoy: 'Zaciągnięcie na słabe pole',
  double_check: 'Podwójny szach',
  doubled_rooks: 'Zdwojenie wież',
  queen_bishop_battery: 'Bateria hetman + goniec',
  pawn_break: 'Przełamanie pionowe',
  weak_squares: 'Kontrola słabych pól',
  structure_damage: 'Rozbicie struktury pionów',
  king_opposition: 'Opozycja królów',
  zwischenzug: 'Ruch wtrącony (zwischenzug)',
  blockade: 'Blokada wolnego piona',
  king_attack_storm: 'Szturm na zamek króla',
  luft: 'Okienko dla króla (luft)',
  back_rank: 'Ostatnia linia',
  smothered_mate: 'Mat duszony',
  stalemate_blunder: 'Pat w wygranej pozycji',
  stalemate_save: 'Pat ratujący remis',
  spaghetti: 'Szachowe spaghetti',
  counter_refute: 'Zniszczony plan rywala',
  simplify_trade: 'Uproszczenie przy przewadze',
  recapture: 'Wymiana / odbicie',
  passed_pawn: 'Wolny pion',
  seventh_rank: '7. rząd',
  king_shield_weak: 'Osłabiona osłona króla',
  tempo_loss: 'Strata tempa',
  bad_trade: 'Niekorzystna wymiana',
  lost_mate_allowed: 'Mat w przegranej pozycji',
  early_queen: 'Wczesny wyjazd hetmanem',
  knight_rim: 'Skoczek na bandzie',
  fianchetto: 'Fianchetto gońca',
  outpost: 'Placówka dla skoczka',
  open_file_rook: 'Wieża na otwartej linii',
  saved_piece: 'Uratowanie figury',
  king_activity: 'Aktywny król w końcówce'
};

function getBadgeInnerSVG(type) {
  switch (type) {
    case 'brilliant':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <rect x="8.1" y="4.8" width="5.4" height="14.2" rx="2.3" fill="#ffffff"/>
        <circle cx="10.8" cy="24.2" r="2.85" fill="#ffffff"/>
        <rect x="18.5" y="4.8" width="5.4" height="14.2" rx="2.3" fill="#ffffff"/>
        <circle cx="21.2" cy="24.2" r="2.85" fill="#ffffff"/>
      </svg>`;
    case 'great':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <rect x="12.6" y="4.4" width="6.8" height="14.8" rx="2.9" fill="#ffffff"/>
        <circle cx="16" cy="24.4" r="3.45" fill="#ffffff"/>
      </svg>`;
    case 'best':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 5.4l3.1 6.4 7 .9-5.1 4.9 1.3 7L16 21.2l-6.3 3.4 1.3-7-5.1-4.9 7-.9z" fill="#ffffff"/>
      </svg>`;
    case 'excellent':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 16.8l5.1 5.1L24.2 10.6" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    case 'good':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <rect x="7.2" y="14" width="4.2" height="9.6" rx="1.2" fill="#ffffff"/>
        <path d="M13.1 14l3.2-5.9c.5-.9 1.8-1 2.4-.2.4.5.5 1.3.3 2.1l-.7 2.8h4.6c1.3 0 2.3 1.1 2.1 2.4l-1.1 6c-.2 1.2-1.2 2.2-2.5 2.2h-8.3V14z" fill="#ffffff"/>
      </svg>`;
    case 'forced':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.2 16h15.2M16.8 9.2L23.6 16l-6.8 6.8" fill="none" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    case 'book':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.2 10c2.9-.9 6.1-.5 8.2 1.2v12c-2.1-1.5-5.3-1.8-8.2-1V10zm17.6 0c-2.9-.9-6.1-.5-8.2 1.2v12c2.1-1.5 5.3-1.8 8.2-1V10z" fill="#ffffff"/>
      </svg>`;
    case 'inaccuracy':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M7.2 11.4A3.5 3.3 0 1 1 13.5 13.5C12.6 14.6 10.9 15.2 10.9 17.4V18.1" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="10.9" cy="23.6" r="2.2" fill="#ffffff"/>
        <rect x="19.3" y="6.2" width="4.4" height="12.2" rx="1.9" fill="#ffffff"/>
        <circle cx="21.5" cy="23.6" r="2.35" fill="#ffffff"/>
      </svg>`;
    case 'mistake':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M11 11.3A5 4.5 0 1 1 19.9 14.2C18.7 15.4 16 16 16 18.4V19" fill="none" stroke="#ffffff" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="16" cy="24.5" r="2.75" fill="#ffffff"/>
      </svg>`;
    case 'miss':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M9.6 9.6l12.8 12.8M22.4 9.6L9.6 22.4" stroke="#ffffff" stroke-width="4.4" stroke-linecap="round"/>
      </svg>`;
    case 'blunder':
      return `<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.4 11.5A3.7 3.5 0 1 1 13.1 13.7C12.1 14.8 10.2 15.3 10.2 17.5V18.3" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="10.2" cy="24" r="2.45" fill="#ffffff"/>
        <path d="M18.2 11.5A3.7 3.5 0 1 1 24.9 13.7C23.9 14.8 22 15.3 22 17.5V18.3" fill="none" stroke="#ffffff" stroke-width="4.1" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="22" cy="24" r="2.45" fill="#ffffff"/>
      </svg>`;
    default:
      return '';
  }
}

function renderBadgeSVG(type, size = 24) {
  const meta = CLASS_META[type] || CLASS_META.good;
  return `<span class="svg-badge" style="width:${size}px;height:${size}px;background:${meta.bg || meta.color};border:none;">${getBadgeInnerSVG(type)}</span>`;
}

function getCoachPiotrekSVG(mood = 'neutral') {
  const bgTop = mood === 'brilliant' ? '#1c8c8a'
    : mood === 'blunder' ? '#8c3b36'
    : mood === 'happy' ? '#9cb848'
    : mood === 'thinking' ? '#6a8299'
    : '#9eb349';
  const bgBot = mood === 'brilliant' ? '#0e4c4f'
    : mood === 'blunder' ? '#4a1c1b'
    : mood === 'happy' ? '#6c852c'
    : mood === 'thinking' ? '#3d4f63'
    : '#6e7f2f';

  const brows = {
    neutral: `<path d="M31 41.2q5-1.5 9.8-.3M53.2 40.9q4.8-1.2 9.8.3" stroke="#4d3726" stroke-width="1.85" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M30.5 39.8q5.2-2.6 10.3-.6M53.2 39.2q5.1-2 10.3.6" stroke="#4d3726" stroke-width="1.95" fill="none" stroke-linecap="round"/>`,
    brilliant: `<path d="M30 38.2q5.5-3.4 11-.9M53 37.3q5.5-2.5 11 .9" stroke="#4d3726" stroke-width="2.05" fill="none" stroke-linecap="round"/>`,
    thinking: `<path d="M31 41.6q4.8-.4 9.5 1.1M53.2 38.8q5-2.6 10-.2" stroke="#4d3726" stroke-width="1.95" fill="none" stroke-linecap="round"/>`,
    blunder: `<path d="M30.5 42.4q4.8-3.4 10.2-2.1M53.3 40.3q5.4-1.3 10.2 2.1" stroke="#4d3726" stroke-width="2.05" fill="none" stroke-linecap="round"/>`
  };

  const mouths = {
    neutral: `<path d="M41.2 60.8q5.8 2.4 11.6 0" stroke="#995b49" stroke-width="1.9" fill="none" stroke-linecap="round"/>
              <path d="M44.6 63.3q2.4.7 4.8 0" stroke="#cfa08c" stroke-width="1.1" fill="none" stroke-linecap="round"/>`,
    happy: `<path d="M39.2 59.6q7.8 7.6 15.6 0z" fill="#dc6c67" stroke="#915140" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M41.8 60.5q5.2 1.4 10.4 0" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>`,
    brilliant: `<path d="M39 59q8 9.2 16 0z" fill="#dc6c67" stroke="#915140" stroke-width="1.4" stroke-linejoin="round"/>
                <path d="M41.6 60.2q5.4 1.5 10.8 0" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>`,
    thinking: `<path d="M43 61.6q4-1.2 8.2.5" stroke="#995b49" stroke-width="1.9" fill="none" stroke-linecap="round"/>`,
    blunder: `<ellipse cx="47" cy="62.2" rx="4.2" ry="4.7" fill="#c75954" stroke="#854236" stroke-width="1.5"/>`
  };

  const eyeShiftX = mood === 'thinking' ? 1.5 : 0;
  const eyeShiftY = mood === 'thinking' ? -0.9 : 0;
  const irisR = mood === 'brilliant' ? 4.2 : mood === 'blunder' ? 3.2 : 3.8;
  const pupilR = mood === 'blunder' ? 1.4 : mood === 'brilliant' ? 2.1 : 1.8;

  const extraFx = mood === 'brilliant'
    ? `<g fill="#7afcf2">
         <path d="M12 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/>
         <path d="M81 14l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/>
         <path d="M82 40l1.1 2.7 2.7 1.1-2.7 1.1-1.1 2.7-1.1-2.7-2.7-1.1 2.7-1.1z"/>
       </g>`
    : mood === 'blunder'
    ? `<path d="M81 28c0 5.4-3.8 8.4-3.8 8.4s-3.8-3-3.8-8.4a3.8 3.8 0 0 1 7.6 0z" fill="#7fd8ff" stroke="#2c638c" stroke-width="1.2"/>`
    : '';

  return `
    <svg viewBox="0 0 94 94" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="94" height="94" fill="${bgTop}"/>
      <path d="M0 44 L94 26 L94 94 L0 94 Z" fill="${bgBot}" opacity="0.52"/>
      <circle cx="47" cy="40" r="38" fill="#fff7d6" opacity="0.14"/>

      <g fill="#4b3422">
        <path d="M28.2 53.8 C25.4 54.4 23 55.6 21.9 57.2 C23.3 57.3 24.2 57.8 24.8 58.5 C23 59.4 21.9 60.8 22.1 62.2 C23.8 62.1 25.2 62.4 26.2 62.9 C28.4 62.6 30.6 61.9 32.8 61 L31 54.2 Z"/>
        <path d="M65.8 53.8 C68.6 54.4 71 55.6 72.1 57.2 C70.7 57.3 69.8 57.8 69.2 58.5 C71 59.4 72.1 60.8 71.9 62.2 C70.2 62.1 68.8 62.4 67.8 62.9 C65.6 62.6 63.4 61.9 61.2 61 L63 54.2 Z"/>
      </g>
      <g fill="none" stroke="#6f5138" stroke-width="1" stroke-linecap="round" opacity="0.82">
        <path d="M26 55.6 C24.3 56.1 23.1 56.7 22.5 57.3 M26 59.5 C24.2 60.1 23.1 60.9 22.7 61.7"/>
        <path d="M68 55.6 C69.7 56.1 70.9 56.7 71.5 57.3 M68 59.5 C69.8 60.1 70.9 60.9 71.3 61.7"/>
      </g>

      <path d="M5 94c3-14 14-21 29-23h26c15 2 26 9 29 23H5z" fill="#2c3340"/>
      <path d="M8 94c3-10 13-16 26-18h26c13 2 23 8 26 18H8z" fill="#1e232c" opacity="0.72"/>
      <path d="M34.5 71L47 94l12.5-23H34.5z" fill="#f7f9fc"/>
      <path d="M27.5 72l8-2 11.5 24-13.5-8.5 2.5-4.5-8.5-9z" fill="#3f4959"/>
      <path d="M66.5 72l-8-2L47 94l13.5-8.5-2.5-4.5 8.5-9z" fill="#3f4959"/>
      <line x1="47" y1="79" x2="47" y2="94" stroke="#d4dce5" stroke-width="1.3"/>
      <circle cx="49.2" cy="87.5" r="1.2" fill="#bfc9d4"/>

      <rect x="41.5" y="62.5" width="11" height="10.5" rx="4.5" fill="#edc0a1"/>
      <path d="M41.5 66.5c3.5 2.3 7.5 2.3 11 0v2.5c-3.5 1.7-7.5 1.7-11 0z" fill="#d4a080"/>
      <path d="M34 69.5l13 7-5.5 6.8-10-7.6z" fill="#ffffff" stroke="#cfd7e0" stroke-width="1.1" stroke-linejoin="round"/>
      <path d="M60 69.5l-13 7 5.5 6.8 10-7.6z" fill="#ffffff" stroke="#cfd7e0" stroke-width="1.1" stroke-linejoin="round"/>

      <g transform="rotate(3 47 77)">
        <path d="M47 77l-8.5-4.2c-.8-.3-1.4.4-1.3 1.3l.7 6.2c.1.9.8 1.4 1.6 1l7.5-4.3z" fill="#5b6a7d" stroke="#374250" stroke-width="1.1" stroke-linejoin="round"/>
        <path d="M47 77l8.5-4.2c.8-.3 1.4.4 1.3 1.3l-.7 6.2c-.1.9-.8 1.4-1.6 1L47 77z" fill="#67778c" stroke="#374250" stroke-width="1.1" stroke-linejoin="round"/>
        <rect x="44.8" y="74.4" width="4.4" height="5.2" rx="1.5" fill="#4c5a6b" stroke="#313b47" stroke-width="1"/>
      </g>

      <ellipse cx="24" cy="49.5" rx="3.6" ry="5.6" fill="#edc0a1"/>
      <ellipse cx="24.5" cy="50" rx="1.6" ry="3" fill="#d9a382"/>
      <ellipse cx="70" cy="49.5" rx="3.6" ry="5.6" fill="#edc0a1"/>
      <ellipse cx="69.5" cy="50" rx="1.6" ry="3" fill="#d9a382"/>

      <path d="M25.5 41c0-14 8.8-23.5 21.5-23.5S68.5 27 68.5 41c0 13.5-6 25.8-21.5 27.6C31.5 66.8 25.5 54.5 25.5 41z" fill="#f7d3b7"/>
      <path d="M26 44c1.2 12.2 7.5 23.2 21 24.6-9.5-2-16.2-10.8-18-24.6H26z" fill="#e6b898" opacity="0.42"/>
      <ellipse cx="33.5" cy="55.2" rx="4.8" ry="3" fill="#e58c82" opacity="${mood === 'happy' || mood === 'brilliant' ? '0.42' : '0.24'}"/>
      <ellipse cx="60.5" cy="55.2" rx="4.8" ry="3" fill="#e58c82" opacity="${mood === 'happy' || mood === 'brilliant' ? '0.42' : '0.24'}"/>

      ${brows[mood] || brows.neutral}

      <ellipse cx="36.5" cy="48.4" rx="5.5" ry="4.9" fill="#ffffff"/>
      <ellipse cx="57.5" cy="48.4" rx="5.5" ry="4.9" fill="#ffffff"/>
      <circle cx="${36.6 + eyeShiftX}" cy="${48.5 + eyeShiftY}" r="${irisR}" fill="#2b4d68"/>
      <circle cx="${57.4 + eyeShiftX}" cy="${48.5 + eyeShiftY}" r="${irisR}" fill="#2b4d68"/>
      <circle cx="${36.6 + eyeShiftX}" cy="${48.5 + eyeShiftY}" r="${Math.max(2.4, irisR - 0.55)}" fill="#4f7ea1"/>
      <circle cx="${57.4 + eyeShiftX}" cy="${48.5 + eyeShiftY}" r="${Math.max(2.4, irisR - 0.55)}" fill="#4f7ea1"/>
      <circle cx="${36.2 + eyeShiftX}" cy="${48.1 + eyeShiftY}" r="${Math.max(1.6, irisR - 1.5)}" fill="#83b4d3" opacity="0.65"/>
      <circle cx="${57 + eyeShiftX}" cy="${48.1 + eyeShiftY}" r="${Math.max(1.6, irisR - 1.5)}" fill="#83b4d3" opacity="0.65"/>
      <circle cx="${36.6 + eyeShiftX}" cy="${48.6 + eyeShiftY}" r="${pupilR}" fill="#122130"/>
      <circle cx="${57.4 + eyeShiftX}" cy="${48.6 + eyeShiftY}" r="${pupilR}" fill="#122130"/>
      <circle cx="${35 + eyeShiftX}" cy="${46.8 + eyeShiftY}" r="1.55" fill="#ffffff"/>
      <circle cx="${55.8 + eyeShiftX}" cy="${46.8 + eyeShiftY}" r="1.55" fill="#ffffff"/>
      <path d="M31 46.2q5.5-3 11-.4M52 45.8q5.5-2.6 11 .4" stroke="#4f3928" stroke-width="1.65" fill="none" stroke-linecap="round"/>

      <path d="M46.6 46.8l-.9 5.9q1.3 1.7 3.1.2" stroke="#cc9676" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      ${mouths[mood] || mouths.neutral}

      <g fill="rgba(225, 240, 255, 0.14)" stroke="#232830" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
        <path d="M29.2 46.4 L32.2 43.4 L40.9 43.4 L43.7 46.5 C44.1 51.8 41.1 55.6 36.2 55.6 C31.4 55.6 28.8 51.6 29.2 46.4 Z"/>
        <path d="M50.3 46.5 L53.1 43.4 L61.8 43.4 L64.8 46.4 C65.2 51.6 62.6 55.6 57.8 55.6 C52.9 55.6 49.9 51.8 50.3 46.5 Z"/>
        <path d="M43.7 47.4 Q47 46.1 50.3 47.4" fill="none"/>
        <path d="M29.2 46.4 L24.2 47.3 M64.8 46.4 L69.8 47.3" fill="none" stroke-width="1.2"/>
      </g>
      <path d="M31.5 45.5l4-1M52.5 45.5l4-1" stroke="#ffffff" stroke-width="1" opacity="0.45" stroke-linecap="round"/>

      <path d="M25.4 46.2 C22.1 44.3 19.6 39.8 19.6 33.8 C19.6 27.4 21.8 21.4 25.6 18 C28 15.8 30.8 14.8 33.8 14.6 C36 12.2 40.2 11 44.8 11.8 C48 10.2 53.4 10.6 57.4 13 C61.4 12.8 65.4 15 68.4 18 C72.2 21.4 74.4 27.4 74.4 33.8 C74.4 39.8 71.9 44.3 68.6 46.2 L67.2 45.2 C67 40.8 66.4 36.8 65.2 33.4 C63.6 35.6 61.4 36.2 59.6 34.8 L58.6 31.4 C57.6 34.2 55.8 36 53.6 35.6 C52 35.2 51 33.6 50.4 30.8 C49.4 34.2 47.4 36.4 45 36 C43.2 35.6 42.2 33.8 41.8 31 C40.4 34.4 38.2 36 36 35.4 C34.4 34.8 33.6 33.2 33.4 31.6 C32 34.4 30.2 35.4 28.8 33.6 C27.4 36.8 26.8 40.8 26.6 45.2 Z" fill="#5c412a"/>
      <path d="M24.2 28.5 C26.6 19.6 35.4 13.2 47.5 12.8 C57.8 12.6 66 17.4 69.8 25.8 C64 22.2 55.6 20.4 46.8 21 C38 21.6 30.2 24.4 24.2 28.5 Z" fill="#745539" opacity="0.62"/>

      <g fill="#432d1c">
        <path d="M24.8 37.8 C24.6 41.2 25 44 26 46.2 L27.4 44.6 C27.2 41.8 27.5 38.6 28.4 35.6 Z"/>
        <path d="M69.2 37.8 C69.4 41.2 69 44 68 46.2 L66.6 44.6 C66.8 41.8 66.5 38.6 65.6 35.6 Z"/>
        <path d="M21 37.2 C21.8 40.4 23.4 42.6 25.4 44.2 C23.8 41.8 23.2 39.2 23.4 36.2 Z" opacity="0.74"/>
        <path d="M73 37.2 C72.2 40.4 70.6 42.6 68.6 44.2 C70.2 41.8 70.8 39.2 70.6 36.2 Z" opacity="0.74"/>
        <path d="M29 31 C29.4 33.6 30.8 35.2 32.8 34.8 C31.6 33.4 31.4 31.6 32.2 29.8 Z"/>
        <path d="M35.2 30.2 C35.8 33.6 37.8 35.8 40.4 35.4 C38.8 33.8 38.4 31.8 39.2 29.6 Z"/>
        <path d="M43.4 29.6 C44.2 33.4 46.4 36.2 49.2 35.6 C47.2 33.8 46.8 31.4 47.4 29 Z"/>
        <path d="M52.4 29.8 C53.4 33.4 55.4 35.8 58 35 C56.2 33.4 55.6 31.4 56 29.2 Z"/>
        <path d="M60.2 30.6 C61.2 33.4 63 35.2 65 34.4 C63.6 33.2 62.8 31.6 62.8 29.8 Z"/>
        <path d="M29.8 24.4 C33.2 21.4 38 20.4 42.8 22 C38.8 22.8 35 24.2 32 26.8 Z" opacity="0.78"/>
        <path d="M44.2 19.8 C48.8 18.6 54.4 19.8 58.6 23 C54.2 21.8 49.4 21.6 45.2 22.8 Z" opacity="0.78"/>
        <path d="M53.5 24.8 C57.8 23.8 62.2 25.4 65.4 28.8 C61.6 27.4 57.6 26.8 54 27.6 Z" opacity="0.75"/>
        <path d="M35.2 17.8 C39.4 15.6 44.8 15.2 49.4 17 C45.2 17.4 40.8 18.2 37.2 20 Z" opacity="0.72"/>
      </g>

      <g fill="#816042">
        <path d="M21.2 35.6 C21.1 29.8 23 24.8 26.6 21.8 C24.8 26.4 23.8 31.2 24 36.4 Z" opacity="0.72"/>
        <path d="M72.8 35.6 C72.9 29.8 71 24.8 67.4 21.8 C69.2 26.4 70.2 31.2 70 36.4 Z" opacity="0.72"/>
        <path d="M27.4 24.2 C30.4 18.8 36.8 15.6 43.8 16.2 C39 18.4 34.6 21.2 31.4 26 Z" opacity="0.82"/>
        <path d="M41.8 15 C47.8 13.4 55 15.2 60.4 19.6 C55.2 18.2 49.2 17.8 43.6 19.4 Z" opacity="0.85"/>
        <path d="M56.5 16.4 C62 17.6 66.8 21.2 69.2 26.6 C65.4 23.6 61.2 21.6 56.8 20.6 Z" opacity="0.76"/>
        <path d="M33.6 27.8 C36.8 23.8 42.4 22.4 48 24.2 C43.4 25.4 39.2 27 36 30.2 Z" opacity="0.8"/>
        <path d="M48.4 25.6 C53.6 24 59.2 25.6 63.2 29.6 C58.8 28.2 54 27.8 49.8 29 Z" opacity="0.8"/>
        <path d="M25.2 31.8 C26.8 27.8 30 25.8 33.8 26 C31 28.2 28.8 30.6 27.8 33.8 Z" opacity="0.7"/>
        <path d="M68.8 31.8 C67.2 27.8 64 25.8 60.2 26 C63 28.2 65.2 30.6 66.2 33.8 Z" opacity="0.7"/>
      </g>

      <g fill="none" stroke="#a5825f" stroke-width="1.15" stroke-linecap="round" opacity="0.76">
        <path d="M22.2 34.5 C22.2 29.6 23.8 25.2 26.8 22.4"/>
        <path d="M71.8 34.5 C71.8 29.6 70.2 25.2 67.2 22.4"/>
        <path d="M29.4 22.4 C33.6 17.8 39.8 16 45.8 17.2"/>
        <path d="M45.6 15.2 C51.6 14.4 57.6 16.6 62 20.6"/>
        <path d="M58.4 17.8 C63 19.2 66.8 22.4 68.8 26.6"/>
        <path d="M35.2 26.8 C39.6 23.8 45.2 23.4 50.4 25.4"/>
        <path d="M50.4 25 C55.4 24.4 60.2 26.2 63.6 29.6"/>
        <path d="M26.6 29.8 C28.6 26.8 31.6 25.4 34.8 25.8"/>
        <path d="M36.6 31.4 C37.8 33.4 39.6 34.4 41.4 33.8"/>
        <path d="M45 31.2 C46.2 33.6 48 34.6 49.8 33.8"/>
        <path d="M54 31.4 C55.2 33.4 57 34.2 58.6 33.4"/>
      </g>
      <g fill="none" stroke="#342215" stroke-width="1.05" stroke-linecap="round" opacity="0.74">
        <path d="M21.4 38.6 C20.8 34.6 21.4 30.4 23.2 27.2"/>
        <path d="M72.6 38.6 C73.2 34.6 72.6 30.4 70.8 27.2"/>
        <path d="M24.2 26.2 C26.6 22.2 30.4 19.4 35.2 18.6"/>
        <path d="M33.4 18.4 C37.4 15.6 42.6 14.8 47.4 16.4"/>
        <path d="M48.4 18.2 C53.4 17.8 58.2 19.8 61.8 23.4"/>
        <path d="M61.2 21.2 C65 23 67.8 26.2 69 30.2"/>
        <path d="M29.4 27.8 C32.8 25 37.2 24.2 41.2 25.6"/>
        <path d="M43.8 27 C48.4 26 53.2 27 57 29.6"/>
        <path d="M34.6 31.4 C35.2 33.8 36.8 35.2 38.8 35"/>
        <path d="M44.2 31 C45 33.8 46.8 35.2 49 34.8"/>
        <path d="M53.4 31.2 C54.4 33.6 56.2 34.8 58.2 34.2"/>
        <path d="M61.2 31.8 C62.2 33.6 63.6 34.6 65.2 34"/>
      </g>
      ${extraFx}
    </svg>
    <div class="coach-name-tag">Piotrek</div>
  `;
}

const BTN_ICONS = {
  best: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.4l2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 16.3l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 2.4z"/></svg>`,
  play: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 5.2v13.6L18.8 12 7.5 5.2z"/></svg>`,
  stop: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>`,
  details: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg>`,
  back: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14L4 9l5-5"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/></svg>`,
  puzzle: `<svg class="cc-btn-ico" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 11H19V7a2 2 0 0 0-2-2h-4V3.5a2.5 2.5 0 0 0-5 0V5H4a2 2 0 0 0-2 2v3.8h1.5a2.7 2.7 0 0 1 0 5.4H2V20a2 2 0 0 0 2 2h3.8v-1.5a2.7 2.7 0 0 1 5.4 0V22H17a2 2 0 0 0 2-2v-4h1.5a2.5 2.5 0 0 0 0-5z"/></svg>`
};

const CROWN_SVG = `<svg viewBox="0 0 24 24" fill="#ffffff" xmlns="http://www.w3.org/2000/svg"><path d="M3 18h18v2.2H3V18zm.5-2.2L5.2 7l4.3 4L12 5.2 14.5 11 18.8 7l1.7 8.8h-17z"/></svg>`;
const FLAG_SVG = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 4v16" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round"/><path d="M6 5.2c3.2-1.4 5.8 1.4 9.2.2 1.1-.4 2-.9 2.8-1.4v8.2c-1 .6-2 1.1-3.2 1.4-3.2.9-5.6-1.6-8.8-.3V5.2z" fill="#ffffff"/></svg>`;

const SoundFX = (() => {
  let ctx = null;
  let enabled = true;
  let tickToggle = false;

  function ensure() {
    if (!enabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function volvoClick(c, time, baseFreq = 620, bodyFreq = 215, vol = 0.22) {
    const master = c.createGain();
    master.gain.setValueAtTime(vol, time);
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1750, time);
    lp.Q.setValueAtTime(0.85, time);
    master.connect(lp);
    lp.connect(c.destination);

    const o1 = c.createOscillator();
    const g1 = c.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(baseFreq, time);
    o1.frequency.exponentialRampToValueAtTime(baseFreq * 0.52, time + 0.018);
    g1.gain.setValueAtTime(0.001, time);
    g1.gain.linearRampToValueAtTime(0.95, time + 0.0018);
    g1.gain.exponentialRampToValueAtTime(0.001, time + 0.022);
    o1.connect(g1);
    g1.connect(master);
    o1.start(time);
    o1.stop(time + 0.026);

    const o2 = c.createOscillator();
    const g2 = c.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(bodyFreq * 1.18, time);
    o2.frequency.exponentialRampToValueAtTime(bodyFreq * 0.72, time + 0.036);
    g2.gain.setValueAtTime(0.001, time);
    g2.gain.linearRampToValueAtTime(0.68, time + 0.0025);
    g2.gain.exponentialRampToValueAtTime(0.001, time + 0.042);
    o2.connect(g2);
    g2.connect(master);
    o2.start(time);
    o2.stop(time + 0.046);

    const len = Math.floor(c.sampleRate * 0.014);
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.16));
    }
    const noise = c.createBufferSource();
    noise.buffer = buf;
    const bp = c.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1320, time);
    bp.Q.setValueAtTime(2.6, time);
    const ng = c.createGain();
    ng.gain.setValueAtTime(0.45, time);
    ng.gain.exponentialRampToValueAtTime(0.001, time + 0.013);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(master);
    noise.start(time);
  }

  function volvoBlinkerPair(c, time, heavy = false) {
    tickToggle = !tickToggle;
    const f1 = tickToggle ? (heavy ? 590 : 660) : (heavy ? 525 : 585);
    const b1 = tickToggle ? (heavy ? 205 : 225) : (heavy ? 185 : 200);
    volvoClick(c, time, f1, b1, heavy ? 0.28 : 0.22);
    volvoClick(c, time + (heavy ? 0.032 : 0.024), f1 * 0.76, b1 * 0.84, heavy ? 0.19 : 0.11);
  }

  function chime(c, time, freqs, dur = 0.26, vol = 0.068) {
    freqs.forEach((f, idx) => {
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      const t = time + idx * 0.045;
      o.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.02);
    });
  }

  return {
    setEnabled(v) { enabled = v; },
    isEnabled() { return enabled; },
    play(type) {
      const c = ensure();
      if (!c) return;
      const t = c.currentTime + 0.005;
      if (type === 'move') {
        volvoBlinkerPair(c, t, false);
      } else if (type === 'capture') {
        volvoBlinkerPair(c, t, true);
      } else if (type === 'castle') {
        volvoClick(c, t, 660, 225, 0.22);
        volvoClick(c, t + 0.088, 575, 195, 0.22);
      } else if (type === 'check') {
        volvoBlinkerPair(c, t, true);
        chime(c, t + 0.02, [587.3, 880], 0.18, 0.055);
      } else if (type === 'brilliant') {
        volvoClick(c, t, 690, 235, 0.22);
        chime(c, t + 0.02, [523.25, 659.25, 783.99, 1046.5], 0.34, 0.072);
      } else if (type === 'great') {
        volvoClick(c, t, 670, 230, 0.21);
        chime(c, t + 0.02, [440, 554.37, 659.25], 0.26, 0.062);
      } else if (type === 'blunder' || type === 'puzzle_wrong') {
        volvoClick(c, t, 420, 155, 0.25);
        chime(c, t + 0.028, [220, 185], 0.24, 0.06);
      } else if (type === 'puzzle_ok') {
        volvoClick(c, t, 670, 230, 0.2);
        chime(c, t + 0.02, [523.25, 659.25], 0.24, 0.064);
      } else if (type === 'puzzle_done') {
        chime(c, t, [523.25, 659.25, 783.99, 1046.5], 0.38, 0.072);
      } else if (type === 'done') {
        chime(c, t, [523.25, 659.25, 783.99], 0.35, 0.065);
      } else if (type === 'end') {
        volvoClick(c, t, 620, 210, 0.2);
        chime(c, t + 0.02, [392, 493.88, 587.33], 0.42, 0.07);
      }
    }
  };
})();
