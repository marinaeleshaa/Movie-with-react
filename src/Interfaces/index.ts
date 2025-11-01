export interface IMovie {
  adult?: boolean;
  backdrop_path?: string;
  genre_ids?: number[];
  id: string;
  original_language?: string;
  original_title?: string;
  overview?: string;
  popularity?: number;
  poster_path: string;
  release_date?: string;
  title: string;
  video?: boolean;
  vote_average?: number | null;
  vote_count?: number;
}

export interface IUser {
  name: string;
  password: string;
  email: string;
  age: number |null;
  skills: string[];
  comment: string;
  role: "user" | "admin";
}
