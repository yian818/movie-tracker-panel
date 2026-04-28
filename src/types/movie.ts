export interface Movie {
  id: number;
  title: string;
  poster: string;
  category: MovieCategory;
  rating: number;
  userRating: number | null;
  progress: number;
  totalEpisodes: number;
  watchedEpisodes: number;
  description: string;
  releaseYear: number;
  isWatching: boolean;
  lastWatched: string | null;
}

export type MovieCategory = 
  | '动作' 
  | '喜剧' 
  | '剧情' 
  | '科幻' 
  | '恐怖' 
  | '爱情' 
  | '动漫' 
  | '纪录片';

export interface FilterState {
  category: MovieCategory | '全部';
  searchQuery: string;
  sortBy: 'rating' | 'progress' | 'title' | 'releaseYear';
  watchStatus: '全部' | '正在追' | '已完成';
}
