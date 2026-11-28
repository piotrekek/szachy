const OPENING_IDEAS = {
  open_generic: 'Otwarta walka o środek szachownicy — szybki rozwój lekkich figur, roszada i aktywna gra po otwartych liniach.',
  closed_generic: 'Walka o stabilną strukturę pionową w centrum i kontrolę kluczowych pól przed wyborem konkretnego przełamania.',
  italian: 'Kontrola centrum pionami e4/d3-d4, szybki rozwój lekkich figur, roszada i stały nacisk na wrażliwy punkt f7.',
  ruy: 'Długofalowa presja na centrum Czarnych i punkt e5, przygotowanie c3-d4 oraz manewr skoczka Nb1-d2-f1-g3.',
  scotch: 'Natychmiastowe otwarcie centrum ruchem d4, aktywna gra figurami i szybki rozwój kosztem wcześniejszej wymiany.',
  vienna: 'Elastyczny rozwój skoczka na c3 z przygotowaniem uderzenia f4, kontrolą pola d5 i atakiem na skrzydle królewskim.',
  petrov: 'Symetryczna, niezwykle solidna struktura Czarnych — kontratak na piona e4 zamiast pasywnej obrony e5.',
  philidor: 'Solidne podparcie piona e5 pionem d6 z planem późniejszego przełamania centrum i bezbłędnego rozwoju.',
  kings_gambit: 'Poświęcenie piona f4 za błyskawiczny rozwój, otwarcie linii f dla wieży i zdominowanie centrum.',
  sicilian: 'Asymetryczna walka o centrum: Czarne oddają symetrię za przewagę na półotwartej linii c i kontratak na skrzydle hetmańskim.',
  french: 'Mocny łańcuch pionów e6-d5 i podważanie białego centrum ruchami c5 oraz f6; kluczowe jest zaktywizowanie gońca c8.',
  carokann: 'Bardzo solidna struktura c6-d5, pozwalająca rozwinąć gońca c8 poza łańcuch pionów i walczyć o zdrową końcówkę.',
  scandinavian: 'Natychmiastowe zakwestionowanie piona e4 ruchem d5, otwarcie linii d i szybki rozwój figur wokół solidnego centrum.',
  pirc: 'Strategia hipermodernistyczna: oddanie centrum pionom Białych, by podważyć je fianchetto gońca na g7 i uderzeniami c5/e5.',
  queens_gambit: 'Nacisk na centrum ruchem c4 — po biciu Białe odzyskują piona z silnym centrum e4-d4 i szybszym rozwojem.',
  slav: 'Solidne podparcie punktu d5 pionem c6 bez zamykania gońca c8; stabilna struktura i aktywna gra w centrum.',
  london: 'Uniwersalny system z gońcem na f4, piramidą pionów c3-d4-e3, kontrolą pola e5 i bezpieczną bazą pod atak.',
  catalan: 'Połączenie Gambitu Hetmańskiego z fianchetto gońca na g2 — potężna długofalowa presja wzdłuż przekątnej h1-a8.',
  kid: 'Dynamiczny kontratak Czarnych z fianchetto na g7 i roszadą, a następnie przełamaniem e5 lub c5 i szturmem na skrzydle królewskim.',
  nimzo: 'Związanie skoczka c3 gońcem b4, walka o kluczowe pole e4 i gotowość do osłabienia struktury pionów Białych.',
  grunfeld: 'Oddanie Białym szerokiego centrum, by natychmiast uderzyć w nie pionem c5 oraz ciśnieniem gońca g7 na d4.',
  dutch: 'Bezpośrednia walka o pole e4 ruchem f5 i budowanie aktywnego ataku na skrzydle królewskim.',
  english: 'Kontrola pola d5 z flanki ruchem c4, elastyczna struktura i często gra jak w Sycylijskiej z dodatkowym tempem.',
  reti: 'Hipermodernistyczne opóźnienie pchania centralnych pionów — kontrola centrum figurami i elastyczne przejścia strukturalne.',
  gambit: 'Ostra gra taktyczna: poświęcenie piona lub figury za przewagę rozwoju, otwarte linie, pułapki taktyczne i inicjatywę na króla.',
  flank: 'Nieszablonowe rozpoczęcie ze skrzydła — wybicie rywala z utartej teorii i elastyczna gra pozycyjna.'
};

const OPENING_HINTS = [
  { moves: ['e4'], name: 'Partia piona królewskiego — zapowiada się na debiut otwarty, Sycylijską, Francuską lub Caro-Kann', family: 'open_generic' },
  { moves: ['d4'], name: 'Partia piona hetmańskiego — zapowiada się na Gambit Hetmański, System Londyński lub obrony indyjskie', family: 'closed_generic' },
  { moves: ['c4'], name: 'Partia angielska — walka o pole d5 ze skrzydła', family: 'english' },
  { moves: ['Nf3'], name: 'Debiut Rétiego / Zukertorta — elastyczne otwarcie pozycyjne', family: 'reti' },
  { moves: ['f4'], name: 'Debiut Birda — natychmiastowa kontrola pola e5', family: 'dutch' },
  { moves: ['b3'], name: 'Debiut Nimzowitscha-Larsena — fianchetto na długą przekątną', family: 'reti' },
  { moves: ['g3'], name: 'Debiut Benko / fianchetto królewskie — elastyczny rozwój', family: 'reti' },
  { moves: ['Nc3'], name: 'Debiut Dunsta / Van Geeta — wyjście skoczkiem przed pionami', family: 'flank' },
  { moves: ['e3'], name: 'Debiut Van\'t Kruijsa — spokojny, elastyczny start', family: 'flank' },
  { moves: ['d3'], name: 'Debiut Miesesa — powolne budowanie struktury', family: 'flank' },
  { moves: ['c3'], name: 'Debiut Saragossy — przygotowanie podparcia d4', family: 'flank' },
  { moves: ['b4'], name: 'Debiut polski (Orangutan / Sokolskiego) — szybka ekspansja na skrzydle hetmańskim', family: 'flank' },
  { moves: ['e4','e5'], name: 'Partia otwarta — Włoska, Hiszpańska, Szkocka, Wiedeńska lub Gambit Królewski', family: 'open_generic' },
  { moves: ['e4','e5','Nf3'], name: 'Debiut królewskiego skoczka — Włoska, Hiszpańska, Rosyjska lub Philidor', family: 'open_generic' },
  { moves: ['e4','e5','Nf3','Nc6'], name: 'Klasyczna pozycja otwarta — Włoska, Hiszpańska, Szkocka lub Czterech Skoczków', family: 'open_generic' },
  { moves: ['e4','e5','Nc3'], name: 'Partia wiedeńska — elastyczny atak na centrum i skrzydło królewskie', family: 'vienna' },
  { moves: ['e4','e5','Bc4'], name: 'Partia gońcowa — szybki nacisk na punkt f7', family: 'italian' },
  { moves: ['e4','e5','d4'], name: 'Partia centralna — możliwy Gambit Duński', family: 'gambit' },
  { moves: ['e4','c5','Nf3'], name: 'Obrona sycylijska — wariant otwarty, Rossolimo lub Moskiewski', family: 'sicilian' },
  { moves: ['e4','c5','Nc3'], name: 'Obrona sycylijska zamknięta — możliwy Atak Grand Prix lub fianchetto', family: 'sicilian' },
  { moves: ['e4','e6','d4'], name: 'Obrona francuska — wariant awansowy, wymienny lub klasyczny', family: 'french' },
  { moves: ['e4','c6','d4'], name: 'Obrona Caro-Kann — wariant klasyczny, awansowy lub wymienny', family: 'carokann' },
  { moves: ['e4','d6'], name: 'Obrona Pirca / Philidora — elastyczna obrona centrum', family: 'pirc' },
  { moves: ['e4','Nc6'], name: 'Obrona Nimzowitscha — prowokowanie białego centrum', family: 'pirc' },
  { moves: ['d4','d5'], name: 'Partia zamknięta — Gambit Hetmański, System Londyński lub Słowiańska', family: 'closed_generic' },
  { moves: ['d4','Nf6'], name: 'Systemy indyjskie — Królewsko-Indyjska, Nimzoindyjska, Katalońska lub Londyn', family: 'closed_generic' },
  { moves: ['d4','Nf6','c4'], name: 'Obrony indyjskie — Nimzoindyjska, Królewsko-Indyjska, Grünfelda lub Benoni', family: 'closed_generic' },
  { moves: ['d4','d5','Nf3'], name: 'Partia piona hetmańskiego — System Londyński, Colle lub Gambit Hetmański', family: 'closed_generic' },
  { moves: ['d4','e6'], name: 'Obrona Horwitza — przejście do Francuskiej, QGD lub Holenderskiej', family: 'closed_generic' },
  { moves: ['d4','c5'], name: 'Stara Obrona Benoni — natychmiastowy kontratak na d4', family: 'kid' },
  { moves: ['d4','d6'], name: 'Obrona staroindyjska / Pirca — solidny elastyczny setup', family: 'kid' },
  { moves: ['d4','g6'], name: 'Obrona współczesna / Królewsko-Indyjska — szybkie fianchetto', family: 'kid' },
  { moves: ['c4','Nf6'], name: 'Partia angielska: Obrona anglo-indyjska', family: 'english' },
  { moves: ['c4','e6'], name: 'Partia angielska: Obrona Agincourt — możliwe przejście do Katalońskiej lub QGD', family: 'english' },
  { moves: ['Nf3','Nf6'], name: 'Symetryczny Debiut Rétiego — elastyczna walka pozycyjna', family: 'reti' }
];

