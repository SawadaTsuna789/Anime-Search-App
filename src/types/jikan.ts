export interface Anime {
  mal_id: number;
  url: string;
  images: {
    jpg: {
      image_url: string;
      large_image_url: string;
    };
  };
  title: string;
  title_english: string;
  type: string;
  episodes: number | null;
  status: string;
  score: number | null;
  synopsis: string | null;
  year: number | null;
  genres: { name: string }[];
}

export interface Pagination {
  last_visible_page: number;
  has_next_page: boolean;
  current_page: number;
  items: {
    count: number;
    total: number;
    per_page: number;
  };
}

export interface JikanResponse<T> {
  data: T;
  pagination: Pagination;
}