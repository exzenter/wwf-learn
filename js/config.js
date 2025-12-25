/**
 * Game Configuration
 * Contains all constants and settings for the game
 */

// Board dimensions
const BOARD_SIZE = 15;
const RACK_SIZE = 7;

// API Configuration
const API_KEY = 'arMK1P8340cda7cc1a12cf4664-arml-FP';
const ARML_API_URL = 'https://arml.trymagic.xyz/api/translate';
const MYMEMORY_API_URL = 'https://api.mymemory.translated.net/get';

// Letter distribution and points (English/Scrabble standard)
const LETTER_POOL = {
    'A': { count: 9, points: 1 },
    'B': { count: 2, points: 3 },
    'C': { count: 2, points: 3 },
    'D': { count: 4, points: 2 },
    'E': { count: 12, points: 1 },
    'F': { count: 2, points: 4 },
    'G': { count: 3, points: 2 },
    'H': { count: 2, points: 4 },
    'I': { count: 9, points: 1 },
    'J': { count: 1, points: 8 },
    'K': { count: 1, points: 5 },
    'L': { count: 4, points: 1 },
    'M': { count: 2, points: 3 },
    'N': { count: 6, points: 1 },
    'O': { count: 8, points: 1 },
    'P': { count: 2, points: 3 },
    'Q': { count: 1, points: 10 },
    'R': { count: 6, points: 1 },
    'S': { count: 4, points: 1 },
    'T': { count: 6, points: 1 },
    'U': { count: 4, points: 1 },
    'V': { count: 2, points: 4 },
    'W': { count: 2, points: 4 },
    'X': { count: 1, points: 8 },
    'Y': { count: 2, points: 4 },
    'Z': { count: 1, points: 10 },
    '_': { count: 2, points: 0 }  // Blank tile
};

// Bonus field positions on the board
const BONUS_FIELDS = {
    // Triple Word Score (red)
    TW: [
        [0, 0], [0, 7], [0, 14],
        [7, 0], [7, 14],
        [14, 0], [14, 7], [14, 14]
    ],
    // Double Word Score (pink)
    DW: [
        [1, 1], [2, 2], [3, 3], [4, 4],
        [1, 13], [2, 12], [3, 11], [4, 10],
        [13, 1], [12, 2], [11, 3], [10, 4],
        [13, 13], [12, 12], [11, 11], [10, 10],
        [7, 7]  // Center star
    ],
    // Triple Letter Score (dark blue)
    TL: [
        [1, 5], [1, 9],
        [5, 1], [5, 5], [5, 9], [5, 13],
        [9, 1], [9, 5], [9, 9], [9, 13],
        [13, 5], [13, 9]
    ],
    // Double Letter Score (light blue)
    DL: [
        [0, 3], [0, 11],
        [2, 6], [2, 8],
        [3, 0], [3, 7], [3, 14],
        [6, 2], [6, 6], [6, 8], [6, 12],
        [7, 3], [7, 11],
        [8, 2], [8, 6], [8, 8], [8, 12],
        [11, 0], [11, 7], [11, 14],
        [12, 6], [12, 8],
        [14, 3], [14, 11]
    ]
};
