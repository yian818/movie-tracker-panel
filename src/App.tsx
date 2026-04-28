import { useState, useMemo, useEffect, useCallback } from 'react';
import { Container, Grid, Title, Paper, Text, Box, SimpleGrid } from '@mantine/core';
import { IconMovie, IconFilm, IconClock, IconStar } from '@tabler/icons-react';
import { mockMovies } from './data/mockMovies';
import { Movie, FilterState, Stats, LoadingState } from './types';
import { sortBy, calculateProgress } from './utils';
import { MovieCard } from './components/MovieCard';
import { FilterBar } from './components/FilterBar';
import { StatsCard } from './components/StatsCard';
import { EmptyState } from './components/EmptyState';
import { StatsSkeleton, FilterSkeleton, MovieGridSkeleton } from './components/LoadingSkeleton';

const initialFilters: FilterState = {
  category: '全部',
  searchQuery: '',
  sortBy: 'rating',
  watchStatus: '全部'
};

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = useCallback(async () => {
    setLoadingState('loading');
    setError(null);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setMovies(mockMovies);
      setLoadingState('success');
    } catch (err) {
      setError('加载影片数据失败，请刷新页面重试');
      setLoadingState('error');
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  const filteredMovies = useMemo(() => {
    let result = [...movies];
    
    if (filters.category !== '全部') {
      result = result.filter(movie => movie.category === filters.category);
    }
    
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.description.toLowerCase().includes(query)
      );
    }
    
    if (filters.watchStatus === '正在追') {
      result = result.filter(movie => movie.isWatching);
    } else if (filters.watchStatus === '已完成') {
      result = result.filter(movie => 
        movie.progress === 100 || 
        movie.watchedEpisodes === movie.totalEpisodes
      );
    }
    
    result.sort(sortBy[filters.sortBy] as (a: Movie, b: Movie) => number);
    
    return result;
  }, [movies, filters]);

  const handleUpdateProgress = useCallback((movieId: number, watchedEpisodes: number) => {
    setMovies(prev => prev.map(movie => {
      if (movie.id === movieId) {
        const totalEpisodes = movie.totalEpisodes;
        const progress = calculateProgress(watchedEpisodes, totalEpisodes);
        return {
          ...movie,
          watchedEpisodes: Math.min(watchedEpisodes, totalEpisodes),
          progress,
          lastWatched: new Date().toISOString().split('T')[0],
          isWatching: true
        };
      }
      return movie;
    }));
  }, []);

  const handleToggleWatching = useCallback((movieId: number) => {
    setMovies(prev => prev.map(movie => {
      if (movie.id === movieId) {
        return {
          ...movie,
          isWatching: !movie.isWatching,
          lastWatched: !movie.isWatching 
            ? new Date().toISOString().split('T')[0] 
            : movie.lastWatched
        };
      }
      return movie;
    }));
  }, []);

  const stats: Stats = useMemo(() => {
    const watching = movies.filter(m => m.isWatching).length;
    const completed = movies.filter(m => 
      m.progress === 100 || m.watchedEpisodes === m.totalEpisodes
    ).length;
    const totalWatched = movies.reduce((acc, m) => acc + m.watchedEpisodes, 0);
    const avgRating = movies.length > 0
      ? movies.reduce((acc, m) => acc + m.rating, 0) / movies.length
      : 0;
    
    return { watching, completed, totalWatched, avgRating };
  }, [movies]);

  const handleRetry = () => {
    fetchMovies();
  };

  return (
    <Box style={{ minHeight: '100vh', backgroundColor: 'var(--mantine-color-gray-0)' }}>
      <Container size="xl" py={{ base: 'md', sm: 'xl' }}>
        <Box mb={{ base: 'lg', sm: 'xl' }}>
          <Title 
            order={1} 
            mb="xs" 
            c="dark"
            size={{ base: 'h2', sm: 'h1' }}
          >
            影视追剧清单
          </Title>
          <Text c="dimmed" size={{ base: 'sm', sm: 'md' }}>
            管理您的影视观看进度，追踪喜爱的剧集和电影
          </Text>
        </Box>
        
        {loadingState === 'loading' ? (
          <StatsSkeleton />
        ) : (
          <SimpleGrid
            cols={{ base: 2, sm: 4 }}
            spacing="md"
            mb={{ base: 'lg', sm: 'xl' }}
          >
            <StatsCard
              title="总影片数"
              value={movies.length}
              icon={<IconFilm size={24} />}
              color="blue"
            />
            <StatsCard
              title="平均评分"
              value={stats.avgRating.toFixed(1)}
              icon={<IconStar size={24} />}
              color="green"
            />
            <StatsCard
              title="正在追"
              value={stats.watching}
              icon={<IconClock size={24} />}
              color="violet"
            />
            <StatsCard
              title="已完成"
              value={stats.completed}
              icon={<IconMovie size={24} />}
              color="teal"
            />
          </SimpleGrid>
        )}
        
        {loadingState === 'loading' ? (
          <FilterSkeleton />
        ) : (
          <Paper withBorder p={{ base: 'md', sm: 'lg' }} radius="md" mb={{ base: 'lg', sm: 'xl' }}>
            <FilterBar
              filters={filters}
              onFiltersChange={setFilters}
              totalCount={movies.length}
              filteredCount={filteredMovies.length}
            />
          </Paper>
        )}
        
        {loadingState === 'loading' ? (
          <MovieGridSkeleton />
        ) : loadingState === 'error' ? (
          <Paper withBorder p="xl" radius="md">
            <EmptyState
              title="加载失败"
              description={error || '无法加载影片数据，请稍后重试'}
            />
          </Paper>
        ) : filteredMovies.length > 0 ? (
          <Grid gutter={{ base: 'md', sm: 'lg' }}>
            {filteredMovies.map(movie => (
              <Grid.Col
                key={movie.id}
                span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 3 }}
              >
                <MovieCard
                  movie={movie}
                  onUpdateProgress={handleUpdateProgress}
                  onToggleWatching={handleToggleWatching}
                />
              </Grid.Col>
            ))}
          </Grid>
        ) : (
          <EmptyState
            title="没有找到匹配的影片"
            description="请尝试调整筛选条件或搜索关键词"
          />
        )}
      </Container>
    </Box>
  );
}

export default App;
