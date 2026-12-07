export interface ILofiTrack {
  id: number;
  title: string;
  subtitle: string;
  bpm: number;
  chords: number[][]; // MIDI note numbers per bar
  bass: number[]; // MIDI root note per bar
  leadPool: number[]; // MIDI notes for sparse bell melody
  accentHex: string;
}

export const LOFI_TRACKS: ILofiTrack[] = [
  {
    id: 0,
    title: "01. Baku Midnight",
    subtitle: "Warm Rhodes · Rainy Caspian Lo-Fi",
    bpm: 76,
    chords: [
      [53, 57, 60, 64], // Fmaj7
      [52, 55, 59, 62], // Em7
      [50, 53, 57, 60], // Dm7
      [48, 52, 55, 59], // Cmaj7
    ],
    bass: [41, 40, 38, 36],
    leadPool: [72, 74, 76, 79, 81, 84],
    accentHex: "#38bdf8",
  },
  {
    id: 1,
    title: "02. Brickyard Dreams",
    subtitle: "Tape Wobble · Creative Builder Mix",
    bpm: 82,
    chords: [
      [58, 62, 65, 69], // Bbmaj7
      [55, 58, 62, 65], // Gm7
      [48, 51, 55, 58], // Cm7
      [53, 57, 60, 63], // F7
    ],
    bass: [46, 43, 36, 41],
    leadPool: [70, 72, 74, 77, 79, 82],
    accentHex: "#fbbf24",
  },
  {
    id: 2,
    title: "03. Teal Desktop '98",
    subtitle: "CRT Haze · Late Night Coding",
    bpm: 72,
    chords: [
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [48, 52, 55, 59], // Cmaj7
      [55, 59, 62, 64], // G6
    ],
    bass: [45, 41, 36, 43],
    leadPool: [72, 76, 79, 81, 83, 84],
    accentHex: "#34d399",
  },
  {
    id: 3,
    title: "04. SABAH Neural Drift",
    subtitle: "Downtempo Synth · Deep Focus",
    bpm: 88,
    chords: [
      [51, 55, 58, 62], // Ebmaj7
      [48, 51, 55, 62], // Cm9
      [53, 56, 60, 63], // Fm7
      [58, 62, 65, 68], // Bb7
    ],
    bass: [39, 36, 41, 46],
    leadPool: [70, 74, 75, 79, 82, 86],
    accentHex: "#f472b6",
  },
];
