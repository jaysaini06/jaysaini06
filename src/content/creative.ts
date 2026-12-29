import { profile } from "./profile";
type Artwork = { src: string; width: number; height: number; alt: string };
type Book = {
  title: string;
  type: string;
  author: string;
  status: string;
  art: Artwork;
  retailers: Record<string, string>;
};
type Novel = Omit<Book, "retailers"> & {
  genre: string;
  target: string;
  description: string;
  caption: string;
};
type Release = Artwork & { label: string };
function release(id: string, label: string, alt: string, size = 900): Release {
  return {
    src: "/creative/over-totality/" + id + ".webp",
    width: size,
    height: size,
    label,
    alt,
  };
}
type Podcast = {
  title: string;
  dates: string;
  role: string;
  seasons: number;
  distribution: string;
  description: string;
  skills: string[];
  retrospective: string;
  releases: [Release, ...Release[]];
};
export const creativeIntro =
  "Stories I’ve written. Worlds I’ve built. Ideas I’ve explored.";
export const novels: Novel[] = [
  {
    title: "Eternal Stones",
    type: "Novel",
    author: profile.name,
    genre: "High Fantasy",
    status: "In development",
    target: "Late 2027",
    description:
      "Eternal Stones is an upcoming high-fantasy novel exploring the intersection of morality, destiny, divine influence, and mythology. Through imaginative worldbuilding, it examines questions of fate, power, personal choice, and the forces that shape human identity.",
    art: {
      src: "/creative/eternal-stones-concept.webp",
      width: 1294,
      height: 2000,
      alt: "Eternal Stones concept artwork with fine celestial arcs and copper lettering against an amber sky.",
    },
    caption: "Concept artwork · Not the final cover",
  },
];
export const books: Book[] = [
  {
    title: "The Darklight Saga: Part One — Realmstones",
    type: "Novel",
    author: profile.name,
    status: "Published",
    art: {
      src: "/creative/darklight-realmstones.webp",
      width: 1365,
      height: 2048,
      alt: "Realmstones cover with a glowing red center surrounded by green and crimson clouds.",
    },
    retailers: {
      Amazon: "https://www.amazon.com/dp/B0DDC8R2TP",
      "Barnes & Noble":
        "https://www.barnesandnoble.com/w/darklight-part-1-jay-saini/1144107895?ean=9798855626261",
    },
  },
  {
    title: "The Darklight Saga: Originators",
    type: "Novella",
    author: profile.name,
    status: "Published",
    art: {
      src: "/creative/darklight-originators.webp",
      width: 898,
      height: 1404,
      alt: "Originators cover with a red spiral and white constellations in a deep blue sky.",
    },
    retailers: {
      Amazon: "https://www.amazon.com/dp/B0DDCKZCFD",
      "Barnes & Noble":
        "https://www.barnesandnoble.com/w/darklight-jay-saini/1144521667?ean=9798855688443",
    },
  },
];
export const podcasts: Podcast[] = [
  {
    title: "Over Totality",
    dates: "June 2021 – July 2023",
    role: "Creator, Writer, and Director",
    seasons: 4,
    distribution: "Spotify and Apple Podcasts",
    description:
      "Over Totality was an independently produced, four-season podcast dedicated to space-related news, scientific discoveries, and current events. I independently wrote and directed each episode, exploring ways to make complex scientific topics accessible and engaging to a broader audience.",
    skills: [
      "Independent content development",
      "Scriptwriting",
      "Science communication",
      "Audio recording",
      "Podcast production",
      "Creative direction",
    ],
    retrospective: "Four Seasons of Curiosity",
    releases: [
      release(
        "s1",
        "Season 1",
        "Over Totality’s blue and violet emblem against a star field.",
        469,
      ),
      release(
        "s2a",
        "Season 2, Part A",
        "A silver saucer hovers above a moonlit road in the blue Part A artwork.",
      ),
      release(
        "s2b",
        "Season 2, Part B",
        "A saucer shines a beam over misty mountains in the sepia Part B artwork.",
      ),
      release(
        "s3",
        "Season 3",
        "A violet planet and glowing Over Totality lettering against a dark sky.",
      ),
      release(
        "s4",
        "Season 4",
        "A blue planet borders the Over Totality title against a red and blue nebula.",
      ),
    ],
  },
];
