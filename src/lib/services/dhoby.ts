import { MediaType, TitleDetails, TitleListResponse } from "@/lib/types";

const BASE_URL = "http://localhost:8000";

export class Dhoby {
  private readonly baseUrl: string;

  constructor(baseUrl = process.env.DHOBY_BASE_URL || BASE_URL) {
    this.baseUrl = baseUrl;
  }

  // Every call goes through here, so errors are handled in one place.
  // Returns null when the API answers 404.
  private async get<T>(path: string, region?: string): Promise<T | null> {
    const query = region ? `?${new URLSearchParams({ region })}` : "";
    const url = `${this.baseUrl}${path}${query}`;

    let response: Response;
    try {
      response = await fetch(url);
    } catch (error) {
      // No answer at all, for example because the API isn't running
      throw new Error(`DHOBY: could not reach ${url}`, { cause: error });
    }

    if (response.status === 404) return null;

    if (!response.ok) {
      const body = await response.text();
      throw new Error(`DHOBY: GET ${url} returned ${response.status}: ${body}`);
    }

    return response.json();
  }

  async getAllMedia(region?: string): Promise<TitleListResponse> {
    const [movies, tvShows] = await Promise.all([
      this.get<TitleListResponse>("/movies", region),
      this.get<TitleListResponse>("/television", region),
    ]);

    if (!movies || !tvShows) {
      throw new Error(`DHOBY: list endpoints not found at ${this.baseUrl}`);
    }

    return { results: [...movies.results, ...tvShows.results] };
  }

  async getMediaById(
    mediaType: MediaType,
    id: string,
    region?: string,
  ): Promise<TitleDetails | null> {
    return this.get<TitleDetails>(`/media/${mediaType}/${id}`, region);
  }
}

export const dhobyService = new Dhoby();
