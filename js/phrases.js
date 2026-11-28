const COACH_PHRASES = {
  doubleCheck: [
    {
      match: () => 12,
      text: (c) => c.isMe
        ? `Zabójczy ${c.doubleCheckKw}! Dwie figury szachują króla naraz — rywal nie może się zasłonić ani zbić, musi uciekać królem.`
        : `Uwaga, ${c.doubleCheckKw} rywala! Dwie figury dają szacha naraz — jedyną obroną jest ucieczka królem.`
    }
  ],
  discoveredBattery: [
    {
      match: () => 12,
      text: (c) => c.isMe
        ? `Sprytna ${c.batteryKw}! Ustawiasz ${c.pieceAcc} za ${c.batteryBlockerIns} na jednej linii z ${c.batteryTargetIns} — grozisz teraz niszczycielskim biciem lub szachem z odkrycia.`
        : `Groźna ${c.batteryKw} przeciwnika! Stawia ${c.pieceAcc} za ${c.batteryBlockerIns} na linii z ${c.batteryTargetIns} i szykuje bicie z odkrycia.`
    }
  ],
  overloadedDefender: [
    {
      match: () => 11,
      text: (c) => c.isMe
        ? `Wykorzystujesz ${c.overloadKw}! ${c.overloadDefenderNom} na ${c.overloadDefenderSq} musi pilnować dwóch rzeczy naraz i nie da rady obronić obu.`
        : `Rywal trafia w ${c.overloadKw} — ${c.overloadDefenderNom} na ${c.overloadDefenderSq} nie obroni jednocześnie dwóch celów.`
    }
  ],
  deflection: [
    {
      match: () => 11,
      text: (c) => c.isMe
        ? `Klasyczne ${c.deflectionKw}! Zmuszasz ${c.deflectTargetAcc} do zejścia z linii obrony i otwierasz drogę do decydującego ciosu.`
        : `Przeciwnik zagrał ${c.deflectionKw} — próbuje odciągnąć ${c.deflectTargetAcc} od obrony kluczowego punktu.`
    }
  ],
  decoy: [
    {
      match: () => 11,
      text: (c) => c.isMe
        ? `Przebiegłe ${c.decoyKw}! Wciągasz przeciwnika na wrażliwe pole ${c.to}, gdzie od razu wpada pod taktyczny ogień.`
        : `Uwaga na ${c.decoyKw} rywala — próbuje zwabić Twoją figurę na pole ${c.to} prosto pod kontrę.`
    }
  ],
  zwischenzug: [
    {
      match: () => 11,
      text: (c) => c.isMe
        ? `Zimna krew — ${c.zwischenzugKw}! Zamiast automatycznego odbicia wtrącasz groźniejszy ruch ${c.san} z tempem i rozbijasz plany rywala.`
        : `Sprytny ${c.zwischenzugKw} przeciwnika! Zamiast od razu odbić, wtrąca silny ruch ${c.san} i przejmuje tempo.`
    }
  ],
  doubledRooks: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `Potężne ${c.doubledRooksKw} na kolumnie ${c.to[0]}! Dwie wieże na jednej linii tworzą taran, który trudno powstrzymać.`
        : `Przeciwnik ustawia ${c.doubledRooksKw} na kolumnie ${c.to[0]} — przejmuje pełną kontrolę nad tą linią.`
    }
  ],
  queenBishopBattery: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `Groźna ${c.qbBatteryKw}! Hetman z gońcem celują wzdłuż jednej przekątnej prosto w obóz przeciwnika.`
        : `Uwaga — przeciwnik zbudował ${c.qbBatteryKw} wzdłuż przekątnej i szykuje uderzenie.`
    }
  ],
  pawnBreak: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `W punkt! ${c.pawnBreakKw} ruchem ${c.san} podważa łańcuch pionów przeciwnika i otwiera linie dla Twoich figur.`
        : `Przeciwnik robi ${c.pawnBreakKw} ruchem ${c.san}, żeby skruszyć Twoją strukturę pionową.`
    }
  ],
  weakSquares: [
    {
      match: () => 9,
      text: (c) => c.isMe
        ? `Świetna ${c.weakSqKw}! Wbijasz ${c.pieceAcc} w dziurę na ${c.to}, której piony przeciwnika nie mogą już zaatakować.`
        : `Przeciwnik wykorzystuje słabe pola i wciska ${c.pieceAcc} na dziurę ${c.to} w Twoim obozie.`
    }
  ],
  structureDamage: [
    {
      match: () => 9,
      text: (c) => c.isMe
        ? `Sprytne ${c.structDmgKw}! Zbijasz na ${c.to} i zostawiasz rywalowi zdublowane, słabe piony na resztę partii.`
        : `Przeciwnik wymienia na ${c.to} i psuje Twoją strukturę pionową.`
    }
  ],
  kingOpposition: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `Podręcznikowa ${c.oppositionKw}! Stajesz królem na ${c.to} dokładnie naprzeciw króla rywala, odbierając mu przejście.`
        : `Przeciwnik łapie ${c.oppositionKw} ruchem na ${c.to} — w końcówce pionowej to ogromny atut.`
    }
  ],
  blockade: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `Idealna ${c.blockadeKw}! Stawiasz ${c.pieceAcc} na ${c.to} prosto przed wolnym pionem rywala i zamrażasz jego marsz.`
        : `Przeciwnik stawia ${c.blockadeKw} na ${c.to} — jego ${c.pieceNom} zatrzymał marsz Twojego wolnego piona.`
    }
  ],
  kingAttackStorm: [
    {
      match: () => 10,
      text: (c) => c.isMe
        ? `Rozpędzasz ${c.stormKw}! Kolejna figura włącza się na ${c.to}, zagęszczając ogień wokół króla przeciwnika.`
        : `Uwaga — przeciwnik podciąga kolejne siły na ${c.to} i zaczyna ${c.stormKw}!`
    }
  ],
  luft: [
    {
      match: () => 9,
      text: (c) => c.isMe
        ? `Mądre ${c.luftKw}! Ruch pionem na ${c.to} daje królowi pole ucieczki i na stałe wyklucza mata na ostatniej linii.`
        : `Przeciwnik robi ${c.luftKw} ruchem ${c.san}, zabezpieczając króla przed matem na ostatniej linii.`
    }
  ],
  counterRefute: [
    {
      match: (c) => c.counterRefute && c.counterRefute.type === 'fork' ? 14 : 0,
      text: (c) => c.isMe
        ? `Świetna kontra! Ruchem ${c.counterKw} niszczysz widełki przeciwnika i odbierasz mu cały impet.`
        : `Przeciwnik świetnie skontrował — ruchem ${c.counterKw} rozbroił Twoje widełki i wybronił pozycję.`
    },
    {
      match: (c) => c.counterRefute && c.counterRefute.type === 'spaghetti' ? 13 : 0,
      text: (c) => c.isMe
        ? `Zimna krew! Ruch ${c.counterKw} idealnie rozplątuje szachowe spaghetti rywala i obraca pozycję na Twoją korzyść.`
        : `Rywal zachował zimną krew — ruchem ${c.counterKw} rozplątał spaghetti i wygasił Twój atak.`
    },
    {
      match: (c) => c.counterRefute && c.counterRefute.type === 'pin' ? 12 : 0,
      text: (c) => c.isMe
        ? `Dobrze rozbite! Ruchem ${c.counterKw} zrywasz związanie i psujesz plany przeciwnika.`
        : `Przeciwnik mądrze zareagował — ruchem ${c.counterKw} rozbił Twoje związanie.`
    },
    {
      match: (c) => c.counterRefute && c.counterRefute.type === 'mate' ? 12 : 0,
      text: (c) => c.isMe
        ? `Kapitalna obrona! Ruch ${c.counterKw} w porę gasi groźbę mata i niszczy atak przeciwnika.`
        : `Rywal wyczuł niebezpieczeństwo — ruchem ${c.counterKw} w ostatniej chwili zgasił groźbę mata.`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Celna kontra! Ruchem ${c.counterKw} psujesz plany przeciwnika i przejmujesz kontrolę nad planszą.`
        : `Dobra riposta rywala — ruchem ${c.counterKw} rozbija Twój pomysł i stabilizuje pozycję.`
    }
  ],
  forced: [
    {
      match: (c) => c.wasInCheck && c.moveObj.piece === 'k' && !c.moveObj.captured ? 12 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw} — Twój król stoi pod szachem i ma tylko jedno wolne pole ucieczki na ${c.to}.`
        : `Ruch ${c.forcedKw} — król przeciwnika stoi pod szachem i ma tylko jedno wolne pole ucieczki na ${c.to}.`
    },
    {
      match: (c) => c.wasInCheck && c.moveObj.piece === 'k' && c.moveObj.captured ? 12 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw}! Twój król musi sam zdjąć ${c.checkingCapAcc} na ${c.to}, bo wszystkie inne pola są odcięte.`
        : `Ruch ${c.forcedKw}! Król rywala musi sam zbić ${c.checkingCapAcc} na ${c.to} — nie miał innego wyjścia.`
    },
    {
      match: (c) => c.wasInCheck && c.moveObj.captured ? 11 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw}! Zbicie ${c.capAcc} na ${c.to} ${c.pieceIns} to jedyny legalny sposób na zdjęcie szacha.`
        : `Ruch ${c.forcedKw}! Przeciwnik musiał zbić ${c.capAcc} na ${c.to} ${c.pieceIns}, bo to była jedyna obrona przed szachem.`
    },
    {
      match: (c) => c.wasInCheck && c.moveObj.piece === 'q' && !c.moveObj.captured ? 11 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw} — trzeba zasłonić króla hetmanem na ${c.to}, bo żadna inna figura nie przetnie linii szacha.`
        : `Ruch ${c.forcedKw} — przeciwnik musiał zasłonić króla hetmanem na ${c.to}, bo żadna inna figura nie zdążyła pomóc.`
    },
    {
      match: (c) => c.wasInCheck && c.moveObj.piece !== 'k' && !c.moveObj.captured ? 10 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw} — zasłonięcie króla ${c.pieceIns} na polu ${c.to} było jedyną legalną obroną przed szachem.`
        : `Ruch ${c.forcedKw} — rywal mógł się wybronić przed szachem wyłącznie zasłoną ${c.pieceIns} na ${c.to}.`
    },
    {
      match: (c) => !c.wasInCheck && c.isEndgame ? 9 : 0,
      text: (c) => c.isMe
        ? `Zugzwangowy, ${c.forcedKw} ruch w końcówce — musisz ${c.playedNat}, bo reszta pól jest odcięta.`
        : `Przeciwnik ma tu ${c.forcedKw} ruch w końcówce — musiał ${c.playedNat}, bez żadnej alternatywy.`
    },
    {
      match: (c) => !c.wasInCheck && c.legalCount === 1 ? 8 : 0,
      text: (c) => c.isMe
        ? `Ruch ${c.forcedKw} — w tej pozycji nie masz żadnego innego legalnego ruchu, musisz ${c.playedNat}.`
        : `Ruch ${c.forcedKw} — rywal nie miał tu żadnego wyboru na szachownicy, musiał ${c.playedNat}.`
    },
    {
      match: () => 1,
      text: (c) => `Zero pola manewru — ${c.forcedKw} ruch ${c.san}, jedyny legalny w całej pozycji.`
    }
  ],
  book: [
    {
      match: (c) => c.isGambitBook ? 13 : 0,
      text: (c) => c.isMe
        ? `Ostra linia gambitowa (${c.openingName})! ${c.san} świadomie wchodzi w ryzykowną teorię — oddajesz materiał za tempo, inicjatywę i pułapki.`
        : `Rywal wchodzi w ostry gambit (${c.openingName}) ruchem ${c.san} — uważaj na pułapki taktyczne i szybki atak!`
    },
    {
      match: (c) => c.isCastle ? 11 : 0,
      text: (c) => c.isMe
        ? `Książkowa roszada (${c.openingName}) — zabezpieczasz króla i łączysz wieże zgodnie z główną teorią.`
        : `Książkowa roszada rywala (${c.openingName}) — chowa króla i płynnie łączy wieże.`
    },
    {
      match: (c) => c.moveObj.captured && ['d4','d5','e4','e5'].includes(c.to) ? 10 : 0,
      text: (c) => c.isMe
        ? `Teoretyczne otwarcie środka (${c.openingName}): zbijasz ${c.capAcc} na ${c.to} i wyznaczasz strukturę gry.`
        : `Przeciwnik otwiera centrum książkowym biciem na ${c.to} (${c.openingName}).`
    },
    {
      match: (c) => c.moveObj.captured ? 9 : 0,
      text: (c) => c.isMe
        ? `Sprawdzone bicie książkowe w wariancie ${c.openingName} — zdejmujesz ${c.capAcc} na ${c.to} bez straty równowagi.`
        : `Teoretyczna wymiana przeciwnika na ${c.to} w ramach ${c.openingName}.`
    },
    {
      match: (c) => c.m.motifs.includes('fianchetto') ? 9 : 0,
      text: (c) => c.isMe
        ? `Klasyczne fianchetto w ${c.openingName} — goniec na ${c.to} bierze pod kontrolę całą przekątną.`
        : `Książkowe fianchetto rywala na ${c.to} (${c.openingName}) — mocny goniec na długiej przekątnej.`
    },
    {
      match: (c) => c.isCenter && c.moveObj.piece === 'p' ? 8 : 0,
      text: (c) => c.isMe
        ? `Podręcznikowa walka o centrum (${c.openingName}) — pion na ${c.to} zabiera przestrzeń i otwiera drogi figurom.`
        : `Przeciwnik zgodnie z teorią (${c.openingName}) zajmuje środek pionem na ${c.to}.`
    },
    {
      match: (c) => c.isDevelop ? 7 : 0,
      text: (c) => c.isMe
        ? `Naturalny rozwój książkowy (${c.openingName}) — wyprowadzasz ${c.pieceAcc} na ${c.to} bez straty tempa.`
        : `Solidny ruch debiutowy rywala (${c.openingName}) — rozwija ${c.pieceAcc} na ${c.to}.`
    },
    {
      match: () => 2,
      text: (c) => `Czysta teoria (${c.openingName}) — ${c.san} buduje zdrową bazę pod grę środkową.`
    },
    {
      match: () => 2,
      text: (c) => `Znam tę linię! ${c.san} należy do sprawdzonej księgi debiutów (${c.openingName}).`
    }
  ],
  brilliant: [
    {
      match: () => 10,
      text: (c) => c.brilliantFullHtml
    }
  ],
  great: [
    {
      match: () => 10,
      text: (c) => c.greatFullHtml
    }
  ],
  best: [
    {
      match: (c) => c.moveObj.flags.includes('k') ? 12 : 0,
      text: (c) => c.isMe
        ? `Najlepszy ruch! Krótka roszada chowa króla w bezpiecznej twierdzy i błyskawicznie włącza wieżę do gry.`
        : `Najlepszy ruch rywala — krótka roszada zabezpiecza jego króla i aktywizuje wieżę.`
    },
    {
      match: (c) => c.moveObj.flags.includes('q') ? 12 : 0,
      text: (c) => c.isMe
        ? `Najlepszy ruch! Długa roszada zabezpiecza króla i od razu stawia wieżę na centralnej kolumnie d.`
        : `Mocna długa roszada przeciwnika — chowa króla i od razu rzuca wieżę na linię d.`
    },
    {
      match: (c) => c.isPromotion ? 12 : 0,
      text: (c) => c.isMe
        ? `Najlepszy ruch! Promocja na ${c.to} daje potężną przewagę siły na szachownicy.`
        : `Przeciwnik promuje piona na ${c.to} i zyskuje potężną siłę ognia.`
    },
    {
      match: (c) => c.m.motifs.includes('saved_piece') ? 11 : 0,
      text: (c) => c.isMe
        ? `Świetna czujność! Wycofujesz ${c.threatenedPieceAcc} na bezpieczne pole ${c.to} dokładnie tak, jak chciał Stockfish.`
        : `Rywal nie dał się złapać — wycofuje ${c.threatenedPieceAcc} na bezpieczne pole ${c.to}.`
    },
    {
      match: (c) => c.isCheck ? 9 : 0,
      text: (c) => c.isMe
        ? `Pierwszy wybór silnika! Dajesz szacha ${c.pieceIns} na ${c.to}, zyskujesz tempo i zmuszasz rywala do obrony.`
        : `Najlepszy szach przeciwnika ${c.pieceIns} na ${c.to} — przejmuje tempo i zmusza Cię do reakcji.`
    },
    {
      match: (c) => c.moveObj.captured ? 8 : 0,
      text: (c) => c.isMe
        ? `Najdokładniejsze bicie! Zdejmujesz ${c.capAcc} na ${c.to} ${c.pieceIns} w idealnym momencie.`
        : `Dokładne bicie przeciwnika — zdejmuje ${c.capAcc} na ${c.to} ${c.pieceIns} w najlepszej chwili.`
    },
    {
      match: (c) => c.isDevelop ? 7 : 0,
      text: (c) => c.isMe
        ? `Najlepszy ruch rozwojowy — wyprowadzasz ${c.pieceAcc} na aktywne pole ${c.to} i wzmacniasz środek.`
        : `Najlepszy ruch rozwojowy rywala — wprowadza ${c.pieceAcc} na mocne pole ${c.to}.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Dokładnie pierwsza linia silnika — ${c.played2nd} i utrzymujesz najlepszą koordynację figur.`
        : `Przeciwnik zagrał pierwszy wybór Stockfisha — ${c.played3rd} i trzyma pełną kontrolę.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Bez zarzutu! ${c.playedPraise}`
        : `Bez zarzutu ze strony rywala — ${c.playedPraise}`
    }
  ],
  excellent: [
    {
      match: (c) => c.altNote ? 10 : 0,
      text: (c) => `${c.isMe ? 'Doskonały ruch!' : 'Bardzo mocny ruch przeciwnika!'} ${c.playedPraise}${c.altNote}`
    },
    {
      match: (c) => c.isCastle ? 9 : 0,
      text: (c) => c.isMe
        ? `Doskonała roszada! Król wchodzi w bezpieczne miejsce, a wieże są gotowe do walki.`
        : `Bardzo dobra roszada przeciwnika — chowa króla i szybko aktywizuje wieże.`
    },
    {
      match: (c) => c.isEndgame ? 8 : 0,
      text: (c) => c.isMe
        ? `Bardzo dokładna technika w końcówce — ${c.played2nd} i pewnie pilnujesz kluczowych pól.`
        : `Dokładny ruch rywala w końcówce — ${c.played3rd} i utrzymuje pełny porządek.`
    },
    {
      match: () => 2,
      text: (c) => `${c.isMe ? 'Doskonały ruch!' : 'Doskonały ruch przeciwnika!'} ${c.playedPraise}`
    }
  ],
  good: [
    {
      match: (c) => c.altNote ? 10 : 0,
      text: (c) => `${c.isMe ? 'Dobry ruch!' : 'Solidny ruch rywala!'} ${c.playedPraise}${c.altNote}`
    },
    {
      match: (c) => c.isDevelop ? 8 : 0,
      text: (c) => c.isMe
        ? `Zdrowy ruch rozwojowy — ${c.pieceNom} wchodzi do gry na ${c.to} i poprawia ustawienie Twoich figur.`
        : `Zdrowy rozwój przeciwnika — wprowadza ${c.pieceAcc} do gry na ${c.to}.`
    },
    {
      match: (c) => c.moveObj.captured ? 7 : 0,
      text: (c) => c.isMe
        ? `Rozsądna wymiana na ${c.to} — zdejmujesz ${c.capAcc} i utrzymujesz stabilną pozycję.`
        : `Rozsądna wymiana rywala na ${c.to} — zdejmuje ${c.capAcc} i stabilizuje pozycję.`
    },
    {
      match: () => 2,
      text: (c) => `${c.isMe ? 'Dobry, praktyczny ruch!' : 'Poprawny ruch przeciwnika!'} ${c.playedPraise}`
    }
  ],
  earlyQueen: [
    {
      match: (c) => c.cls === 'inaccuracy' || c.cls === 'mistake' ? 11 : 0,
      text: (c) => c.isMe
        ? `Za szybki rajd hetmanem na ${c.to} — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Rywal za wcześnie wyjechał hetmanem na ${c.to} — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Szybkie wyprowadzenie hetmana na ${c.to}. Pilnuj, żeby lekkie figury rywala nie zaczęły go gonić.`
        : `Przeciwnik wcześnie wyciągnął hetmana na ${c.to} — szukaj okazji, żeby go atakować podczas rozwoju.`
    }
  ],
  knightRim: [
    {
      match: (c) => c.cls === 'inaccuracy' || c.cls === 'mistake' ? 11 : 0,
      text: (c) => c.isMe
        ? `Skoczek na bandzie (${c.to}) ma mało pola do popisu — rywal może od razu ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Skoczek przeciwnika poszedł na bandę (${c.to}) — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Skoczek ląduje na krawędzi szachownicy (${c.to}) — miej plan, jak szybko wrócić nim bliżej środka.`
        : `Rywal odstawia skoczka na krawędź planszy (${c.to}), gdzie kontroluje mniej pól.`
    }
  ],
  fianchetto: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Ładne fianchetto gońca na ${c.to} — bierze pod kontrolę najdłuższą przekątną i chroni króla.`
        : `Przeciwnik ustawia fianchetto na ${c.to} — goniec będzie mocno pracował wzdłuż długiej przekątnej.`
    }
  ],
  outpost: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Świetna placówka! Twój skoczek na ${c.to} jest podparty pionem i ciężko będzie go stąd przepędzić.`
        : `Uwaga — przeciwnik postawił skoczka na mocnej placówce (${c.to}) podpartej pionem.`
    }
  ],
  openFileRook: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Książkowe wykorzystanie linii — Twoja wieża wchodzi na otwartą kolumnę ${c.to[0]}.`
        : `Przeciwnik dobrze ustawia wieżę na otwartej kolumnie ${c.to[0]}.`
    }
  ],
  savedPiece: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Dobra reakcja — wycofujesz ${c.threatenedPieceAcc} spod ataku na bezpieczne pole ${c.to}.`
        : `Przeciwnik zauważył groźbę i bezpiecznie wycofał ${c.threatenedPieceAcc} na ${c.to}.`
    }
  ],
  kingActivity: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `W końcówce król jest figurą bojową! Marsz na ${c.to} świetnie wspiera Twoje piony.`
        : `Przeciwnik aktywnie wprowadza króla do centrum końcówki na pole ${c.to}.`
    }
  ],
  inaccuracy: [
    {
      match: (c) => c.m.tempoLoss ? 12 : 0,
      text: (c) => c.isMe
        ? `Powtórny ruch ${c.pieceIns} trochę zwalnia grę — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Przeciwnik traci tempo, ruszając znów ${c.pieceIns} — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: (c) => c.m.motifs.includes('king_shield_weak') ? 11 : 0,
      text: (c) => c.isMe
        ? `Pion na ${c.to} lekko osłabia osłonę Twojego króla — rywal może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Rywal lekko osłabia osłonę własnego króla ruchem na ${c.to} — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: (c) => Boolean(c.badReason) ? 10 : 0,
      text: (c) => `${c.badReason}${c.moreBlock}`
    },
    {
      match: (c) => c.phase === 'opening' ? 8 : 0,
      text: (c) => c.isMe
        ? `Na starcie partii dało się tu zagrać dokładniej — po ${c.san} rywal może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Mały zgrzyt rywala na otwarciu — po ${c.san} możesz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: (c) => c.phase === 'opening' ? 8 : 0,
      text: (c) => c.isMe
        ? `Ten ruch lekko wyhamowuje start — przeciwnik może od razu ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Przeciwnik zagrał ciut za pasywnie w otwarciu — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: (c) => c.phase === 'endgame' ? 8 : 0,
      text: (c) => c.isMe
        ? `W końcówce liczy się każde tempo — po ${c.san} przeciwnik może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Lekkie potknięcie rywala w końcówce — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Tu trochę za miękko — po ${c.san} rywal może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Przeciwnik zagrał ciut za miękko — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Oddajesz tu kawałek inicjatywy — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Rywal oddaje tu kawałek inicjatywy — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Dało się docisnąć mocniej — po ${c.san} przeciwnik może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Przeciwnik nie docisnął maksymalnie — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    }
  ],
  miss: [
    {
      match: (c) => c.m.missedMateIn === 1 ? 14 : 0,
      text: (c) => c.isMe
        ? `Przeoczyłeś ${c.missedMateKw}! Zamiast ${c.san} mogłeś od razu ${c.bestKw} (${c.bestSan}) i zakończyć partię.`
        : `Uff! Przeciwnik przeoczył ${c.missedMateKw} — zamiast ${c.san} mógł od razu ${c.bestKw} (${c.bestSan})!`
    },
    {
      match: (c) => c.m.missedMateIn && c.m.missedMateIn > 1 ? 13 : 0,
      text: (c) => c.isMe
        ? `Umknął Ci ${c.missedMateKw}! Wygrywało natychmiastowe ${c.bestKw} (${c.bestSan}).${c.moreBlock}`
        : `Szczęście po Twojej stronie — przeciwnik przeoczył ${c.missedMateKw} zaczynającego się od ${c.bestKw} (${c.bestSan})!${c.moreBlock}`
    },
    {
      match: (c) => Boolean(c.m.missedFreePiece) ? 10 : 0,
      text: (c) => c.isMe
        ? `Przeoczyłeś ${c.fpFreeAcc} na ${c.fpSq}! Wystarczyło ${c.fpKw} (${c.fpSan}).${c.moreBlock}`
        : `Rywal nie zauważył ${c.fpMyAcc} na ${c.fpSq}! Mógł po prostu ${c.fpKw} (${c.fpSan}).${c.moreBlock}`
    },
    {
      match: (c) => Boolean(c.m.missedTactic) ? 9 : 0,
      text: (c) => c.isMe
        ? `Przeoczyłeś mocną taktykę (${c.missedTacticName})! Zamiast ${c.san} można było ${c.bestKw} (${c.bestSan}).${c.moreBlock}`
        : `Rywal nie wypatrzył taktyki (${c.missedTacticName}) — mógł ${c.bestKw} (${c.bestSan}).${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Uciekła świetna okazja — zamiast ${c.san} dużo mocniej działało ${c.bestKw} (${c.bestSan}).${c.moreBlock}`
        : `Przeciwnik wypuścił dużą okazję — zamiast ${c.san} mógł ${c.bestKw} (${c.bestSan}).${c.moreBlock}`
    }
  ],
  mistake: [
    {
      match: (c) => c.m.hangingSelf.length > 0 && !c.isEqualValueCapture ? 12 : 0,
      text: (c) => c.isMe
        ? `Uwaga — zostawiasz ${c.hangKw}, a rywal może ${c.hangPronAcc} od razu zbić ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
        : `Okazja! Przeciwnik zostawia ${c.hangKw} — możesz ${c.hangPronAcc} od razu zbić ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
    },
    {
      match: (c) => c.m.isSpaghetti ? 11 : 0,
      text: (c) => c.isMe
        ? `W tym ${c.spagKw} ${c.san} gubi wątek — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `W tym ${c.spagKw} przeciwnik się pogubił — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: (c) => c.m.motifs.includes('bad_trade') ? 10 : 0,
      text: (c) => c.isMe
        ? `Niekorzystna wymiana na ${c.to} — oddajesz ${c.moreValPieceAcc} za ${c.capAcc}.${c.moreBlock}`
        : `Przeciwnik poszedł w niekorzystną wymianę na ${c.to}, oddając ${c.pieceAcc} za ${c.capAcc}.${c.moreBlock}`
    },
    {
      match: (c) => Boolean(c.badReason) ? 9 : 0,
      text: (c) => `${c.badReason}${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Tu robi się niewygodnie — po ${c.san} przeciwnik może ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Błąd rywala! Po ${c.san} możesz od razu ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Kosztowne potknięcie — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Przeciwnik się potknął — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    }
  ],
  lostMateAllowed: [
    {
      match: (c) => c.mateAfterDist === 1 ? 10 : 0,
      text: (c) => c.isMe
        ? `Pozycja była już wcześniej przegrana bez ratunku, więc to nie poważny błąd — rywal może teraz dopiąć mata (${c.replyKw}).${c.moreBlock}`
        : `Przeciwnik i tak stał już bez szans — teraz możesz po prostu dopiąć mata (${c.replyKw}).${c.moreBlock}`
    },
    {
      match: (c) => c.alreadyBeingMated ? 9 : 0,
      text: (c) => c.isMe
        ? `Obrona była już przegrana wcześniej — przeciwnik i tak miał forsownego mata.${c.moreBlock}`
        : `Rywal nie miał już ucieczki przed forsownym matem niezależnie od tego ruchu.${c.moreBlock}`
    },
    {
      match: () => 4,
      text: (c) => c.isMe
        ? `Bez łatki poważnego błędu, bo partia była już wcześniej przegrana. Rywal może teraz ${c.replyKw}.${c.moreBlock}`
        : `Pozycja przeciwnika była już bez szans — możesz teraz ${c.replyKw}.${c.moreBlock}`
    }
  ],
  blunder: [
    {
      match: (c) => c.m.motifs.includes('stalemate_blunder') ? 14 : 0,
      text: (c) => c.isMe
        ? `O nie — ${c.stalemateKw}! Odbierasz królowi rywala wszystkie ruchy bez szacha i wypuszczasz wygraną w remis.${c.moreBlock}`
        : `Niesamowite! Przeciwnik wpadł w ${c.stalemateKw} i oddał Ci remis w przegranej pozycji!${c.moreBlock}`
    },
    {
      match: (c) => c.walkedIntoMate3 ? 13 : 0,
      text: (c) => c.isMe
        ? `Poważny błąd — podstawiasz ${c.mateThreatKw}! Rywal może teraz od razu ${c.replyKw}.${c.moreBlock}`
        : `Przeciwnik podstawił ${c.mateThreatKw}! Możesz teraz od razu ${c.replyKw} i zamknąć partię.${c.moreBlock}`
    },
    {
      match: (c) => c.allowedMate && !c.alreadyDeadLost ? 12 : 0,
      text: (c) => c.isMe
        ? `Poważny błąd! Wciąż byłeś w grze, a ${c.san} wpuszcza rywala w ${c.mateThreatKw} (${c.replyKw}).${c.moreBlock}`
        : `Poważna wpadka rywala — wpuszcza Cię prosto w ${c.mateThreatKw} (${c.replyKw})!${c.moreBlock}`
    },
    {
      match: (c) => c.m.hangingSelf.length > 0 && !c.isEqualValueCapture && c.m.hangingSelf[0].piece === 'q' ? 11 : 0,
      text: (c) => c.isMe
        ? `Aua! Czysta ${c.blunderHangKw} hetmana — zostawiasz go na ${c.hangSq} pod biciem ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
        : `Prezent od rywala! Czysta ${c.blunderHangKw} hetmana na ${c.hangSq} — możesz go zbić ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
    },
    {
      match: (c) => c.m.hangingSelf.length > 0 && !c.isEqualValueCapture ? 10 : 0,
      text: (c) => c.isMe
        ? `Bolesna ${c.blunderHangKw}! Po ${c.san} ${c.myHangNom} na ${c.hangSq} wisi pod biciem ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
        : `Poważna ${c.blunderHangKw} przeciwnika! Jego ${c.hangNom} na ${c.hangSq} wisi pod biciem ${c.hangAttIns} (${c.hangBy}).${c.moreBlock}`
    },
    {
      match: (c) => Boolean(c.badReason) ? 9 : 0,
      text: (c) => `${c.badReason}${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Oj, bolesna wpadka — po ${c.san} przeciwnik może od razu ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Poważny błąd rywala! Po ${c.san} możesz od razu ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `To może słono kosztować — rywal może teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
        : `Duży prezent od przeciwnika — możesz teraz ${c.replyKw}${c.replyWhyTail}.${c.moreBlock}`
    }
  ],
  pin: [
    {
      match: (c) => c.m.pin && c.m.pin.behind.type === 'k' ? 11 : 0,
      text: (c) => c.isMe
        ? `Bezwzględne ${c.pinKw}! ${c.pinTargetNomCap} rywala na ${c.pinTargetSq} zasłania króla i nie może się ruszyć.`
        : `Uwaga — rywal zakłada bezwzględne ${c.pinKw}! ${c.myPinTargetNom} na ${c.pinTargetSq} zasłania króla.`
    },
    {
      match: (c) => c.m.pin && c.m.pin.behind.type === 'q' ? 10 : 0,
      text: (c) => c.isMe
        ? `Groźne ${c.pinKw} na hetmana! Jeśli ${c.pinTargetNom} z ${c.pinTargetSq} ucieknie, zgarniesz hetmana na ${c.pinBehindSq}.`
        : `Przeciwnik zakłada ${c.pinKw} na Twojego hetmana! Jeśli ${c.pinTargetNom} z ${c.pinTargetSq} zejdzie, stracisz hetmana.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Mocne ${c.pinKw}! Unieruchamiasz ${c.pinTargetAcc} na ${c.pinTargetSq} do ${c.pinBehindGen}.`
        : `Rywal zakłada ${c.pinKw} — unieruchamia ${c.myPinTargetAcc} na ${c.pinTargetSq} do ${c.pinBehindGen}.`
    }
  ],
  skewer: [
    {
      match: (c) => c.m.skewer && c.m.skewer.target.type === 'k' ? 11 : 0,
      text: (c) => c.isMe
        ? `Zabójcze ${c.skewerKw} przez króla! Po zejściu z szacha zgarniasz ${c.skewerBehindAcc} na ${c.skewerBehindSq}.`
        : `Rywal wkręca ${c.skewerKw} przez Twojego króla — po zejściu z szacha spada ${c.skewerBehindNom} na ${c.skewerBehindSq}.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Ostre ${c.skewerKw}! Atakujesz ${c.skewerTargetAcc}, a po odejściu tej figury zgarniasz ${c.skewerBehindAcc} na ${c.skewerBehindSq}.`
        : `Przeciwnik robi ${c.skewerKw} — przebija ${c.mySkewerTargetAcc} i celuje prosto w ${c.skewerBehindAcc} na ${c.skewerBehindSq}.`
    }
  ],
  strongFork: [
    {
      match: (c) => c.isCheck ? 12 : 0,
      text: (c) => c.isMe
        ? `Zabójcze ${c.strongForkKw} z szachem! Przeciwnik musi ratować króla, a Ty zgarniasz ${c.forkTargetsText}.`
        : `Groźne ${c.strongForkKw} rywala z szachem — musisz ratować króla, a na desce wisi ${c.forkTargetsText}.`
    },
    {
      match: (c) => c.moveObj.piece === 'p' ? 11 : 0,
      text: (c) => c.isMe
        ? `Książkowe ${c.strongForkKw} pionem z pola ${c.to}! Mały pion atakuje naraz ${c.forkTargetsText} — nie da się uratować obu.`
        : `Bolesne ${c.strongForkKw} pionem przeciwnika na ${c.to} — zagraża naraz na ${c.forkTargetsText}.`
    },
    {
      match: (c) => c.moveObj.piece === 'n' ? 10 : 0,
      text: (c) => c.isMe
        ? `Niszczycielskie ${c.strongForkKw} skoczkiem z ${c.to}! Atakujesz jednocześnie ${c.forkTargetsText} i wygrywasz materiał.`
        : `Przeciwnik wbija ${c.strongForkKw} skoczkiem na ${c.to}, zagrażając naraz na ${c.forkTargetsText}.`
    },
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Świetne ${c.strongForkKw} ruchem ${c.san}! Atakujesz naraz ${c.forkTargetsText} i rywal nie wybroni obu celów.`
        : `Przeciwnik zagrał ${c.strongForkKw} ruchem ${c.san} — atakuje jednocześnie ${c.forkTargetsText}.`
    }
  ],
  fork: [
    {
      match: () => 5,
      text: (c) => c.isMe
        ? `Podwójny nacisk (${c.forkKw}) z pola ${c.to} — atakujesz naraz ${c.forkTargetsText}, zmuszając przeciwnika do uważnej obrony.`
        : `Rywal tworzy ${c.forkKw} z pola ${c.to}, biorąc na cel jednocześnie ${c.forkTargetsText}.`
    }
  ],
  discoveredCheck: [
    {
      match: (c) => c.moveObj.captured ? 11 : 0,
      text: (c) => c.isMe
        ? `Niszczycielski ${c.discKw}! Zbijasz ${c.capAcc} na ${c.to}, a odsłonięta figura (${c.discAttackerText}) daje w tym samym momencie szacha.`
        : `Groźny ${c.discKw} przeciwnika — zbija ${c.capAcc} na ${c.to}, podczas gdy ${c.discAttackerText} daje szacha.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Groźny ${c.discKw}! Odsunięcie ${c.pieceGen} na ${c.to} odsłania bezpośredni ogień (${c.discAttackerText}) na króla rywala.`
        : `Przeciwnik otwiera ${c.discKw} — odsuwa ${c.pieceAcc} na ${c.to}, a ${c.discAttackerText} szachuje Twojego króla.`
    }
  ],
  mate: [
    {
      match: (c) => c.m.motifs.includes('smothered_mate') ? 13 : 0,
      text: (c) => `${c.smotheredKw}! Skoczek na ${c.to} kończy partię, bo własne bierki zamknęły króla w klatce.`
    },
    {
      match: (c) => c.m.backRank ? 11 : 0,
      text: (c) => `${c.backRankKw}! Król utknął za własnym murem pionów na ostatnim rzędzie — koniec gry!`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `${c.mateKw}! ${c.san} stawia kropkę nad „i” i kończy partię w wielkim stylu!`
        : `${c.mateKw}! Przeciwnik domyka partię ruchem ${c.san}.`
    }
  ],
  stalemateSave: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Nieprawdopodobny ratunek! Doprowadzasz do ${c.stalemateSaveKw} i wyciągasz remis z przegranej!`
        : `Przeciwnik uciekł spod topora — wywalczył ${c.stalemateSaveKw} i uratował remis!`
    }
  ],
  exchangeSimplify: [
    {
      match: (c) => c.moveObj.captured === 'q' ? 10 : 0,
      text: (c) => c.isMe
        ? `Świetne uproszczenie! Masz przewagę, więc zdjęcie hetmanów na ${c.to} gasi kontrę rywala.`
        : `Rywal dobrze upraszcza przy przewadze, zdejmując hetmany z deski na ${c.to}.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Mądra wymiana! Prowadzisz materiałem, więc zbicie ${c.capAcc} na ${c.to} gra na Twoją korzyść.`
        : `Przeciwnik upraszcza pozycję przy przewadze, wymieniając ${c.capAcc} na ${c.to}.`
    }
  ],
  exchangeEqual: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Czyste odbicie na ${c.to} (${c.san}) — nie oddajesz materiału i trzymasz porządek.`
        : `Naturalne odbicie przeciwnika na ${c.to} (${c.san}) — materiał zostaje równy.`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Naturalna wymiana: zbijasz ${c.capAcc} na ${c.to} ${c.pieceIns} i pilnujesz równowagi.`
        : `Przeciwnik spokojnie odbija ${c.capAcc} na ${c.to} ${c.pieceIns}.`
    }
  ],
  passedPawn: [
    {
      match: (c) => c.to[1] === '7' || c.to[1] === '2' ? 10 : 0,
      text: (c) => c.isMe
        ? `O krok od hetmana! Twój wolny pion wchodzi na ${c.to} i wiąże całą obronę przeciwnika.`
        : `Uwaga — wolny pion przeciwnika wchodzi na ${c.to}, o jedno pole od promocji!`
    },
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Świetny ruch! Wolny pion na ${c.to} staje się ogromnym atutem i zaczyna straszyć promocją.`
        : `Przeciwnik pcha groźnego wolnego piona na ${c.to} — trzeba pilnować promocji.`
    }
  ],
  seventhRank: [
    {
      match: () => 2,
      text: (c) => c.isMe
        ? `Podręcznikowa wieża na 7. rzędzie (${c.to})! Paraliżujesz obronę przeciwnika.`
        : `Groźne wejście wieżą rywala na ${c.to} — bierze pod ostrzał Twoje piony.`
    }
  ]
};

function selectCoachPhrase(category, ctx) {
  const list = COACH_PHRASES[category];
  if (!list || !list.length) return '';
  let maxScore = -1;
  const bestPool = [];
  for (let i = 0; i < list.length; i++) {
    const score = list[i].match ? list[i].match(ctx) : 0;
    if (score > maxScore) {
      maxScore = score;
      bestPool.length = 0;
      bestPool.push(list[i]);
    } else if (score === maxScore) {
      bestPool.push(list[i]);
    }
  }
  const sanCode = ctx.san ? (ctx.san.charCodeAt(0) + ctx.san.charCodeAt(ctx.san.length - 1)) : 0;
  const seed = Math.abs((ctx.ply || 1) * 13 + sanCode * 7 + (ctx.isMe ? 3 : 11)) % bestPool.length;
  return bestPool[seed].text(ctx);
}