// Shapes of our backend's responses. Field names match the API doc.

export type MediaType = "movie" | "tv";

export type Review = {
  name: string;
  reviewDescription: string;
  recommendation: boolean;
};

// The fields every endpoint returns for a title.
type TitleBase = {
  id: number; // TMDB id. Only unique together with mediaType
  mediaType: MediaType;
  title: string;
  description: string;
  imageUrl: string;
  backdropUrl: string;
  streamingService: string | null; // null when not streaming in the region
  streamingUrl: string | null; // null when not streaming in the region
  reviews: Review[]; // Empty when nobody in the Benchmark reviewed it
};

// One title from GET /movies or GET /television.
export type TitleSummary = TitleBase & {
  releaseYear: number;
  releaseDate: string | null; // null when TMDB has no date
};

// The full response of GET /movies and GET /television.
export type TitleListResponse = {
  results: TitleSummary[];
};

// The response of /media/{mediaType}/{id}.
export type TitleDetails = TitleBase & {
  adult: boolean;
  releaseDate: string; // For example "2023-03-08"
  genreName: string[];
};
