// Kinds of entries, how many of each are in the atlas, and the fields each can be grouped by
const EDU_TYPES = {
  film: { n: "Movies", count: 12798, min: 16, person: 0, f: ["Director", "Starring", "Screenwriter", "Music by", "Studio", "Series", "Awards"] },
  animated: { n: "Animated movies", count: 1332, min: 6, person: 0, f: ["Director", "Voices", "Studio", "Series", "Awards"] },
  series: { n: "Film series and franchises", count: 237, min: 5, person: 0, f: ["Director", "Studio"] },
  character: { n: "Movie characters", count: 1462, min: 6, person: 0, f: ["Appears in", "Played by", "Created by"] },
  genre: { n: "Film genres", count: 214, min: 6, person: 0, f: [] },
  studio: { n: "Film studios", count: 365, min: 8, person: 0, f: ["Founded by", "Headquarters", "Owner"] },
  festival: { n: "Film festivals", count: 373, min: 5, person: 0, f: ["Location"] },
  award: { n: "Film awards", count: 89, min: 5, person: 0, f: ["Presented by"] },
  actor: { n: "Movie actors", count: 1911, min: 45, person: 1, f: ["Awards", "Spouse"] },
  director: { n: "Film directors", count: 5438, min: 18, person: 1, f: ["Known for", "Awards"] },
  writer: { n: "Screenwriters", count: 3789, min: 25, person: 1, f: ["Known for", "Awards"] },
  composer: { n: "Film composers", count: 991, min: 10, person: 1, f: ["Known for", "Awards"] },
  crew: { n: "Producers and cinematographers", count: 3595, min: 20, person: 1, f: ["Known for", "Awards"] }
};
