// Hand-drawn pixel sprites. Each row is one pixel row; '.' is transparent.
// Palettes stay small on purpose: ink outline + paper + one accent.

export const SPRITES = {
  // terminal window — the research orchestrator
  terminal: {
    palette: { k: '#14110e', w: '#f7f2e8', a: 'var(--red)', b: 'var(--teal)' },
    rows: [
      '............',
      'kkkkkkkkkkkk',
      'kwwwwwwwwwwk',
      'kwaawwbbwwwk',
      'kwwwwwwwwwwk',
      'kwwwwaawwwwk',
      'kwwwwwwwwwwk',
      'kwwwwwwwwwwk',
      'kkkkkkkkkkkk',
      '....kkkk....',
      '..kkkkkkkk..',
      '............',
    ],
  },

  // medical cross — CuraWave
  cross: {
    palette: { k: '#14110e', a: 'var(--red)' },
    rows: [
      '............',
      '....kkkk....',
      '....kaak....',
      '....kaak....',
      '.kkkkaakkkk.',
      '.kaaaaaaaak.',
      '.kkkkaakkkk.',
      '....kaak....',
      '....kaak....',
      '....kkkk....',
      '............',
      '............',
    ],
  },

  // scanned face — Face RecogPro
  face: {
    palette: { k: '#14110e', w: '#f7f2e8', b: 'var(--teal)' },
    rows: [
      '............',
      '..kkkkkkkk..',
      '.kwwwwwwwwk.',
      '.kwkkwwkkwk.',
      '.kwwwwwwwwk.',
      '.kwkkkkkkwk.',
      '.kwwwwwwwwk.',
      '..kkkkkkkk..',
      '...k....k...',
      '..k......k..',
      '............',
      '............',
    ],
  },

  // film frame with play mark — video pipeline
  film: {
    palette: { k: '#14110e', w: '#f7f2e8', a: 'var(--red)' },
    rows: [
      '............',
      'kkkkkkkkkkkk',
      'kwwwwwwwwwwk',
      'kwwkwwwwwwwk',
      'kwwkkwwwwwwk',
      'kwwkkkwwwwwk',
      'kwwkkwwwwwwk',
      'kwwkwwwwwwwk',
      'kwwwwwwwwwwk',
      'kkkkkkkkkkkk',
      '..k..k..k...',
      '............',
    ],
  },

  // bar chart — analytics
  chart: {
    palette: { k: '#14110e', a: 'var(--teal)', b: 'var(--red)' },
    rows: [
      '............',
      '............',
      '.k..........',
      '.k....kk....',
      '.k..kkab....',
      '.k..kaabkk..',
      '.k..kaabab..',
      '.k..kaabab..',
      '.k..kaabab..',
      '.kkkkkkkkkk.',
      '............',
      '............',
    ],
  },

  // id badge — onboarding
  badge: {
    palette: { k: '#14110e', w: '#f7f2e8', b: 'var(--teal)' },
    rows: [
      '............',
      '............',
      '.kkkkkkkkkk.',
      '.kwwwwwwwwk.',
      '.kwwkkkwwwk.',
      '.kwwkkkwwwk.',
      '.kwwwwwwwwk.',
      '.kwbbbbbbwk.',
      '.kwwwwwwwwk.',
      '.kkkkkkkkkk.',
      '............',
      '............',
    ],
  },

  // 8x8 sparkle used as page decoration
  star: {
    palette: { k: '#14110e', a: 'var(--red)' },
    rows: [
      '...kk...',
      '...aa...',
      '.kkaakk.',
      '.kaaaak.',
      '.kaaaak.',
      '.kkaakk.',
      '...aa...',
      '...kk...',
    ],
  },
};
