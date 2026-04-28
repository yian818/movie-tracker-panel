import { MovieCategory, CategoryColor } from '../types';

export const categories: MovieCategory[] = [
  '动作', '喜剧', '剧情', '科幻', '恐怖', '爱情', '动漫', '纪录片'
];

export const categoryColors: CategoryColor = {
  '动作': 'red',
  '喜剧': 'yellow',
  '剧情': 'blue',
  '科幻': 'violet',
  '恐怖': 'dark',
  '爱情': 'pink',
  '动漫': 'cyan',
  '纪录片': 'green'
};

export const getCategoryColor = (category: MovieCategory): string => {
  return categoryColors[category] || 'gray';
};

export const calculateProgress = (watched: number, total: number): number => {
  if (total <= 0) return 0;
  return Math.min((watched / total) * 100, 100);
};

export const formatDate = (dateString: string | null): string => {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const sortBy = {
  rating: (a: { rating: number }, b: { rating: number }) => b.rating - a.rating,
  progress: (a: { watchedEpisodes: number; totalEpisodes: number }, b: { watchedEpisodes: number; totalEpisodes: number }) => {
    const progressA = calculateProgress(a.watchedEpisodes, a.totalEpisodes);
    const progressB = calculateProgress(b.watchedEpisodes, b.totalEpisodes);
    return progressB - progressA;
  },
  title: (a: { title: string }, b: { title: string }) => a.title.localeCompare(b.title, 'zh-CN'),
  releaseYear: (a: { releaseYear: number }, b: { releaseYear: number }) => b.releaseYear - a.releaseYear
};
