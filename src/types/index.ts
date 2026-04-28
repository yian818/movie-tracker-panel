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

export interface Stats {
  watching: number;
  completed: number;
  totalWatched: number;
  avgRating: number;
}

export type CategoryColor = Record<MovieCategory, string>;

export interface ProgressTrackerProps {
  watchedEpisodes: number;
  totalEpisodes: number;
  isWatching: boolean;
  lastWatched: string | null;
}

export interface RatingStarsProps {
  value: number;
  userRating: number | null;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
  onUserRatingChange?: (rating: number) => void;
}

export interface MovieCardProps {
  movie: Movie;
  onUpdateProgress?: (movieId: number, watchedEpisodes: number) => void;
  onUpdateRating?: (movieId: number, rating: number) => void;
  onToggleWatching?: (movieId: number) => void;
}

export interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

export interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
}

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';