const OPENING_BOOK = [
  { name: 'Debiut włoski', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4'], ext: ['Bc5','c3','Nf6','d3','d6','O-O','a6','Bb3','Ba7','Nbd2','O-O','h3','h6','Re1','Re8','Nf1','Be6','Ng3','Qd7','Be3'] },
  { name: 'Debiut włoski: Giuoco Piano (linia główna)', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','c3'], ext: ['Nf6','d4','exd4','cxd4','Bb4+','Bd2','Bxd2+','Nbxd2','d5','exd5','Nxd5','Qb3','Nce7','O-O','O-O','Rfe1','c6','Ne4','b6','Rac1','Bb7','Ne5'] },
  { name: 'Debiut włoski: Giuoco Pianissimo', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','d3'], ext: ['Nf6','c3','d6','O-O','a6','Bb3','Ba7','Nbd2','O-O','h3','h6','Re1','Re8','Nf1','Be6','Ng3','Qd7','Bxe6','Rxe6','d4','Ree8','Be3'] },
  { name: 'Debiut włoski: Giuoco Pianissimo (4. O-O)', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','O-O'], ext: ['Nf6','d3','d6','c3','a6','Bb3','Ba7','Re1','O-O','h3','h6','Nbd2','Re8','Nf1','Be6','Ng3'] },
  { name: 'Debiut włoski: Gambit Evansa', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','b4'], ext: ['Bxb4','c3','Ba5','d4','exd4','O-O','d6','cxd4','Bb6','Nc3','Na5','Bd3','Ne7','d5','O-O','Bb2','Ng6','Ne2','c5','Qd2'] },
  { name: 'Debiut włoski: Gambit Evansa (5...Be7)', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','b4','Bxb4','c3','Be7'], ext: ['d4','Na5','Be2','exd4','Qxd4','Nf6','e5','Nc6','Qa4','Nd5','O-O','O-O'] },
  { name: 'Debiut włoski: Gambit Evansa odmówiony', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','b4','Bb6'], ext: ['a4','a6','Nc3','Nf6','Nd5','Nxd5','exd5','Nd4','Nxd4','Bxd4','c3','Ba7'] },
  { name: 'Debiut włoski: Atak Canala (4. Nc3)', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','Nc3'], ext: ['Nf6','d3','d6','Bg5','h6','Bh4','a6','Nd5','g5','Bg3'] },
  { name: 'Debiut włoski: Gambit Blackburne\'a-Shillinga', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Nd4'], ext: ['Nxd4','exd4','c3','Nf6','e5','d5','Bb5+','c6','exf6','cxb5','Qe2+','Be6','Qxb5+','Qd7'] },
  { name: 'Debiut włoski: Gambit Rousseau', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','f5'], ext: ['d3','Nf6','Nc3','Bb4','O-O','d6','Bg5','Bxc3','bxc3','h6','Bxf6','Qxf6','Re1','fxe4','dxe4'] },
  { name: 'Debiut włoski: Gambit Jerome\'a', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','Bxf7+'], ext: ['Kxf7','Nxe5+','Nxe5','Qh5+','Ng6','Qd5+','Ke8','Qxc5','d6'] },
  { name: 'Debiut włoski: Gambit Deutz', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Bc5','O-O','Nf6','d4'], ext: ['Bxd4','Nxd4','Nxd4','f4','d6','fxe5','dxe5','Bg5'] },
  { name: 'Obrona dwóch skoczków', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6'], ext: ['d3','Bc5','O-O','d6','c3','a6','Bb3','Ba7','Re1','O-O','h3','h6','Nbd2','Re8','Nf1','Be6','Ng3'] },
  { name: 'Obrona dwóch skoczków: Wariant współczesny (4. d4)', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','d4'], ext: ['exd4','O-O','Nxe4','Re1','d5','Bxd5','Qxd5','Nc3','Qa5','Nxe4','Be6','Neg5','O-O-O','Nxe6','fxe6','Rxe6'] },
  { name: 'Gambit Nakhmansona', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','d4','exd4','O-O','Nxe4','Nc3'], ext: ['dxc3','Bxf7+','Kxf7','Qd5+','Ke8','Re1','Be7','Rxe4','d6','Bg5','Rf8','Rae1'] },
  { name: 'Obrona dwóch skoczków: Atak Smażonej Wątróbki', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','Ng5','d5','exd5','Nxd5'], ext: ['Nxf7','Kxf7','Qf3+','Ke6','Nc3','Nb4','Qe4','c6','a3','Na6','d4','Nc7','Qxe5+','Kf7','O-O'] },
  { name: 'Obrona dwóch skoczków: Wariant Polerio', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','Ng5','d5','exd5','Na5'], ext: ['Bb5+','c6','dxc6','bxc6','Be2','h6','Nf3','e4','Ne5','Bd6','d4','exd3','Nxd3','Qc7','b3','O-O','Bb2','Re8','Nc3'] },
  { name: 'Obrona dwóch skoczków: Wariant Fritza / Ulvestada', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','Ng5','d5','exd5','Nd4'], ext: ['c3','b5','Bf1','Nxd5','Ne4','Qh4','Ng3','Bg4','f3','e4','cxd4','Bd6'] },
  { name: 'Obrona dwóch skoczków: Kontratak Traxlera', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bc4','Nf6','Ng5','Bc5'], ext: ['Nxf7','Bxf2+','Kxf2','Nxe4+','Kg1','Qh4','g3','Nxg3','Nxh8','Nxh1','Kxh1','Qxc4'] },
  { name: 'Obrona węgierska', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','Be7'], ext: ['d4','d6','O-O','Nf6','Nc3','O-O','h3','exd4','Nxd4','Nxd4','Qxd4'] },
  { name: 'Debiut włoski: Obrona półwłoska (3...d6)', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Bc4','d6'], ext: ['d4','Bg4','c3','Nf6','Qb3','Qd7','Ng5','Nd8'] },
  { name: 'Partia hiszpańska (Ruy Lopez)', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5'], ext: ['a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Na5','Bc2','c5','d4','Qc7','Nbd2','cxd4','cxd4','Nc6','Nb3','a5','Be3'] },
  { name: 'Partia hiszpańska: Obrona Morphy\'ego', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4'], ext: ['Nf6','O-O','Be7','Re1','b5','Bb3','d6','c3','O-O','h3','Bb7','d4','Re8','Nbd2','Bf8','a4','h6','Bc2','exd4','cxd4','Nb4','Bb1'] },
  { name: 'Partia hiszpańska: Atak Marshalla', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','O-O','c3','d5'], ext: ['exd5','Nxd5','Nxe5','Nxe5','Rxe5','c6','d4','Bd6','Re1','Qh4','g3','Qh3','Be3','Bg4','Qd3','Rae8'] },
  { name: 'Partia hiszpańska: Anty-Marshall (8. a4)', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Be7','Re1','b5','Bb3','O-O','a4'], ext: ['Bb7','d3','d6','Nbd2','Na5','Ba2','c5','Nf1','Re8','Ng3','Bf8'] },
  { name: 'Partia hiszpańska: Wariant Arkhangelsk', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','b5','Bb3','Bb7'], ext: ['d3','Bc5','c3','d6','Nbd2','O-O','Re1','Re8','Nf1','h6','Ng3'] },
  { name: 'Partia hiszpańska: Wariant otwarty', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Ba4','Nf6','O-O','Nxe4'], ext: ['d4','b5','Bb3','d5','dxe5','Be6','Nbd2','Nc5','c3','d4','Ng5','dxc3','Nxe6','fxe6','bxc3'] },
  { name: 'Partia hiszpańska: Wariant wymienny', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','a6','Bxc6'], ext: ['dxc6','O-O','f6','d4','exd4','Nxd4','c5','Nb3','Qxd1','Rxd1','Bd6','Na5','b6','Nc4','Be6'] },
  { name: 'Partia hiszpańska: Obrona berlińska', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','Nf6'], ext: ['O-O','Nxe4','d4','Nd6','Bxc6','dxc6','dxe5','Nf5','Qxd8+','Kxd8','Nc3','Ke8','h3','h5','Bf4','Be7','Rad1','Be6','Ng5','Rh6','Rfe1'] },
  { name: 'Partia hiszpańska: Anty-Berlin (4. d3)', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','Nf6','d3'], ext: ['Bc5','c3','O-O','O-O','d6','Re1','a6','Ba4','Ba7','h3','h6','Nbd2','Re8','Nf1'] },
  { name: 'Partia hiszpańska: Obrona klasyczna', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','Bc5'], ext: ['c3','Nf6','O-O','O-O','d4','Bb6','Bg5','h6','Bh4','d6'] },
  { name: 'Partia hiszpańska: Gambit Schliemanna', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Bb5','f5'], ext: ['Nc3','fxe4','Nxe4','d5','Nxe5','dxe4','Nxc6','Qg5','Qe2','Nf6','f4','Qxf4','d4','Qh4+','g3','Qh3'] },
  { name: 'Partia hiszpańska: Obrona Steinitza', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','d6'], ext: ['d4','Bd7','Nc3','Nf6','O-O','Be7','Re1','exd4','Nxd4','O-O'] },
  { name: 'Partia hiszpańska: Obrona Cozio', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','Nge7'], ext: ['Nc3','g6','d4','exd4','Nd5','Bg7','Bg5','h6','Bf6'] },
  { name: 'Partia hiszpańska: Obrona Birda', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Bb5','Nd4'], ext: ['Nxd4','exd4','O-O','Bc5','d3','c6','Bc4','d5','exd5','cxd5'] },
  { name: 'Partia szkocka', family: 'scotch', sig: ['e4','e5','Nf3','Nc6','d4'], ext: ['exd4','Nxd4','Nf6','Nxc6','bxc6','e5','Qe7','Qe2','Nd5','c4','Ba6','b3','g6','f4','Bg7','Qf2','Nb6','Ba3','d6','Nc3','O-O','O-O-O'] },
  { name: 'Partia szkocka: Wariant klasyczny', family: 'scotch', sig: ['e4','e5','Nf3','Nc6','d4','exd4','Nxd4','Bc5'], ext: ['Be3','Qf6','c3','Nge7','Bc4','Ne5','Be2','Qg6','O-O','d6','f3','O-O'] },
  { name: 'Partia szkocka: Wariant czterech skoczków', family: 'scotch', sig: ['e4','e5','Nf3','Nc6','d4','exd4','Nxd4','Nf6','Nc3'], ext: ['Bb4','Nxc6','bxc6','Bd3','d5','exd5','cxd5','O-O','O-O','Bg5','c6','Qf3','Be7'] },
  { name: 'Partia szkocka: Gambit szkocki', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','d4','exd4','Bc4'], ext: ['Nf6','O-O','Nxe4','Re1','d5','Bxd5','Qxd5','Nc3','Qa5','Nxe4','Be6','Neg5','O-O-O','Nxe6','fxe6','Rxe6'] },
  { name: 'Partia szkocka: Gambit szkocki (4...Bc5)', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','d4','exd4','Bc4','Bc5'], ext: ['c3','Nf6','e5','d5','Bb5','Ne4','cxd4','Bb6','Nc3','O-O','Be3'] },
  { name: 'Partia szkocka: Gambit Göringa', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','d4','exd4','c3'], ext: ['dxc3','Nxc3','Bb4','Bc4','Nf6','O-O','O-O','e5','Ng4','Bf4','Bxc3','bxc3'] },
  { name: 'Partia czterech skoczków', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6'], ext: ['Bb5','Bb4','O-O','O-O','d3','d6','Bg5','Bxc3','bxc3','Qe7','Re1','Nd8','d4','Ne6'] },
  { name: 'Partia czterech skoczków: Wariant włoski', family: 'italian', sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6','Bc4'], ext: ['Nxe4','Nxe4','d5','Bd3','dxe4','Bxe4','Bd6','d4','exd4','Nxd4','O-O'] },
  { name: 'Partia czterech skoczków: Wariant szkocki', family: 'scotch', sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6','d4'], ext: ['exd4','Nxd4','Bb4','Nxc6','bxc6','Bd3','d5','exd5','cxd5','O-O','O-O','Bg5','c6'] },
  { name: 'Partia czterech skoczków: Gambit belgradzki', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6','d4','exd4','Nd5'], ext: ['Nxe4','Qe2','f5','Ng5','d3','cxd3','Nd4','Qh5+','g6','Qh4','c6','dxe4','cxd5'] },
  { name: 'Partia czterech skoczków: Wariant Rubinsteina', family: 'ruy', sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6','Bb5','Nd4'], ext: ['Ba4','Bc5','Nxe5','O-O','Nd3','Bb6','e5','Ne8','O-O','d6'] },
  { name: 'Partia czterech skoczków: Gambit Halloween', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nc6','Nc3','Nf6','Nxe5'], ext: ['Nxe5','d4','Ng6','e5','Ng8','Bc4','d5','Bxd5','c6','Bb3','Bb4','O-O'] },
  { name: 'Partia trzech skoczków', family: 'open_generic', sig: ['e4','e5','Nf3','Nc6','Nc3','Bc5'], ext: ['Nxe5','Nxe5','d4','Bd6','dxe5','Bxe5','Bd3','Nf6','O-O','O-O'] },
  { name: 'Partia wiedeńska', family: 'vienna', sig: ['e4','e5','Nc3'], ext: ['Nf6','Bc4','Nxe4','Qh5','Nd6','Bb3','Nc6','Nb5','g6','Qf3','f5','Qd5','Qe7','Nxc7+','Kd8','Nxa8','b6'] },
  { name: 'Partia wiedeńska: Gambit wiedeński', family: 'vienna', isGambit: true, sig: ['e4','e5','Nc3','Nf6','f4'], ext: ['d5','fxe5','Nxe4','Nf3','Be7','d4','O-O','Bd3','f5','exf6','Bxf6','O-O','Nc6','Nxe4','dxe4','Bxe4','Nxd4','Ng5','Bf5','Bxf5'] },
  { name: 'Partia wiedeńska: Gambit przyjęty', family: 'vienna', isGambit: true, sig: ['e4','e5','Nc3','Nf6','f4','exf4'], ext: ['e5','Qe7','Qe2','Ng8','Nf3','Nc6','d4','d6','Bxf4','Bg4','O-O-O'] },
  { name: 'Partia wiedeńska: Wariant Maxa Lange', family: 'vienna', sig: ['e4','e5','Nc3','Nc6','Bc4'], ext: ['Nf6','d3','Bc5','f4','d6','Nf3','Bg4','Na4','Bb6','Nxb6','axb6'] },
  { name: 'Partia wiedeńska: Gambit Hamppe-Allgaier / 3. f4', family: 'gambit', isGambit: true, sig: ['e4','e5','Nc3','Nc6','f4'], ext: ['exf4','Nf3','g5','h4','g4','Ng5','h6','Nxf7','Kxf7','d4','d5','Bxf4'] },
  { name: 'Partia wiedeńska: Wariant Miesesa (3. g3)', family: 'vienna', sig: ['e4','e5','Nc3','Nf6','g3'], ext: ['d5','exd5','Nxd5','Bg2','Nxc3','bxc3','Bd6','Nf3','O-O','O-O'] },
  { name: 'Partia gońcowa', family: 'italian', sig: ['e4','e5','Bc4'], ext: ['Nf6','d3','c6','Nf3','d5','Bb3','Bd6','Nc3','dxe4','Ng5','O-O','Ncxe4'] },
  { name: 'Partia gońcowa: Gambit Urusowa', family: 'gambit', isGambit: true, sig: ['e4','e5','Bc4','Nf6','d4'], ext: ['exd4','Nf3','Nxe4','Qxd4','Nf6','Bg5','Be7','Nc3','Nc6','Qh4','d6','O-O-O','Be6','Rhe1'] },
  { name: 'Partia gońcowa: Gambit Bodena-Kieseritzky\'ego', family: 'gambit', isGambit: true, sig: ['e4','e5','Bc4','Nf6','Nf3','Nxe4','Nc3'], ext: ['Nxc3','dxc3','f6','O-O','Nc6','Nh4','g6','f4','Qe7'] },
  { name: 'Partia gońcowa: Kontrgambit Kalabryjski', family: 'gambit', isGambit: true, sig: ['e4','e5','Bc4','f5'], ext: ['d3','Nf6','f4','exf4','Bxf4','fxe4','dxe4'] },
  { name: 'Debiut Ponzianiego', family: 'italian', sig: ['e4','e5','Nf3','Nc6','c3'], ext: ['Nf6','d4','Nxe4','d5','Ne7','Nxe5','Ng6','Bd3','Nxf2','Kxf2','Nxe5'] },
  { name: 'Debiut Ponzianiego: Kontratak d5', family: 'italian', sig: ['e4','e5','Nf3','Nc6','c3','d5'], ext: ['Qa4','f6','Bb5','Nge7','exd5','Qxd5','O-O','Bd7','d4'] },
  { name: 'Obrona rosyjska (Petrova)', family: 'petrov', sig: ['e4','e5','Nf3','Nf6'], ext: ['Nxe5','d6','Nf3','Nxe4','d4','d5','Bd3','Nc6','O-O','Be7','c4','Nb4','Be2','O-O','Nc3','Bf5','a3','Nxc3','bxc3','Nc6'] },
  { name: 'Obrona rosyjska: Gambit Stafforda', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nf6','Nxe5','Nc6'], ext: ['Nxc6','dxc6','d3','Bc5','Be2','h5','c3','Ng4','d4','Qh4','g3','Qf6','f3','h4','fxg4'] },
  { name: 'Obrona rosyjska: Atak Steinitza', family: 'petrov', sig: ['e4','e5','Nf3','Nf6','d4'], ext: ['Nxe4','Bd3','d5','Nxe5','Nd7','Nxd7','Bxd7','O-O','Bd6','c4','c6','Nc3','Nxc3','bxc3'] },
  { name: 'Obrona rosyjska: Gambit Cochrane\'a', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','Nf6','Nxe5','d6','Nxf7'], ext: ['Kxf7','Nc3','c5','Bc4+','Be6','Bxe6+','Kxe6','d4','Kf7','dxc5','Nc6','cxd6'] },
  { name: 'Obrona rosyjska: Wariant trzech skoczków', family: 'petrov', sig: ['e4','e5','Nf3','Nf6','Nc3'], ext: ['Bb4','Nxe5','O-O','Be2','Re8','Nd3','Bxc3','dxc3','Nxe4'] },
  { name: 'Obrona Philidora', family: 'philidor', sig: ['e4','e5','Nf3','d6'], ext: ['d4','exd4','Nxd4','Nf6','Nc3','Be7','Be2','O-O','O-O','Re8','f4','Bf8','Bf3','c6','a4','Na6'] },
  { name: 'Obrona Philidora: Wariant Hanham', family: 'philidor', sig: ['e4','e5','Nf3','d6','d4','Nd7'], ext: ['Bc4','c6','O-O','Be7','a4','Ngf6','Nc3','O-O','Re1','h6','h3','Re8'] },
  { name: 'Obrona Philidora: Kontrgambit Philidora', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','d6','d4','f5'], ext: ['dxe5','fxe4','Ng5','d5','e6','Nh6','Nc3','c6','Ngxe4','dxe4','Qh5+'] },
  { name: 'Gambit słoniowy (Elephant)', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','d5'], ext: ['exd5','Bd6','d4','e4','Ne5','Nf6','Nc3','O-O','Bc4','Nbd7'] },
  { name: 'Gambit łotewski', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','f5'], ext: ['Nxe5','Qf6','d4','d6','Nc4','fxe4','Nc3','Qg6','f3','exf3','Qxf3','Nf6','Bd3'] },
  { name: 'Obrona Damiano', family: 'gambit', isGambit: true, sig: ['e4','e5','Nf3','f6'], ext: ['Nxe5','Qe7','Nf3','Qxe4+','Be2','d5','O-O','Bf5','Re1'] },
  { name: 'Atak wczesnego hetmana (2. Qh5)', family: 'open_generic', sig: ['e4','e5','Qh5'], ext: ['Nc6','Bc4','g6','Qf3','Nf6','Ne2','Bg7','d3','d6','Nbc3'] },
  { name: 'Gambit królewski przyjęty', family: 'kings_gambit', isGambit: true, sig: ['e4','e5','f4','exf4','Nf3'], ext: ['d6','Bc4','h6','d4','g5','O-O','Bg7','c3','Nc6','Qb3','Qe7','Na3','Nf6','Bd2','O-O','Rae1'] },
  { name: 'Gambit królewski: Gambit Muzio', family: 'gambit', isGambit: true, sig: ['e4','e5','f4','exf4','Nf3','g5','Bc4','g4','O-O'], ext: ['gxf3','Qxf3','Qf6','e5','Qxe5','d3','Bh6','Nc3','Ne7','Bd2','Nbc6','Rae1','Qf5','Nd5','Kd8','Bc3'] },
  { name: 'Gambit królewski: Gambit Kieseritzky\'ego', family: 'kings_gambit', isGambit: true, sig: ['e4','e5','f4','exf4','Nf3','g5','h4','g4','Ne5'], ext: ['Nf6','d4','d6','Nd3','Nxe4','Bxf4','Bg7','Nc3','Nxc3','bxc3','O-O'] },
  { name: 'Gambit królewski: Gambit gońcowy', family: 'kings_gambit', isGambit: true, sig: ['e4','e5','f4','exf4','Bc4'], ext: ['Nf6','Nc3','c6','Bb3','d5','exd5','cxd5','d4','Bb4','Nge2','O-O','O-O'] },
  { name: 'Gambit królewski: Obrona Fischera', family: 'kings_gambit', isGambit: true, sig: ['e4','e5','f4','exf4','Nf3','d6','Bc4'], ext: ['h6','d4','g5','O-O','Bg7','c3','Ne7','g3','g4','Nh4','f3'] },
  { name: 'Gambit królewski odmówiony (KGD)', family: 'kings_gambit', isGambit: true, sig: ['e4','e5','f4','Bc5'], ext: ['Nf3','d6','c3','Nf6','fxe5','dxe5','Nxe5','Qe7','d4','Bd6'] },
  { name: 'Gambit królewski: Kontrgambit Falkbeera', family: 'gambit', isGambit: true, sig: ['e4','e5','f4','d5'], ext: ['exd5','e4','d3','Nf6','dxe4','Nxe4','Nf3','Bc5','Qe2','Bf2+','Kd1','Qxd5+','Nfd2'] },
  { name: 'Partia centralna', family: 'open_generic', sig: ['e4','e5','d4','exd4','Qxd4'], ext: ['Nc6','Qe3','Nf6','Nc3','Bb4','Bd2','O-O','O-O-O','Re8','Qg3','Rxe4','a3','Bd6'] },
  { name: 'Gambit duński', family: 'gambit', isGambit: true, sig: ['e4','e5','d4','exd4','c3'], ext: ['dxc3','Bc4','cxb2','Bxb2','d5','Bxd5','Nf6','Bxf7+','Kxf7','Qxd8','Bb4+','Qd2','Bxd2+','Nxd2','Re8','Ngf3','Nc6','O-O'] },
  { name: 'Gambit Północny / Halásza', family: 'gambit', isGambit: true, sig: ['e4','e5','d4','exd4','f4'], ext: ['Nc6','Nf3','Bc5','Bd3','d6','O-O','Nf6'] },
  { name: 'Obrona sycylijska', family: 'sicilian', sig: ['e4','c5'], ext: ['Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6','Be3','e5','Nb3','Be6','f3','Be7','Qd2','O-O','O-O-O','Nbd7','g4','b5','g5','b4','Ne2','Ne8','f4'] },
  { name: 'Obrona sycylijska: Wariant Najdorfa (Atak angielski)', family: 'sicilian', sig: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6'], ext: ['Be3','e5','Nb3','Be6','f3','Be7','Qd2','O-O','O-O-O','Nbd7','g4','b5','g5','b4','Ne2','Ne8','f4','a5','f5'] },
  { name: 'Obrona sycylijska: Najdorf (6. Bg5)', family: 'sicilian', sig: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','a6','Bg5'], ext: ['e6','f4','Be7','Qf3','Qc7','O-O-O','Nbd7','g4','b5','Bxf6','Nxf6','g5','Nd7','f5'] },
  { name: 'Obrona sycylijska: Wariant Smoka (Atak jugosłowiański)', family: 'sicilian', sig: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','g6'], ext: ['Be3','Bg7','f3','O-O','Qd2','Nc6','Bc4','Bd7','O-O-O','Rc8','Bb3','Ne5','h4','h5','Bg5','Rc5','Kb1','Re8','Rhe1'] },
  { name: 'Obrona sycylijska: Przyspieszony Smok', family: 'sicilian', sig: ['e4','c5','Nf3','Nc6','d4','cxd4','Nxd4','g6'], ext: ['c4','Bg7','Be3','Nf6','Nc3','O-O','Be2','d6','O-O','Bd7','Qd2','Nxd4','Bxd4','Bc6','f3','a5'] },
  { name: 'Obrona sycylijska: Hiperprzyspieszony Smok', family: 'sicilian', sig: ['e4','c5','Nf3','g6'], ext: ['d4','cxd4','Nxd4','Bg7','c4','Nc6','Be3','Nf6','Nc3','Ng4','Qxg4','Nxd4'] },
  { name: 'Obrona sycylijska: Wariant klasyczny (Richter-Rauzer)', family: 'sicilian', sig: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','Nc6'], ext: ['Bg5','e6','Qd2','a6','O-O-O','Bd7','f4','Be7','Nf3','b5','Bxf6','gxf6','Kb1','Qb6','f5'] },
  { name: 'Obrona sycylijska: Wariant Scheveningen', family: 'sicilian', sig: ['e4','c5','Nf3','d6','d4','cxd4','Nxd4','Nf6','Nc3','e6'], ext: ['Be2','a6','O-O','Be7','f4','O-O','Kh1','Qc7','a4','Nc6','Be3','Re8'] },
  { name: 'Obrona sycylijska: Wariant Sveshnikova', family: 'sicilian', sig: ['e4','c5','Nf3','Nc6','d4','cxd4','Nxd4','Nf6','Nc3','e5'], ext: ['Ndb5','d6','Bg5','a6','Na3','b5','Nd5','Be7','Bxf6','Bxf6','c3','O-O','Nc2','Bg5','a4','bxa4','Rxa4'] },
  { name: 'Obrona sycylijska: Wariant Kalashnikova', family: 'sicilian', sig: ['e4','c5','Nf3','Nc6','d4','cxd4','Nxd4','e5'], ext: ['Nb5','d6','c4','Be7','N1c3','a6','Na3','f5','Bd3','f4','Nd5','Nf6'] },
  { name: 'Obrona sycylijska: Wariant Taimanova', family: 'sicilian', sig: ['e4','c5','Nf3','e6','d4','cxd4','Nxd4','Nc6'], ext: ['Nc3','Qc7','Be3','a6','Qd2','Nf6','O-O-O','Bb4','f3','Ne7','g4','d5'] },
  { name: 'Obrona sycylijska: Wariant Kana', family: 'sicilian', sig: ['e4','c5','Nf3','e6','d4','cxd4','Nxd4','a6'], ext: ['Bd3','Nf6','O-O','Qc7','Qe2','d6','c4','g6','Nc3','Bg7','Be3','O-O'] },
  { name: 'Obrona sycylijska: Czterech skoczków', family: 'sicilian', sig: ['e4','c5','Nf3','e6','d4','cxd4','Nxd4','Nf6','Nc3','Nc6'], ext: ['Ndb5','Bb4','a3','Bxc3+','Nxc3','d5','exd5','exd5','Bd3','O-O','O-O','d4'] },
  { name: 'Obrona sycylijska: Wariant Alapina', family: 'sicilian', sig: ['e4','c5','c3'], ext: ['Nf6','e5','Nd5','d4','cxd4','Nf3','Nc6','cxd4','d6','Bc4','Nb6','Bb5','dxe5','Nxe5','Bd7','Nxd7','Qxd7'] },
  { name: 'Obrona sycylijska: Alapin (2...d5)', family: 'sicilian', sig: ['e4','c5','c3','d5'], ext: ['exd5','Qxd5','d4','Nf6','Nf3','e6','Be3','cxd4','cxd4','Nc6','Nc3','Qd6','Bd3','Be7','O-O','O-O'] },
  { name: 'Obrona sycylijska: Opóźniony Alapin', family: 'sicilian', sig: ['e4','c5','Nf3','Nc6','c3'], ext: ['Nf6','e5','Nd5','d4','cxd4','Bc4','Nb6','Bb3','d5'] },
  { name: 'Obrona sycylijska: Wariant zamknięty', family: 'sicilian', sig: ['e4','c5','Nc3'], ext: ['Nc6','g3','g6','Bg2','Bg7','d3','d6','f4','e6','Nf3','Nge7','O-O','O-O','Be3','Nd4'] },
  { name: 'Obrona sycylijska: Atak Grand Prix', family: 'sicilian', sig: ['e4','c5','Nc3','Nc6','f4'], ext: ['g6','Nf3','Bg7','Bb5','Nd4','O-O','Nxb5','Nxb5','d5','d3','Nf6'] },
  { name: 'Obrona sycylijska: Grand Prix (2. f4)', family: 'sicilian', sig: ['e4','c5','f4'], ext: ['d5','exd5','Nf6','Bb5+','Bd7','Bxd7+','Qxd7','c4','e6','Qe2','Bd6'] },
  { name: 'Obrona sycylijska: Atak Rossolimo', family: 'sicilian', sig: ['e4','c5','Nf3','Nc6','Bb5'], ext: ['g6','Bxc6','dxc6','d3','Bg7','h3','Nf6','Nc3','O-O','Be3','b6','Qd2','e5','Bh6'] },
  { name: 'Obrona sycylijska: Wariant moskiewski', family: 'sicilian', sig: ['e4','c5','Nf3','d6','Bb5+'], ext: ['Bd7','Bxd7+','Qxd7','O-O','Nc6','c3','Nf6','d4','Nxe4','d5','Ne5','Re1'] },
  { name: 'Obrona sycylijska: Gambit Smitha-Morry', family: 'gambit', isGambit: true, sig: ['e4','c5','d4','cxd4','c3'], ext: ['dxc3','Nxc3','Nc6','Nf3','d6','Bc4','e6','O-O','Nf6','Qe2','Be7','Rd1','e5','h3','O-O','Be3','Be6','Rac1','Rc8'] },
  { name: 'Obrona sycylijska: Gambit skrzydłowy (2. b4)', family: 'gambit', isGambit: true, sig: ['e4','c5','b4'], ext: ['cxb4','a3','d5','exd5','Qxd5','Nf3','e5','axb4','Bxb4','c3','Be7','Na3'] },
  { name: 'Obrona sycylijska: Atak Bowdlera', family: 'sicilian', sig: ['e4','c5','Bc4'], ext: ['e6','Nc3','a6','a4','Nc6','Nf3','Nf6','O-O','d5','exd5','exd5'] },
  { name: 'Obrona sycylijska: Wariant O\'Kelly\'ego', family: 'sicilian', sig: ['e4','c5','Nf3','a6'], ext: ['c3','d5','exd5','Qxd5','d4','Nf6','Be2','e6','O-O'] },
  { name: 'Obrona sycylijska: Wariant Nimzowitscha', family: 'sicilian', sig: ['e4','c5','Nf3','Nf6'], ext: ['e5','Nd5','Nc3','e6','Nxd5','exd5','d4','Nc6','dxc5','Bxc5'] },
  { name: 'Obrona francuska', family: 'french', sig: ['e4','e6'], ext: ['d4','d5','Nc3','Nf6','e5','Nfd7','f4','c5','Nf3','Nc6','Be3','cxd4','Nxd4','Bc5','Qd2','O-O','O-O-O','a6'] },
  { name: 'Obrona francuska: Wariant awansowy', family: 'french', sig: ['e4','e6','d4','d5','e5'], ext: ['c5','c3','Nc6','Nf3','Qb6','a3','c4','Nbd2','Na5','Be2','Bd7','O-O','Ne7','Re1','Qc7','Rb1','h6','Nf1','O-O-O','Bf4','Kb8','h4'] },
  { name: 'Obrona francuska: Gambit Milnera-Barry\'ego', family: 'gambit', isGambit: true, sig: ['e4','e6','d4','d5','e5','c5','c3','Nc6','Nf3','Qb6','Bd3'], ext: ['cxd4','cxd4','Bd7','O-O','Nxd4','Nxd4','Qxd4','Nc3','a6','Qe2','Ne7','Kh1','Nc6','f4'] },
  { name: 'Obrona francuska: Wariant wymienny', family: 'french', sig: ['e4','e6','d4','d5','exd5'], ext: ['exd5','Nf3','Nf6','Bd3','Bd6','O-O','O-O','Bg5','Bg4','Nbd2','Nbd7','c3','c6','Qc2','Qc7'] },
  { name: 'Obrona francuska: Wymienny Monte Carlo (4. c4)', family: 'french', sig: ['e4','e6','d4','d5','exd5','exd5','c4'], ext: ['Nf6','Nc3','Bb4','Nf3','O-O','Be2','dxc4','O-O','Nc6'] },
  { name: 'Obrona francuska: Wariant Winawera', family: 'french', sig: ['e4','e6','d4','d5','Nc3','Bb4'], ext: ['e5','c5','a3','Bxc3+','bxc3','Ne7','Qg4','Qc7','Qxg7','Rg8','Qxh7','cxd4','Ne2','Nbc6','f4','Bd7','Qd3','dxc3','Nxc3','a6','Rb1'] },
  { name: 'Obrona francuska: Wariant Tarrascha', family: 'french', sig: ['e4','e6','d4','d5','Nd2'], ext: ['Nf6','e5','Nfd7','Bd3','c5','c3','Nc6','Ne2','cxd4','cxd4','f6','exf6','Nxf6','O-O','Bd6','Nf3','Qc7'] },
  { name: 'Obrona francuska: Tarrasch otwarty (3...c5)', family: 'french', sig: ['e4','e6','d4','d5','Nd2','c5'], ext: ['exd5','Qxd5','Ngf3','cxd4','Bc4','Qd6','O-O','Nf6','Nb3','Nc6','Nbxd4','Nxd4','Nxd4','a6'] },
  { name: 'Obrona francuska: Wariant Rubinsteina', family: 'french', sig: ['e4','e6','d4','d5','Nc3','dxe4'], ext: ['Nxe4','Nd7','Nf3','Ngf6','Nxf6+','Nxf6','Bd3','c5','dxc5','Bxc5','O-O','O-O'] },
  { name: 'Obrona francuska: Wariant dwóch skoczków', family: 'french', sig: ['e4','e6','Nf3','d5','Nc3'], ext: ['Nf6','e5','Nfd7','d4','c5','dxc5','Nc6','Bf4','Bxc5'] },
  { name: 'Obrona francuska: Gambit skrzydłowy', family: 'gambit', isGambit: true, sig: ['e4','e6','Nf3','d5','e5','c5','b4'], ext: ['cxb4','a3','Nc6','axb4','Bxb4','c3','Be7','d4'] },
  { name: 'Obrona Caro-Kann (Klasyczna)', family: 'carokann', sig: ['e4','c6'], ext: ['d4','d5','Nc3','dxe4','Nxe4','Bf5','Ng3','Bg6','h4','h6','Nf3','Nd7','h5','Bh7','Bd3','Bxd3','Qxd3','e6','Bf4','Qa5+','Bd2','Bb4','c3','Be7','c4','Qc7','O-O-O'] },
  { name: 'Obrona Caro-Kann: Wariant awansowy', family: 'carokann', sig: ['e4','c6','d4','d5','e5'], ext: ['Bf5','Nf3','e6','Be2','c5','Be3','cxd4','Nxd4','Ne7','O-O','Nbc6','Bb5','a6','Bxc6+','Nxc6','Nxc6','bxc6','c4','Be7','Nc3','O-O','Qa4'] },
  { name: 'Obrona Caro-Kann: Awansowy (3...c5)', family: 'carokann', sig: ['e4','c6','d4','d5','e5','c5'], ext: ['dxc5','Nc6','Nf3','Bg4','Bb5','e6','Be3','Nge7','c3','Nf5'] },
  { name: 'Obrona Caro-Kann: Atak Tala', family: 'carokann', sig: ['e4','c6','d4','d5','e5','Bf5','h4'], ext: ['h5','Bg5','Qb6','Bd3','Bxd3','Qxd3','e6','Nd2','c5','c4','Nc6'] },
  { name: 'Obrona Caro-Kann: Wariant wymienny', family: 'carokann', sig: ['e4','c6','d4','d5','exd5'], ext: ['cxd5','Bd3','Nc6','c3','Nf6','Bf4','Bg4','Qb3','Qd7','Nd2','e6','Ngf3','Bxf3','Nxf3','Bd6'] },
  { name: 'Obrona Caro-Kann: Atak Panowa-Botwinnika', family: 'carokann', sig: ['e4','c6','d4','d5','exd5','cxd5','c4'], ext: ['Nf6','Nc3','e6','Nf3','Bb4','cxd5','Nxd5','Qc2','Nc6','Bd3','Be7','a3','O-O','O-O'] },
  { name: 'Obrona Caro-Kann: Wariant Fantasy', family: 'carokann', isGambit: true, sig: ['e4','c6','d4','d5','f3'], ext: ['dxe4','fxe4','e5','Nf3','Be6','c3','Nd7','Bd3','Ngf6','O-O','Bd6'] },
  { name: 'Obrona Caro-Kann: Wariant dwóch skoczków', family: 'carokann', sig: ['e4','c6','Nc3','d5','Nf3'], ext: ['Bg4','h3','Bxf3','Qxf3','e6','d3','Nf6','g3','Be7','Bg2','O-O','O-O'] },
  { name: 'Obrona Caro-Kann: Wariant Tartakowera', family: 'carokann', sig: ['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Nf6'], ext: ['Nxf6+','exf6','c3','Bd6','Bd3','O-O','Qc2','Re8+','Ne2','h5','O-O'] },
  { name: 'Obrona Caro-Kann: Wariant Karpowa', family: 'carokann', sig: ['e4','c6','d4','d5','Nc3','dxe4','Nxe4','Nd7'], ext: ['Ng5','Ngf6','Bd3','e6','N1f3','Bd6','Qe2','h6','Ne4','Nxe4','Qxe4','Nf6','Qe2'] },
  { name: 'Obrona Caro-Kann: Atak Hillbilly', family: 'carokann', sig: ['e4','c6','Bc4','d5'], ext: ['Bb3','dxe4','Qh5','g6','Qh4','Nf6','Nc3','Bg7'] },
  { name: 'Obrona skandynawska', family: 'scandinavian', sig: ['e4','d5'], ext: ['exd5','Qxd5','Nc3','Qa5','d4','Nf6','Nf3','Bf5','Bc4','e6','Bd2','Bb4','a3','Bxc3','Bxc3','Qb6','O-O','O-O'] },
  { name: 'Obrona skandynawska: Wariant Qd6', family: 'scandinavian', sig: ['e4','d5','exd5','Qxd5','Nc3','Qd6'], ext: ['d4','Nf6','Nf3','c6','Ne5','Nbd7','Nc4','Qc7','Qf3','Nb6','Bf4','Qd8'] },
  { name: 'Obrona skandynawska: Wariant Qd8', family: 'scandinavian', sig: ['e4','d5','exd5','Qxd5','Nc3','Qd8'], ext: ['d4','Nf6','Nf3','Bg4','h3','Bxf3','Qxf3','c6','Be3','e6'] },
  { name: 'Obrona skandynawska: Wariant współczesny (Nf6)', family: 'scandinavian', sig: ['e4','d5','exd5','Nf6'], ext: ['d4','Nxd5','Nf3','Bg4','Be2','e6','O-O','Be7','c4','Nb6','Nc3','O-O'] },
  { name: 'Obrona skandynawska: Gambit islandzki', family: 'gambit', isGambit: true, sig: ['e4','d5','exd5','Nf6','c4','e6'], ext: ['dxe6','Bxe6','d4','Bb4+','Nc3','Ne4','Nge2','Qf6','Be3','Nc6','a3','Bxc3+','bxc3'] },
  { name: 'Obrona skandynawska: Gambit portugalski', family: 'gambit', isGambit: true, sig: ['e4','d5','exd5','Nf6','d4','Bg4'], ext: ['f3','Bf5','Bb5+','Nbd7','c4','e6','dxe6','Bxe6','d5','Bf5'] },
  { name: 'Gambit Blackmara-Diemera (przez 1. e4 d5)', family: 'gambit', isGambit: true, sig: ['e4','d5','d4','dxe4','Nc3'], ext: ['Nf6','f3','exf3','Nxf3','Bf5','Ne5','e6','g4','Bg6','Bg2','c6','h4'] },
  { name: 'Obrona Pirca', family: 'pirc', sig: ['e4','d6','d4','Nf6','Nc3','g6'], ext: ['Nf3','Bg7','Be2','O-O','O-O','Bg4','Be3','Nc6','Qd2','e5','d5','Ne7'] },
  { name: 'Obrona Pirca: Atak austriacki', family: 'pirc', sig: ['e4','d6','d4','Nf6','Nc3','g6','f4'], ext: ['Bg7','Nf3','O-O','Bd3','Na6','O-O','c5','d5','Bg4','h3','Bxf3','Qxf3'] },
  { name: 'Obrona Pirca: Atak 150', family: 'pirc', sig: ['e4','d6','d4','Nf6','Nc3','g6','Be3'], ext: ['Bg7','Qd2','c6','f3','b5','O-O-O','Nbd7','Bh6','Bxh6','Qxh6'] },
  { name: 'Obrona współczesna (Modern)', family: 'pirc', sig: ['e4','g6'], ext: ['d4','Bg7','Nc3','d6','Nf3','c6','a4','Nf6','Be2','O-O','O-O'] },
  { name: 'Obrona Alechina', family: 'pirc', sig: ['e4','Nf6'], ext: ['e5','Nd5','d4','d6','Nf3','Bg4','Be2','e6','O-O','Be7','c4','Nb6','exd6','cxd6','Nc3','O-O'] },
  { name: 'Obrona Alechina: Atak czterech pionów', family: 'pirc', sig: ['e4','Nf6','e5','Nd5','d4','d6','c4','Nb6','f4'], ext: ['dxe5','fxe5','Nc6','Be3','Bf5','Nc3','e6','Nf3','Be7','Be2','O-O','O-O'] },
  { name: 'Obrona Owena', family: 'pirc', sig: ['e4','b6'], ext: ['d4','Bb7','Bd3','e6','Nf3','Nf6','Qe2','d5','e5','Nfd7','O-O'] },
  { name: 'Obrona Nimzowitscha', family: 'pirc', sig: ['e4','Nc6'], ext: ['d4','d5','e5','Bf5','Nf3','e6','Be2','Nge7','O-O','Ng6'] },
  { name: 'Gambit hetmański odmówiony (QGD)', family: 'queens_gambit', sig: ['d4','d5','c4','e6'], ext: ['Nc3','Nf6','Bg5','Be7','e3','O-O','Nf3','h6','Bh4','b6','cxd5','Nxd5','Bxe7','Qxe7','Nxd5','exd5','Rc1','Be6','Qa4','c5','Qa3','Rc8','Bb5','a6','dxc5'] },
  { name: 'Gambit hetmański: Wariant wymienny', family: 'queens_gambit', sig: ['d4','d5','c4','e6','Nc3','Nf6','cxd5'], ext: ['exd5','Bg5','c6','e3','Bf5','Qf3','Bg6','Bxf6','Qxf6','Qxf6','gxf6','Nf3','Nd7','Nh4'] },
  { name: 'Gambit hetmański: Obrona Ragozina', family: 'queens_gambit', sig: ['d4','d5','c4','e6','Nc3','Nf6','Nf3','Bb4'], ext: ['cxd5','exd5','Bg5','h6','Bh4','g5','Bg3','Ne4','Nd2','Nxc3','bxc3','Bxc3','Rc1'] },
  { name: 'Gambit hetmański: Wariant wiedeński', family: 'queens_gambit', sig: ['d4','d5','c4','e6','Nc3','Nf6','Nf3','dxc4'], ext: ['e4','Bb4','Bg5','c5','Bxc4','cxd4','Nxd4','Bxc3+','bxc3','Qa5'] },
  { name: 'Gambit hetmański przyjęty (QGA)', family: 'queens_gambit', sig: ['d4','d5','c4','dxc4'], ext: ['Nf3','Nf6','e3','e6','Bxc4','c5','O-O','a6','Bb3','cxd4','exd4','Nc6','Nc3','Be7','Re1','O-O','Bg5','Na5','Bc2','b5','Qd3','g6','Rad1'] },
  { name: 'Gambit hetmański przyjęty: Wariant centralny (3. e4)', family: 'queens_gambit', sig: ['d4','d5','c4','dxc4','e4'], ext: ['e5','Nf3','exd4','Bxc4','Nc6','O-O','Be6','Bxe6','fxe6','Qb3','Qd7'] },
  { name: 'Gambit hetmański: Obrona Tarrascha', family: 'queens_gambit', sig: ['d4','d5','c4','e6','Nc3','c5'], ext: ['cxd5','exd5','Nf3','Nc6','g3','Nf6','Bg2','Be7','O-O','O-O','Bg5','cxd4','Nxd4','h6'] },
  { name: 'Gambit hetmański: Obrona Chigorina', family: 'queens_gambit', sig: ['d4','d5','c4','Nc6'], ext: ['Nf3','Bg4','cxd5','Bxf3','gxf3','Qxd5','e3','e5','Nc3','Bb4','Bd2','Bxc3'] },
  { name: 'Gambit hetmański: Obrona bałtycka', family: 'queens_gambit', sig: ['d4','d5','c4','Bf5'], ext: ['cxd5','Bxb1','Qa4+','c6','Rxb1','Qxd5','Nf3','Nd7','e3'] },
  { name: 'Gambit hetmański: Kontrgambit Albina', family: 'gambit', isGambit: true, sig: ['d4','d5','c4','e5'], ext: ['dxe5','d4','Nf3','Nc6','g3','Be6','Nbd2','Qd7','Bg2','O-O-O','O-O','Bh3','Qa4','h5','Bxh3','Qxh3','Ng5'] },
  { name: 'Obrona słowiańska', family: 'slav', sig: ['d4','d5','c4','c6'], ext: ['Nf3','Nf6','Nc3','dxc4','a4','Bf5','e3','e6','Bxc4','Bb4','O-O','O-O','Qe2','Nbd7','e4','Bg6','Bd3','Bh5','e5','Nd5','Nxd5','cxd5','Qe3'] },
  { name: 'Obrona półsłowiańska (Semi-Slav)', family: 'slav', sig: ['d4','d5','c4','c6','Nf3','Nf6','Nc3','e6'], ext: ['e3','Nbd7','Bd3','dxc4','Bxc4','b5','Bd3','Bb7','O-O','a6','e4','c5','d5','c4','Bc2'] },
  { name: 'Obrona słowiańska: Wariant wymienny', family: 'slav', sig: ['d4','d5','c4','c6','cxd5'], ext: ['cxd5','Nc3','Nf6','Bf4','Nc6','e3','Bf5','Nf3','e6','Qb3','Bb4','Bb5'] },
  { name: 'Obrona słowiańska: Gambit Geller / Tolush', family: 'gambit', isGambit: true, sig: ['d4','d5','c4','c6','Nf3','Nf6','Nc3','dxc4','e4'], ext: ['b5','e5','Nd5','a4','e6','axb5','Nxc3','bxc3','cxb5'] },
  { name: 'System londyński', family: 'london', sig: ['d4','d5','Bf4'], ext: ['Nf6','e3','c5','c3','Nc6','Nd2','e6','Ngf3','Bd6','Bg3','O-O','Bd3','b6','Ne5','Bb7','f4','Ne7','Qf3','Nf5','Bf2','Be7','g4','Nd6','O-O'] },
  { name: 'System londyński (2. Nf3)', family: 'london', sig: ['d4','d5','Nf3','Nf6','Bf4'], ext: ['e6','e3','c5','c3','Nc6','Nbd2','Bd6','Bg3','O-O','Bd3','b6','O-O','Bb7','Ne5'] },
  { name: 'System londyński przeciwko ...Nf6', family: 'london', sig: ['d4','Nf6','Bf4'], ext: ['d5','e3','c5','c3','Nc6','Nd2','e6','Ngf3','Bd6','Bg3','O-O','Bd3','Re8','Ne5'] },
  { name: 'System londyński przeciwko ...g6', family: 'london', sig: ['d4','Nf6','Bf4','g6'], ext: ['e3','Bg7','Nf3','O-O','Be2','d6','h3','Nbd7','O-O','b6','c4','Bb7'] },
  { name: 'Jobava London', family: 'london', sig: ['d4','d5','Nc3','Nf6','Bf4'], ext: ['e6','Nb5','Na6','e3','c6','Nc3','Qb6','Rb1','Bb4','Bd3','O-O'] },
  { name: 'Jobava London (przeciwko ...Nf6)', family: 'london', sig: ['d4','Nf6','Nc3','d5','Bf4'], ext: ['c5','e3','cxd4','exd4','a6','Nf3','Nc6','Ne5','Bd7'] },
  { name: 'System Colle', family: 'london', sig: ['d4','d5','Nf3','Nf6','e3'], ext: ['e6','Bd3','c5','c3','Nc6','Nbd2','Bd6','O-O','O-O','dxc5','Bxc5','e4'] },
  { name: 'Atak Torrego', family: 'london', sig: ['d4','Nf6','Nf3','e6','Bg5'], ext: ['Be7','e3','O-O','Nbd2','b6','Bd3','Bb7','O-O','c5','c3'] },
  { name: 'Atak Trompowskiego', family: 'london', sig: ['d4','Nf6','Bg5'], ext: ['Ne4','Bf4','d5','e3','c5','Bd3','Qb6','Nc3','Nxc3','bxc3','c4'] },
  { name: 'Atak Richtera-Veresova', family: 'london', sig: ['d4','d5','Nc3','Nf6','Bg5'], ext: ['Bf5','f3','Nbd7','e3','e6','Bd3','Bxd3','Qxd3'] },
  { name: 'Gambit Blackmara-Diemera', family: 'gambit', isGambit: true, sig: ['d4','d5','e4'], ext: ['dxe4','Nc3','Nf6','f3','exf3','Nxf3','Bf5','Ne5','e6','g4','Bg6','Bg2','c6','h4','Nbd7','Qe2','Nxe5','dxe5'] },
  { name: 'Atak Stonewall', family: 'london', sig: ['d4','d5','e3','Nf6','Bd3','c5','c3'], ext: ['Nc6','f4','Bg4','Nf3','e6','O-O','Bd6','Nbd2'] },
  { name: 'Partia katalońska', family: 'catalan', sig: ['d4','Nf6','c4','e6','g3'], ext: ['d5','Bg2','Be7','Nf3','O-O','O-O','dxc4','Qc2','a6','Qxc4','b5','Qc2','Bb7','Bd2','Be4','Qc1','Bb7','Rd1','Nbd7','Ba5','Rc8','Nbd2'] },
  { name: 'Partia katalońska (zamknięta)', family: 'catalan', sig: ['d4','Nf6','c4','e6','g3','d5','Bg2','Be7','Nf3','O-O','O-O','c6'], ext: ['Qc2','b6','Rd1','Bb7','Nc3','Nbd7','b3','Rc8','Bb2'] },
  { name: 'Obrona królewsko-indyjska (Mar del Plata)', family: 'kid', sig: ['d4','Nf6','c4','g6','Nc3','Bg7'], ext: ['e4','d6','Nf3','O-O','Be2','e5','O-O','Nc6','d5','Ne7','Ne1','Nd7','Be3','f5','f3','f4','Bf2','g5','Rc1','Ng6','c5','Nxc5','b4'] },
  { name: 'Obrona królewsko-indyjska: Wariant Sämisha', family: 'kid', sig: ['d4','Nf6','c4','g6','Nc3','Bg7','e4','d6','f3'], ext: ['O-O','Be3','e5','d5','c6','Qd2','cxd5','cxd5','a6','O-O-O'] },
  { name: 'Obrona królewsko-indyjska: Atak czterech pionów', family: 'kid', sig: ['d4','Nf6','c4','g6','Nc3','Bg7','e4','d6','f4'], ext: ['O-O','Nf3','c5','d5','e6','Be2','exd5','cxd5','Re8','e5'] },
  { name: 'Obrona królewsko-indyjska: Wariant z fianchetto', family: 'kid', sig: ['d4','Nf6','c4','g6','g3','Bg7'], ext: ['Bg2','O-O','Nf3','d6','O-O','Nc6','Nc3','a6','h3','Rb8'] },
  { name: 'Obrona nimzoindyjska', family: 'nimzo', sig: ['d4','Nf6','c4','e6','Nc3','Bb4'], ext: ['e3','O-O','Bd3','d5','Nf3','c5','O-O','Nc6','a3','Bxc3','bxc3','dxc4','Bxc4','Qc7','Bd3','e5','Qc2','Re8','dxe5','Nxe5','Nxe5','Qxe5'] },
  { name: 'Obrona nimzoindyjska: Wariant klasyczny (4. Qc2)', family: 'nimzo', sig: ['d4','Nf6','c4','e6','Nc3','Bb4','Qc2'], ext: ['O-O','a3','Bxc3+','Qxc3','b6','Bg5','Bb7','e3','d6','f3','Nbd7'] },
  { name: 'Obrona nimzoindyjska: Wariant Sämisha', family: 'nimzo', sig: ['d4','Nf6','c4','e6','Nc3','Bb4','a3'], ext: ['Bxc3+','bxc3','c5','e3','Nc6','Bd3','O-O','Ne2','b6'] },
  { name: 'Obrona hetmańsko-indyjska', family: 'nimzo', sig: ['d4','Nf6','c4','e6','Nf3','b6'], ext: ['g3','Ba6','b3','Bb4+','Bd2','Be7','Bg2','c6','O-O','d5'] },
  { name: 'Obrona Bogo-Indyjska', family: 'nimzo', sig: ['d4','Nf6','c4','e6','Nf3','Bb4+'], ext: ['Bd2','Qe7','g3','Nc6','Bg2','Bxd2+','Nbxd2','d6','O-O'] },
  { name: 'Obrona Grünfelda (Wariant wymienny)', family: 'grunfeld', sig: ['d4','Nf6','c4','g6','Nc3','d5'], ext: ['cxd5','Nxd5','e4','Nxc3','bxc3','Bg7','Bc4','c5','Ne2','Nc6','Be3','O-O','O-O','Bg4','f3','Na5','Bd3','cxd4','cxd4','Be6','d5'] },
  { name: 'Obrona Grünfelda: System rosyjski', family: 'grunfeld', sig: ['d4','Nf6','c4','g6','Nc3','d5','Nf3','Bg7','Qb3'], ext: ['dxc4','Qxc4','O-O','e4','a6','Be2','b5','Qb3','c5','dxc5','Be6'] },
  { name: 'Obrona Benoni', family: 'kid', sig: ['d4','Nf6','c4','c5','d5'], ext: ['e6','Nc3','exd5','cxd5','d6','e4','g6','Nf3','Bg7','h3','O-O','Bd3','a6','a4','Nbd7','O-O','Re8'] },
  { name: 'Obrona Benoni: Czeskie Benoni', family: 'kid', sig: ['d4','Nf6','c4','c5','d5','e5'], ext: ['Nc3','d6','e4','Be7','Nf3','O-O','Be2','Nbd7','O-O'] },
  { name: 'Gambit Benko', family: 'gambit', isGambit: true, sig: ['d4','Nf6','c4','c5','d5','b5'], ext: ['cxb5','a6','bxa6','Bxa6','Nc3','d6','e4','Bxf1','Kxf1','g6','Nf3','Bg7','g3','O-O','Kg2','Nbd7','Re1','Qa5','h3'] },
  { name: 'Kontrgambit Blumenfelda', family: 'gambit', isGambit: true, sig: ['d4','Nf6','c4','e6','Nf3','c5','d5','b5'], ext: ['dxe6','fxe6','cxb5','d5','g3','Bd6','Bg2','O-O','O-O','Bb7','Nc3','Nbd7','e4'] },
  { name: 'Obrona staroindyjska', family: 'kid', sig: ['d4','Nf6','c4','d6'], ext: ['Nc3','Nbd7','e4','e5','Nf3','Be7','Be2','O-O','O-O','c6'] },
  { name: 'Gambit budapeszteński', family: 'gambit', isGambit: true, sig: ['d4','Nf6','c4','e5'], ext: ['dxe5','Ng4','Bf4','Nc6','Nf3','Bb4+','Nbd2','Qe7','a3','Ngxe5','Nxe5','Nxe5','e3','Bxd2+','Qxd2','d6','Be2'] },
  { name: 'Gambit budapeszteński: Wariant Fajarowicza', family: 'gambit', isGambit: true, sig: ['d4','Nf6','c4','e5','dxe5','Ne4'], ext: ['Nf3','Bb4+','Nbd2','Nc6','a3','Nxd2','Bxd2','Bxd2+','Qxd2'] },
  { name: 'Obrona holenderska (Leningradzka)', family: 'dutch', sig: ['d4','f5'], ext: ['g3','Nf6','Bg2','g6','Nf3','Bg7','O-O','O-O','c4','d6','Nc3','Qe8','d5','Na6','Rb1','Bd7'] },
  { name: 'Obrona holenderska: Stonewall', family: 'dutch', sig: ['d4','f5','c4','Nf6','g3','e6','Bg2','d5'], ext: ['Nf3','c6','O-O','Bd6','b3','Qe7','Bb2','O-O','Ne5','Nbd7'] },
  { name: 'Obrona holenderska: Gambit Stauntona', family: 'gambit', isGambit: true, sig: ['d4','f5','e4'], ext: ['fxe4','Nc3','Nf6','Bg5','Nc6','d5','Ne5','Qd4','Nf7','Bxf6','exf6'] },
  { name: 'Gambit Englunda', family: 'gambit', isGambit: true, sig: ['d4','e5'], ext: ['dxe5','Nc6','Nf3','Qe7','Bf4','Qb4+','Bd2','Qxb2','Nc3','Bb4','Rb1','Qa3','Rb3','Qa5','a3','Bxc3','Bxc3','Qc5','e3'] },
  { name: 'Partia angielska: Odwrócona Sycylijska', family: 'english', sig: ['c4','e5'], ext: ['Nc3','Nf6','Nf3','Nc6','g3','d5','cxd5','Nxd5','Bg2','Nb6','O-O','Be7','d3','O-O','Be3','Be6','Ne4','f6','Rc1','Nd4','Bxd4','exd4','Nc5'] },
  { name: 'Partia angielska: Wariant Bremy', family: 'english', sig: ['c4','e5','Nc3','Nf6','g3'], ext: ['d5','cxd5','Nxd5','Bg2','Nb6','Nf3','Nc6','O-O','Be7','a3','O-O','b4'] },
  { name: 'Partia angielska: System Botwinnika', family: 'english', sig: ['c4','e5','Nc3','Nc6','g3','g6','Bg2','Bg7','d3'], ext: ['d6','e4','f5','Nge2','Nf6','O-O','O-O','Nd5','Ne7'] },
  { name: 'Partia angielska: Wariant symetryczny', family: 'english', sig: ['c4','c5'], ext: ['Nc3','Nc6','g3','g6','Bg2','Bg7','Nf3','Nf6','O-O','O-O','d4','cxd4','Nxd4','Nxd4','Qxd4','d6'] },
  { name: 'Partia angielska: Obrona anglo-skandynawska', family: 'english', sig: ['c4','d5'], ext: ['cxd5','Qxd5','Nc3','Qa5','Nf3','Nf6','d4','c6'] },
  { name: 'Partia angielska: Obrona anglo-słowiańska', family: 'english', sig: ['c4','c6'], ext: ['Nf3','d5','e3','Nf6','Nc3','e6','b3','Nbd7','Bb2','Bd6'] },
  { name: 'Debiut Rétiego', family: 'reti', sig: ['Nf3','d5','c4'], ext: ['d4','g3','Nc6','Bg2','e5','d3','Nf6','O-O','Be7','e3','O-O','exd4','exd4'] },
  { name: 'Debiut Rétiego: Gambit Rétiego', family: 'gambit', isGambit: true, sig: ['Nf3','d5','c4','dxc4'], ext: ['e3','Nf6','Bxc4','e6','O-O','c5','Qe2','Nc6','Rd1','a6','d4'] },
  { name: 'Gambit Tennisona', family: 'gambit', isGambit: true, sig: ['Nf3','d5','e4'], ext: ['dxe4','Ng5','Nf6','d3','exd3','Bxd3','h6','Nxf7','Kxf7','Bg6+','Kxg6','Qxd8'] },
  { name: 'Atak królewsko-indyjski (KIA)', family: 'reti', sig: ['Nf3','d5','g3'], ext: ['Nf6','Bg2','e6','O-O','Be7','d3','O-O','Nbd2','c5','e4','Nc6','Re1'] },
  { name: 'Debiut Birda', family: 'dutch', sig: ['f4','d5'], ext: ['Nf3','Nf6','e3','g6','Be2','Bg7','O-O','O-O','d3','c5'] },
  { name: 'Debiut Birda: Gambit Froma', family: 'gambit', isGambit: true, sig: ['f4','e5'], ext: ['fxe5','d6','exd6','Bxd6','Nf3','g5','d4','g4','Ne5','Bxe5','dxe5','Qxd1+','Kxd1'] },
  { name: 'Debiut Nimzowitscha-Larsena', family: 'reti', sig: ['b3','e5'], ext: ['Bb2','Nc6','e3','Nf6','Bb5','Bd6','Na3','Na5','Be2','O-O'] },
  { name: 'Debiut polski (Orangutan)', family: 'flank', isGambit: true, sig: ['b4','e5'], ext: ['Bb2','Bxb4','Bxe5','Nf6','Nf3','O-O','e3','d5','c4'] }
];

const PRESETS = {
  opera: `[Event "Opera Game"]
[Site "Paris FRA"]
[Date "1858.11.02"]
[White "Paul Morphy"]
[Black "Duke Karl / Count Isouard"]
[WhiteElo "2600"]
[BlackElo "1750"]
[TimeControl "600"]
[Result "1-0"]

1. e4 {[%clk 0:09:58]} e5 {[%clk 0:09:57]} 2. Nf3 {[%clk 0:09:54]} d6 {[%clk 0:09:49]} 3. d4 {[%clk 0:09:48]} Bg4 {[%clk 0:09:38]} 4. dxe5 {[%clk 0:09:42]} Bxf3 {[%clk 0:09:26]} 5. Qxf3 {[%clk 0:09:39]} dxe5 {[%clk 0:09:21]} 6. Bc4 {[%clk 0:09:31]} Nf6 {[%clk 0:09:08]} 7. Qb3 {[%clk 0:09:19]} Qe7 {[%clk 0:08:42]} 8. Nc3 {[%clk 0:09:05]} c6 {[%clk 0:08:20]} 9. Bg5 {[%clk 0:08:52]} b5 {[%clk 0:07:55]} 10. Nxb5 {[%clk 0:08:25]} cxb5 {[%clk 0:07:40]} 11. Bxb5+ {[%clk 0:08:21]} Nbd7 {[%clk 0:07:22]} 12. O-O-O {[%clk 0:08:11]} Rd8 {[%clk 0:06:58]} 13. Rxd7 {[%clk 0:07:50]} Rxd7 {[%clk 0:06:48]} 14. Rd1 {[%clk 0:07:45]} Qe6 {[%clk 0:06:15]} 15. Bxd7+ {[%clk 0:07:32]} Nxd7 {[%clk 0:06:09]} 16. Qb8+ {[%clk 0:07:19]} Nxb8 {[%clk 0:06:04]} 17. Rd8# {[%clk 0:07:17]} 1-0`,

  tal: `[Event "Amsterdam Interzonal"]
[Site "Amsterdam NED"]
[Date "1964.06.03"]
[White "Mikhail Tal"]
[Black "Georgi Tringov"]
[WhiteElo "2700"]
[BlackElo "2490"]
[TimeControl "600"]
[Result "1-0"]

1. e4 {[%clk 0:09:59]} g6 {[%clk 0:09:56]} 2. d4 {[%clk 0:09:55]} Bg7 {[%clk 0:09:52]} 3. Nc3 {[%clk 0:09:49]} d6 {[%clk 0:09:45]} 4. Nf3 {[%clk 0:09:44]} c6 {[%clk 0:09:36]} 5. Bg5 {[%clk 0:09:33]} Qb6 {[%clk 0:09:14]} 6. Qd2 {[%clk 0:09:12]} Qxb2 {[%clk 0:08:50]} 7. Rb1 {[%clk 0:09:05]} Qa3 {[%clk 0:08:40]} 8. Bc4 {[%clk 0:08:52]} Qa5 {[%clk 0:08:15]} 9. O-O {[%clk 0:08:41]} e6 {[%clk 0:07:50]} 10. Rfe1 {[%clk 0:08:25]} a6 {[%clk 0:07:22]} 11. Bf4 {[%clk 0:08:04]} e5 {[%clk 0:06:54]} 12. dxe5 {[%clk 0:07:52]} dxe5 {[%clk 0:06:48]} 13. Qd6 {[%clk 0:07:15]} Qxc3 {[%clk 0:06:12]} 14. Red1 {[%clk 0:07:02]} Nd7 {[%clk 0:05:38]} 15. Bxf7+ {[%clk 0:06:39]} Kxf7 {[%clk 0:05:25]} 16. Ng5+ {[%clk 0:06:34]} Ke8 {[%clk 0:05:14]} 17. Qe6+ {[%clk 0:06:28]} Ne7 {[%clk 0:05:03]} 18. Qf7+ {[%clk 0:06:25]} Kd8 {[%clk 0:04:59]} 19. Ne6# {[%clk 0:06:23]} 1-0`,

  fried_liver: `[Event "Klasyk Smażonej Wątróbki"]
[Site "Chess.com"]
[Date "2026.05.12"]
[White "Atakujący"]
[Black "Obrońca"]
[WhiteElo "1450"]
[BlackElo "1420"]
[TimeControl "300"]
[Result "1-0"]

1. e4 {[%clk 0:04:58]} e5 {[%clk 0:04:57]} 2. Nf3 {[%clk 0:04:55]} Nc6 {[%clk 0:04:54]} 3. Bc4 {[%clk 0:04:52]} Nf6 {[%clk 0:04:50]} 4. Ng5 {[%clk 0:04:47]} d5 {[%clk 0:04:44]} 5. exd5 {[%clk 0:04:41]} Nxd5 {[%clk 0:04:36]} 6. Nxf7 {[%clk 0:04:31]} Kxf7 {[%clk 0:04:28]} 7. Qf3+ {[%clk 0:04:26]} Ke6 {[%clk 0:04:12]} 8. Nc3 {[%clk 0:04:18]} Nce7 {[%clk 0:03:54]} 9. d4 {[%clk 0:04:01]} c6 {[%clk 0:03:32]} 10. O-O {[%clk 0:03:49]} exd4 {[%clk 0:03:04]} 11. Re1+ {[%clk 0:03:38]} Kd6 {[%clk 0:02:41]} 12. Bf4+ {[%clk 0:03:20]} Nxf4 {[%clk 0:02:26]} 13. Qxf4+ {[%clk 0:03:16]} Kd7 {[%clk 0:02:14]} 14. Qxd4+ {[%clk 0:03:08]} Kc7 {[%clk 0:02:02]} 15. Qe5+ {[%clk 0:02:55]} Qd6 {[%clk 0:01:44]} 16. Nb5+ {[%clk 0:02:41]} cxb5 {[%clk 0:01:36]} 17. Qxd6+ {[%clk 0:02:38]} Kxd6 {[%clk 0:01:34]} 18. Rad1+ {[%clk 0:02:32]} Kc7 {[%clk 0:01:22]} 19. Bxb5 {[%clk 0:02:25]} 1-0`,

  immortal: `[Event "Immortal Game"]
[Site "London ENG"]
[Date "1851.06.21"]
[White "Adolf Anderssen"]
[Black "Lionel Kieseritzky"]
[WhiteElo "2550"]
[BlackElo "2400"]
[TimeControl "600"]
[Result "1-0"]

1. e4 {[%clk 0:09:58]} e5 {[%clk 0:09:56]} 2. f4 {[%clk 0:09:51]} exf4 {[%clk 0:09:47]} 3. Bc4 {[%clk 0:09:44]} Qh4+ {[%clk 0:09:38]} 4. Kf1 {[%clk 0:09:41]} b5 {[%clk 0:09:20]} 5. Bxb5 {[%clk 0:09:32]} Nf6 {[%clk 0:09:11]} 6. Nf3 {[%clk 0:09:24]} Qh6 {[%clk 0:08:55]} 7. d3 {[%clk 0:09:14]} Nh5 {[%clk 0:08:40]} 8. Nh4 {[%clk 0:08:59]} Qg5 {[%clk 0:08:25]} 9. Nf5 {[%clk 0:08:48]} c6 {[%clk 0:08:12]} 10. g4 {[%clk 0:08:30]} Nf6 {[%clk 0:07:54]} 11. Rg1 {[%clk 0:08:11]} cxb5 {[%clk 0:07:38]} 12. h4 {[%clk 0:08:02]} Qg6 {[%clk 0:07:20]} 13. h5 {[%clk 0:07:55]} Qg5 {[%clk 0:07:12]} 14. Qf3 {[%clk 0:07:40]} Ng8 {[%clk 0:06:48]} 15. Bxf4 {[%clk 0:07:28]} Qf6 {[%clk 0:06:32]} 16. Nc3 {[%clk 0:07:15]} Bc5 {[%clk 0:06:12]} 17. Nd5 {[%clk 0:06:58]} Qxb2 {[%clk 0:05:50]} 18. Bd6 {[%clk 0:06:21]} Bxg1 {[%clk 0:05:32]} 19. e5 {[%clk 0:06:04]} Qxa1+ {[%clk 0:05:19]} 20. Ke2 {[%clk 0:05:59]} Na6 {[%clk 0:04:48]} 21. Nxg7+ {[%clk 0:05:45]} Kd8 {[%clk 0:04:41]} 22. Qf6+ {[%clk 0:05:32]} Nxf6 {[%clk 0:04:36]} 23. Be7# {[%clk 0:05:30]} 1-0`
};

let OPENING_FEN_INDEX = null;

function normalizeFenKey(fen) {
  return String(fen || '').split(' ').slice(0, 3).join(' ');
}

function getOpeningFenIndex() {
  if (OPENING_FEN_INDEX) return OPENING_FEN_INDEX;
  OPENING_FEN_INDEX = new Map();

  for (const h of OPENING_HINTS) {
    const g = new Chess();
    let ok = true;
    for (const san of h.moves) {
      if (!g.move(san, { sloppy: true })) { ok = false; break; }
    }
    if (!ok) continue;
    const key = normalizeFenKey(g.fen());
    if (!OPENING_FEN_INDEX.has(key)) {
      OPENING_FEN_INDEX.set(key, { name: h.name, family: h.family, isExactBook: true, isHint: true, isGambit: false, priority: h.moves.length * 2 });
    }
  }

  for (const ob of OPENING_BOOK) {
    const g = new Chess();
    const isGambit = Boolean(ob.isGambit || ob.family === 'gambit');
    let ok = true;
    for (let i = 0; i < ob.sig.length; i++) {
      if (!g.move(ob.sig[i], { sloppy: true })) { ok = false; break; }
      const key = normalizeFenKey(g.fen());
      if (i === ob.sig.length - 1) {
        const prio = ob.sig.length * 10 + 5;
        const prev = OPENING_FEN_INDEX.get(key);
        if (!prev || prio > prev.priority) {
          OPENING_FEN_INDEX.set(key, { name: ob.name, family: ob.family, isExactBook: true, isHint: false, isGambit, priority: prio });
        }
      } else if (i >= 1) {
        const prio = (i + 1) * 3;
        const prev = OPENING_FEN_INDEX.get(key);
        if (!prev || (prev.isHint && prio > prev.priority)) {
          OPENING_FEN_INDEX.set(key, { name: ob.name, family: ob.family, isExactBook: true, isHint: true, isGambit: false, priority: prio });
        }
      }
    }
    if (!ok) continue;
    for (let j = 0; j < (ob.ext || []).length; j++) {
      if (!g.move(ob.ext[j], { sloppy: true })) break;
      const key = normalizeFenKey(g.fen());
      const prio = ob.sig.length * 10 + (j + 1) * 3 + 5;
      const prev = OPENING_FEN_INDEX.get(key);
      if (!prev || prio > prev.priority) {
        OPENING_FEN_INDEX.set(key, { name: ob.name, family: ob.family, isExactBook: true, isHint: false, isGambit, priority: prio });
      }
    }
  }

  return OPENING_FEN_INDEX;
}

function matchOpeningSequence(sanHistory, currentFen = null) {
  let bestFull = null, bestScore = -1;
  for (const ob of OPENING_BOOK) {
    if (sanHistory.length < ob.sig.length) continue;
    let sigOk = true;
    for (let i = 0; i < ob.sig.length; i++) if (sanHistory[i] !== ob.sig[i]) { sigOk = false; break; }
    if (!sigOk) continue;
    const fullLine = ob.sig.concat(ob.ext || []);
    let matchedExt = 0, withinLine = sanHistory.length <= fullLine.length;
    if (withinLine) {
      for (let i = ob.sig.length; i < sanHistory.length; i++) {
        if (sanHistory[i] === fullLine[i]) matchedExt++;
        else { withinLine = false; break; }
      }
    }
    const score = ob.sig.length * 10 + (withinLine ? matchedExt * 3 + 5 : 0);
    if (score > bestScore) {
      bestScore = score;
      bestFull = {
        name: ob.name,
        family: ob.family,
        isExactBook: withinLine,
        isHint: false,
        isGambit: Boolean(ob.isGambit || ob.family === 'gambit')
      };
    }
  }

  if (currentFen) {
    const idx = getOpeningFenIndex();
    const fenMatch = idx.get(normalizeFenKey(currentFen));
    if (fenMatch) {
      if (!bestFull || (!bestFull.isExactBook && fenMatch.isExactBook && !fenMatch.isHint)) {
        return {
          name: fenMatch.name,
          family: fenMatch.family,
          isExactBook: fenMatch.isExactBook,
          isHint: fenMatch.isHint,
          isGambit: Boolean(fenMatch.isGambit)
        };
      }
    }
  }

  if (bestFull) return bestFull;

  if (sanHistory.length <= 4) {
    for (const h of OPENING_HINTS) {
      if (h.moves.length === sanHistory.length && h.moves.every((m, i) => m === sanHistory[i])) {
        return { name: h.name, family: h.family, isExactBook: true, isHint: true, isGambit: false };
      }
    }
  }
  return null;
}