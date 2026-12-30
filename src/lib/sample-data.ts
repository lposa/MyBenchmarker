// Stand-in for the backend while we build the screens. Delete in MB-13.
// The reviews and streaming services are made up.
import type { TitleDetails, TitleSummary } from "./types";

const TMDB_IMAGES = "https://image.tmdb.org/t/p";
const TMDB_SITE = "https://www.themoviedb.org";

export const sampleTitles: TitleSummary[] = [
  {
    id: 677179,
    mediaType: "movie",
    title: "Creed III",
    releaseYear: 2023,
    description:
      "Adonis Creed has it all until a childhood friend, once a boxing prodigy, comes home from prison and wants his shot at the title.",
    imageUrl: `${TMDB_IMAGES}/w500/cvsXj3I9Q2iyyIo95AecSd1tad7.jpg`,
    streamingService: "Sample Stream",
    streamingUrl: `${TMDB_SITE}/movie/677179/watch?locale=US`,
    reviews: [
      {
        name: "Mara",
        reviewDescription: "The rivalry carries it. You understand both men.",
        recommendation: true,
      },
      {
        name: "Theo",
        reviewDescription: "Lean and well shot, with fights that tell a story.",
        recommendation: true,
      },
      {
        name: "Ines",
        reviewDescription: "I missed the warmth of the first two.",
        recommendation: false,
      },
    ],
  },
  {
    // Long title
    id: 315162,
    mediaType: "movie",
    title: "Puss in Boots: The Last Wish",
    releaseYear: 2022,
    description:
      "Down to the last of his nine lives, Puss in Boots goes looking for a wish that could give him the others back.",
    imageUrl: `${TMDB_IMAGES}/w500/kuf6dutpsT0vSVehic3EZIqkOBt.jpg`,
    streamingService: "Sample Stream",
    streamingUrl: `${TMDB_SITE}/movie/315162/watch?locale=US`,
    reviews: [
      {
        name: "Mara",
        reviewDescription: "Funny, and braver about fear than most dramas.",
        recommendation: true,
      },
      {
        name: "Theo",
        reviewDescription: "The painted look makes every chase a treat.",
        recommendation: true,
      },
      {
        name: "Ines",
        reviewDescription: "My kids loved it. I may have loved it more.",
        recommendation: true,
      },
    ],
  },
  {
    // Not streaming in the region
    id: 804150,
    mediaType: "movie",
    title: "Cocaine Bear",
    releaseYear: 2023,
    description:
      "A black bear finds a lost shipment of cocaine in a Georgia forest, and everyone nearby has a very bad day.",
    imageUrl: `${TMDB_IMAGES}/w500/gOnmaxHo0412UVr1QM5Nekv1xPi.jpg`,
    streamingService: null,
    streamingUrl: null,
    reviews: [
      {
        name: "Mara",
        reviewDescription: "One joke, stretched well past its limit.",
        recommendation: false,
      },
      {
        name: "Theo",
        reviewDescription: "Exactly as silly as the title. Watch with friends.",
        recommendation: true,
      },
      {
        name: "Ines",
        reviewDescription: "Too many characters, not enough bear.",
        recommendation: false,
      },
    ],
  },
  {
    id: 204370,
    mediaType: "tv",
    title: "The Path",
    releaseYear: 2022,
    description:
      "Brisa's life is turned upside down in this long-running Brazilian drama.",
    imageUrl: "/sample-poster.svg",
    streamingService: "Sample Stream",
    streamingUrl: `${TMDB_SITE}/tv/204370/watch?locale=US`,
    reviews: [
      {
        name: "Mara",
        reviewDescription: "Brisa is a lead worth following every night.",
        recommendation: true,
      },
      {
        name: "Theo",
        reviewDescription: "Good start, but the plot circles for weeks.",
        recommendation: false,
      },
      {
        name: "Ines",
        reviewDescription: "Big feelings and a cast that commits.",
        recommendation: true,
      },
    ],
  },
  {
    id: 114294,
    mediaType: "tv",
    title: "Judy Justice",
    releaseYear: 2021,
    description:
      "Judge Judy Sheindlin returns to the courtroom to settle real small-claims cases.",
    imageUrl: "/sample-poster.svg",
    streamingService: "Sample Stream",
    streamingUrl: `${TMDB_SITE}/tv/114294/watch?locale=US`,
    reviews: [
      {
        name: "Mara",
        reviewDescription: "Same format as before. I wanted something new.",
        recommendation: false,
      },
      {
        name: "Theo",
        reviewDescription: "Quick, sharp and easy to dip into.",
        recommendation: true,
      },
      {
        name: "Ines",
        reviewDescription: "Comfort TV for a slow afternoon.",
        recommendation: true,
      },
    ],
  },
  {
    // No reviews
    id: 137206,
    mediaType: "tv",
    title: "Till The End of The Moon",
    releaseYear: 2023,
    description:
      "A young woman travels back in time to stop a future demon lord, then learns about his past.",
    imageUrl: "/sample-poster.svg",
    streamingService: "Sample Stream",
    streamingUrl: `${TMDB_SITE}/tv/137206/watch?locale=US`,
    reviews: [],
  },
];

// For the media page, with the longer reviews from the design.
export const sampleTitleDetails: TitleDetails = {
  id: 677179,
  mediaType: "movie",
  adult: false,
  title: "Creed III",
  description:
    "Adonis Creed has it all until a childhood friend, once a boxing prodigy, comes home from prison and wants his shot at the title.",
  releaseDate: "2023-03-01",
  genreName: ["Drama", "Action"],
  imageUrl: `${TMDB_IMAGES}/w500/cvsXj3I9Q2iyyIo95AecSd1tad7.jpg`,
  backdropUrl: `${TMDB_IMAGES}/w1280/gOIztYywR291pC4k3IpDq7Vj3Kj.jpg`,
  streamingService: "Sample Stream",
  streamingUrl: `${TMDB_SITE}/movie/677179/watch?locale=US`,
  reviews: [
    {
      name: "Mara",
      reviewDescription:
        "The rivalry carries it. You understand both men, so the last fight hurts whoever wins. If you like sports films for the people more than the sport, start here.",
      recommendation: true,
    },
    {
      name: "Theo",
      reviewDescription:
        "Lean and well shot, with fights that tell a story. The middle rushes past a few big moments, but I never wanted to look away.",
      recommendation: true,
    },
    {
      name: "Ines",
      reviewDescription:
        "I missed the warmth of the first two. The training scenes are great, but the family side feels thin, and that was my favorite part of this series.",
      recommendation: false,
    },
  ],
};
