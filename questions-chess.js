// Chess Academy puzzle packs. Puzzles are curated from the Lichess open
// puzzle database (https://database.lichess.org), released under CC0 1.0
// (public domain). Each puzzle keeps its Lichess id and link. Move lists are
// UCI: the first move is the opponent's setup move, played automatically;
// the rest is the solution line. All puzzles replay-verified at build time.
const chessConfig = {
 "levels": [
  {
   "id": 1,
   "name": "Check & Checkmate",
   "icon": "👑",
   "tagline": "The most exciting move in chess — end the game in one move! Learn what checkmate looks like and how to spot it.",
   "goal": "🎯 Checkmate in 1 — find the move that ends the game!",
   "intro": {
    "story": "Welcome to Knight School, Marty! Every chess game ends the same way — with a checkmate, when a king is trapped with no escape. Grandmasters don't guess checkmates. They can SMELL them.",
    "concept": "A king is in CHECK when an enemy piece attacks it. He has only three escapes: MOVE away, BLOCK the attack, or CAPTURE the attacker. If none of the three works — that's CHECKMATE, and the game is over. In every puzzle in this quest, one perfect move traps the king completely.",
    "fen": "6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1",
    "moves": [
     "a1a8"
    ],
    "beforeNote": "Example: White to move. The black king looks safe behind his pawns… but his own pawns are his prison! Watch:",
    "afterNote": "Rook to a8 — CHECKMATE! The rook covers the whole back row, and the king's own pawns block every escape square. This is a BACK-RANK mate — the #1 checkmate pattern to know."
   },
   "puzzles": [
    {
     "id": "02EUf",
     "fen": "6r1/1P6/2B5/8/3k3p/3pp2P/1R6/4K3 w - - 2 53",
     "moves": [
      "b7b8q",
      "g8g1"
     ],
     "rating": 931,
     "url": "https://lichess.org/training/02EUf"
    },
    {
     "id": "03pES",
     "fen": "r1b2qk1/p4Bpp/1pp2p2/8/3P1b2/1QP2N1P/PP3PP1/4R1K1 b - - 0 18",
     "moves": [
      "f8f7",
      "e1e8"
     ],
     "rating": 1136,
     "url": "https://lichess.org/training/03pES"
    },
    {
     "id": "02zIn",
     "fen": "2rR1Q2/2r2p1k/4bBpp/1p5q/8/8/P4PPP/5RK1 b - - 7 35",
     "moves": [
      "c8d8",
      "f8g7"
     ],
     "rating": 1048,
     "url": "https://lichess.org/training/02zIn"
    },
    {
     "id": "028b4",
     "fen": "r1b2rk1/p4pp1/1bp1p2p/4N3/1PPq4/P2B3P/5PP1/R2QK2R w KQ - 1 18",
     "moves": [
      "e5c6",
      "d4f2"
     ],
     "rating": 1063,
     "url": "https://lichess.org/training/028b4"
    },
    {
     "id": "00swU",
     "fen": "3rkb1r/pppqp1pp/2n5/1Q3p2/4N3/1P2P3/PBP2PPP/R3KB1R w KQk - 0 12",
     "moves": [
      "e4c5",
      "d7d2"
     ],
     "rating": 1104,
     "url": "https://lichess.org/training/00swU"
    },
    {
     "id": "00FH6",
     "fen": "r6r/1q2bpk1/7p/p1p1pPpn/Pp2P1nP/1P1B1N2/2P3P1/2BRR1QK w - - 7 30",
     "moves": [
      "c1b2",
      "h5g3"
     ],
     "rating": 1014,
     "url": "https://lichess.org/training/00FH6"
    },
    {
     "id": "00pHb",
     "fen": "r5rk/4qp1p/p4N1Q/1p2p3/3pP3/1P1P3P/1PP3P1/5RK1 b - - 2 23",
     "moves": [
      "g8g6",
      "h6h7"
     ],
     "rating": 934,
     "url": "https://lichess.org/training/00pHb"
    },
    {
     "id": "00QkV",
     "fen": "5k1r/p3Rpbp/3N2p1/4nbB1/2P5/3rP3/q4PPP/3Q1RK1 b - - 2 16",
     "moves": [
      "f7f6",
      "e7e8"
     ],
     "rating": 1122,
     "url": "https://lichess.org/training/00QkV"
    },
    {
     "id": "01z4c",
     "fen": "3QN1k1/1p3pb1/2r1p1p1/3pP3/3P3p/1B5P/PP3KP1/2r2n2 b - - 5 31",
     "moves": [
      "c6c8",
      "e8f6"
     ],
     "rating": 974,
     "url": "https://lichess.org/training/01z4c"
    },
    {
     "id": "02jGG",
     "fen": "Q1bqk2r/5ppp/4p3/1p2n3/1b1Pp3/8/PP2KPPP/R1B4R w k - 0 14",
     "moves": [
      "d4e5",
      "d8d3"
     ],
     "rating": 1099,
     "url": "https://lichess.org/training/02jGG"
    },
    {
     "id": "039qo",
     "fen": "r2qr1k1/pb2np1Q/1p3b2/2p3N1/8/P2P2P1/1P2PPBP/R4RK1 b - - 1 18",
     "moves": [
      "g8f8",
      "h7f7"
     ],
     "rating": 1150,
     "url": "https://lichess.org/training/039qo"
    },
    {
     "id": "04dO2",
     "fen": "r1b1kb1r/ppp3pp/2np1p2/4q3/2BNP1nP/8/PPP2PP1/RNBQ1RK1 w kq - 1 10",
     "moves": [
      "d4c6",
      "e5h2"
     ],
     "rating": 577,
     "url": "https://lichess.org/training/04dO2"
    },
    {
     "id": "02chE",
     "fen": "r4rk1/1p4p1/2pp3p/p1bPp3/2P1Pp2/2N4K/PP2Bq2/R2Q3R w - - 0 26",
     "moves": [
      "d1f1",
      "f2g3"
     ],
     "rating": 974,
     "url": "https://lichess.org/training/02chE"
    },
    {
     "id": "00cl7",
     "fen": "r5k1/ppp1p1b1/4N1Q1/3pq1Bp/7P/8/PPPN1rP1/2KR4 w - - 1 17",
     "moves": [
      "d2f3",
      "e5b2"
     ],
     "rating": 864,
     "url": "https://lichess.org/training/00cl7"
    },
    {
     "id": "01YDB",
     "fen": "8/6p1/4k1N1/5R1P/4n1PK/8/5P2/r7 w - - 11 60",
     "moves": [
      "f2f3",
      "a1h1"
     ],
     "rating": 583,
     "url": "https://lichess.org/training/01YDB"
    },
    {
     "id": "02lJV",
     "fen": "5N1k/4q1p1/p1p4p/1p1n1Q2/8/7P/5PPK/8 b - - 1 35",
     "moves": [
      "e7f6",
      "f5h7"
     ],
     "rating": 843,
     "url": "https://lichess.org/training/02lJV"
    },
    {
     "id": "000rZ",
     "fen": "2kr1b1r/p1p2pp1/2pqb3/7p/3N2n1/2NPB3/PPP2PPP/R2Q1RK1 w - - 2 13",
     "moves": [
      "d4e6",
      "d6h2"
     ],
     "rating": 697,
     "url": "https://lichess.org/training/000rZ"
    },
    {
     "id": "04YfJ",
     "fen": "2k2r1r/pbpp2q1/1p1bppNp/8/3P4/2PB4/PP1N2PP/R2Q1RK1 w - - 2 16",
     "moves": [
      "g6h8",
      "g7g2"
     ],
     "rating": 1144,
     "url": "https://lichess.org/training/04YfJ"
    },
    {
     "id": "03sBK",
     "fen": "r2r2k1/2R3p1/5pNp/p4N2/Pn2P3/7P/1P4P1/6K1 b - - 3 28",
     "moves": [
      "g8h7",
      "c7g7"
     ],
     "rating": 806,
     "url": "https://lichess.org/training/03sBK"
    },
    {
     "id": "00WAp",
     "fen": "r5k1/4p2p/p5p1/1p1b2Q1/2p5/P4qN1/1P3P2/R2R2Kr w - - 2 28",
     "moves": [
      "g3h1",
      "f3h1"
     ],
     "rating": 1052,
     "url": "https://lichess.org/training/00WAp"
    },
    {
     "id": "03rBl",
     "fen": "r2q4/ppp3p1/2nk3r/2p1p3/4P1Q1/2NP2P1/PPP5/R4RK1 b - - 3 18",
     "moves": [
      "d8e7",
      "c3b5"
     ],
     "rating": 1049,
     "url": "https://lichess.org/training/03rBl"
    },
    {
     "id": "02qvG",
     "fen": "1r1q1rk1/p2bbpp1/1p1ppn1p/8/2PQN3/1P2P1P1/PB3PBP/3R1RK1 b - - 3 14",
     "moves": [
      "f6e4",
      "d4g7"
     ],
     "rating": 1093,
     "url": "https://lichess.org/training/02qvG"
    },
    {
     "id": "052Zq",
     "fen": "5rk1/4pp2/p2p1bP1/3P2N1/2r2P1Q/8/q6P/5RK1 b - - 0 32",
     "moves": [
      "f6g5",
      "h4h7"
     ],
     "rating": 981,
     "url": "https://lichess.org/training/052Zq"
    },
    {
     "id": "002vV",
     "fen": "8/6k1/2R4p/5p1P/5P1K/6P1/8/r7 w - - 2 58",
     "moves": [
      "c6b6",
      "a1h1"
     ],
     "rating": 548,
     "url": "https://lichess.org/training/002vV"
    }
   ]
  },
  {
   "id": 2,
   "name": "Treasure & Trades",
   "icon": "💎",
   "tagline": "Pieces are treasure! Learn what each piece is worth — and grab the ones your opponent leaves unguarded.",
   "goal": "🎯 A piece is hanging — win it in one move!",
   "intro": {
    "story": "Every piece in your army is treasure: a pawn ♟ is worth 1, a knight ♞ or bishop ♝ is worth 3, a rook ♜ is worth 5, and the mighty queen ♛ is worth 9. Players who are still learning leave treasure lying around unguarded — grandmasters call that a HANGING piece, and they pounce on it instantly.",
    "concept": "Before every move, scan the whole board and ask two questions: is any enemy piece ATTACKED? And is it DEFENDED? Attacked but not defended means FREE TREASURE. In every puzzle in this quest, a piece worth at least 3 is hanging — one move wins it.",
    "fen": "4k3/8/8/3r4/8/8/8/3QK3 w - - 0 1",
    "moves": [
     "d1d5"
    ],
    "beforeNote": "Example: look at the black rook on d5. Attacked by White's queen — and nobody protects it. White to move…",
    "afterNote": "Queen takes rook — +5 treasure, completely free! Attacked? Defended? If it's attacked and NOT defended, it's yours."
   },
   "puzzles": [
    {
     "id": "9z9Fj",
     "fen": "r1b2k1r/pp1pppNp/2n2np1/8/4P3/2N1BP2/PqP3PP/R2QKB1R w KQ - 1 10",
     "moves": [
      "e3h6",
      "b2c3"
     ],
     "rating": 1093,
     "url": "https://lichess.org/training/9z9Fj"
    },
    {
     "id": "V1wdM",
     "fen": "6k1/2p3pp/2p3b1/8/pPN3P1/7P/1b4K1/4N3 b - - 1 30",
     "moves": [
      "g6f7",
      "c4b2"
     ],
     "rating": 1148,
     "url": "https://lichess.org/training/V1wdM"
    },
    {
     "id": "K04xI",
     "fen": "r1r3k1/6p1/p4n1p/3p1Q2/1q1N4/8/PP3PPP/3RR1K1 w - - 0 26",
     "moves": [
      "d4c6",
      "c8c6"
     ],
     "rating": 992,
     "url": "https://lichess.org/training/K04xI"
    },
    {
     "id": "UwiP7",
     "fen": "1R6/1p2kp2/2b5/pB1p1qp1/3P4/4P1P1/P4PP1/1R2K3 w - - 4 25",
     "moves": [
      "b5c6",
      "f5b1"
     ],
     "rating": 671,
     "url": "https://lichess.org/training/UwiP7"
    },
    {
     "id": "3b24u",
     "fen": "r3r1k1/ppp2pp1/2np1q1p/7n/2Q1P3/2P2N2/P2B1PPP/1R2R1K1 b - - 9 16",
     "moves": [
      "b7b6",
      "c4c6"
     ],
     "rating": 1149,
     "url": "https://lichess.org/training/3b24u"
    },
    {
     "id": "gJyRu",
     "fen": "r2kr3/ppp1np1p/3p1Qp1/8/3NP3/B7/q1P2PPP/1N3RK1 w - - 4 16",
     "moves": [
      "f6f7",
      "a2f7"
     ],
     "rating": 992,
     "url": "https://lichess.org/training/gJyRu"
    },
    {
     "id": "KzHRQ",
     "fen": "r3b1k1/q1Q2ppp/4pn2/rp1pN3/8/P2P2P1/4PPBP/RR4K1 w - - 0 20",
     "moves": [
      "c7c5",
      "a7c5"
     ],
     "rating": 780,
     "url": "https://lichess.org/training/KzHRQ"
    },
    {
     "id": "Gil0W",
     "fen": "rnbqkbnr/pp1p1p1p/4p1p1/8/2BQP3/5N2/PPP2PPP/RNB1K2R b KQkq - 0 5",
     "moves": [
      "b8c6",
      "d4h8"
     ],
     "rating": 1174,
     "url": "https://lichess.org/training/Gil0W"
    },
    {
     "id": "8si3Y",
     "fen": "2r2rk1/1p1q1ppp/3p4/1P1n1p2/3P1B2/3QPP2/6PP/2R2RK1 w - - 1 26",
     "moves": [
      "e3e4",
      "d5f4"
     ],
     "rating": 1162,
     "url": "https://lichess.org/training/8si3Y"
    },
    {
     "id": "WlbFx",
     "fen": "3r4/p4ppp/5k2/2p1n3/2B1Rn2/8/PPP2PPP/2K5 b - - 2 22",
     "moves": [
      "e5c4",
      "e4f4"
     ],
     "rating": 883,
     "url": "https://lichess.org/training/WlbFx"
    },
    {
     "id": "d6F9g",
     "fen": "n3r3/k1p2pp1/pBQ3b1/3Pp3/Pq2P3/3B1P2/K7/3R2N1 b - - 0 32",
     "moves": [
      "b4b6",
      "c6e8"
     ],
     "rating": 1186,
     "url": "https://lichess.org/training/d6F9g"
    },
    {
     "id": "dCxnq",
     "fen": "8/2pq3p/1p3pk1/p4Np1/7P/P3Q3/4RB2/6K1 w - - 1 42",
     "moves": [
      "e3d3",
      "d7d3"
     ],
     "rating": 600,
     "url": "https://lichess.org/training/dCxnq"
    },
    {
     "id": "uBCfY",
     "fen": "r2q1rk1/1b4p1/p3p2p/1p1pPp2/1P1Pn3/P2BP2P/4Q1P1/2R1BRK1 w - f6 0 20",
     "moves": [
      "e1h4",
      "d8h4"
     ],
     "rating": 928,
     "url": "https://lichess.org/training/uBCfY"
    },
    {
     "id": "3XOE5",
     "fen": "2kr1b1r/ppqnpppp/2p2n2/8/N1P3b1/1P1P1N2/P2BBPPP/R2QK2R w KQ - 2 11",
     "moves": [
      "d2a5",
      "c7a5"
     ],
     "rating": 808,
     "url": "https://lichess.org/training/3XOE5"
    },
    {
     "id": "8fMnp",
     "fen": "r3kb1r/ppp1pppp/5n2/q7/3n2b1/2NP1NP1/PPP2PBP/R1BQ1RK1 b kq - 2 8",
     "moves": [
      "a5f5",
      "f3d4"
     ],
     "rating": 844,
     "url": "https://lichess.org/training/8fMnp"
    },
    {
     "id": "c8OsF",
     "fen": "rn1qkb1r/ppp1pppp/5n2/3p1b2/3P1B2/3BP3/PPP2PPP/RN1QK1NR b KQkq - 2 4",
     "moves": [
      "c7c6",
      "d3f5"
     ],
     "rating": 930,
     "url": "https://lichess.org/training/c8OsF"
    },
    {
     "id": "7zSjt",
     "fen": "r4rk1/1p2b1pp/p3p3/n2pP3/5B2/8/PPP1B1PP/2KR3R w - - 2 18",
     "moves": [
      "h2h4",
      "f8f4"
     ],
     "rating": 974,
     "url": "https://lichess.org/training/7zSjt"
    },
    {
     "id": "Hykoq",
     "fen": "5rk1/ppr1qpb1/4b2p/3p2p1/3Pp3/1Q2P1P1/PP1NBPP1/K2R3R w - - 5 24",
     "moves": [
      "d2e4",
      "d5e4"
     ],
     "rating": 997,
     "url": "https://lichess.org/training/Hykoq"
    },
    {
     "id": "c2v5o",
     "fen": "3rr1k1/p4Rp1/4P3/1p4Q1/3p4/PP1P3P/4R3/2q1K3 w - - 1 37",
     "moves": [
      "e1f2",
      "c1g5"
     ],
     "rating": 914,
     "url": "https://lichess.org/training/c2v5o"
    },
    {
     "id": "Wx5SO",
     "fen": "8/pp1k2pp/3pb3/n7/1Q2Pq2/7P/6P1/2R4K w - - 0 32",
     "moves": [
      "b4a5",
      "f4c1"
     ],
     "rating": 786,
     "url": "https://lichess.org/training/Wx5SO"
    },
    {
     "id": "R54Qa",
     "fen": "r1bq1rk1/1p2bppp/p1p5/3pP3/3PQ3/5N2/PP3PPP/R1B2RK1 w - - 0 14",
     "moves": [
      "c1e3",
      "d5e4"
     ],
     "rating": 897,
     "url": "https://lichess.org/training/R54Qa"
    },
    {
     "id": "d2yrS",
     "fen": "5kr1/p1p1R2p/2p2B2/5bP1/7P/8/2P5/6K1 w - - 0 32",
     "moves": [
      "e7h7",
      "f5h7"
     ],
     "rating": 869,
     "url": "https://lichess.org/training/d2yrS"
    },
    {
     "id": "3LKEO",
     "fen": "r3k2r/1p1q2p1/p1bpNp2/4p2p/P3P2P/6B1/4QPP1/2R2RK1 w kq - 4 26",
     "moves": [
      "f2f4",
      "d7e6"
     ],
     "rating": 930,
     "url": "https://lichess.org/training/3LKEO"
    },
    {
     "id": "GWI5B",
     "fen": "r4rk1/2pqbpp1/p7/4p2p/4N1b1/2PP1N2/PP3P2/R1BQK1R1 w Q - 0 20",
     "moves": [
      "d1d2",
      "g4f3"
     ],
     "rating": 850,
     "url": "https://lichess.org/training/GWI5B"
    }
   ]
  },
  {
   "id": 3,
   "name": "Opening Secrets",
   "icon": "🧭",
   "comingSoon": true,
   "tagline": "Control the centre, wake up your knights and bishops, and castle your king to safety — the first ten moves set up everything."
  },
  {
   "id": 4,
   "name": "Tactic Powers",
   "icon": "⚡",
   "comingSoon": true,
   "tagline": "Forks, pins, skewers and discovered attacks — the secret weapons hiding inside every position."
  },
  {
   "id": 5,
   "name": "Endgame Hero",
   "icon": "🏰",
   "comingSoon": true,
   "tagline": "When most pieces are gone, the king becomes a hero. Learn the queen mate, the rook mate, and how to march a pawn to promotion."
  },
  {
   "id": 6,
   "name": "Grandmaster Thinking",
   "icon": "🧠",
   "comingSoon": true,
   "tagline": "The pre-move scan every master uses — checks, captures, threats — plus your first checkmate-in-2 combos."
  }
 ]
};
