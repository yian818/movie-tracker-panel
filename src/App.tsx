import { useState, useMemo, useCallback, useRef } from 'react';
import { Container, Grid, Title, Paper, Text, Box, SimpleGrid, Group } from '@mantine/core';
import { IconMovie, IconFilm, IconClock, IconStar, IconRefresh } from '@tabler/icons-react';
import { mockMovies } from './data/mockMovies';
import { Movie, FilterState, Stats } from './types';
import { sortBy, calculateProgress, categories } from './utils';
import { useAsync, useDebounce } from './hooks/useAsync';
import { useNotification } from './contexts/NotificationContext';
import { MovieCard } from './components/MovieCard';
import { FilterBar } from './components/FilterBar';
import { StatsCard } from './components/StatsCard';
import { ErrorState, NoResultsState } from './components/EmptyState';
import { StatsSkeleton, FilterSkeleton, MovieGridSkeleton } from './components/LoadingSkeleton';

const initialFilters: FilterState = {
  category: '全部',
  searchQuery: '',
  sortBy: 'rating',
  watchStatus: '全部'
};

function App() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [movies, setMovies] = useState<Movie[]>([]);
  const { showSuccess, showError, showInfo } = useNotification();
  const retryCountRef = useRef(0);
  const isInitialMountRef = useRef(true);

  const debouncedSearchQuery = useDebounce(filters.searchQuery, 200);

  const fetchMovies = useCallback(async (signal?: AbortSignal): Promise<Movie[]> => {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    await new Promise(resolve => setTimeout(resolve, 600));

    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    return mockMovies;
  }, []);

  const {
    data: fetchedMovies,
    loading,
    error: fetchError,
    isFetching,
    refetch,
    mutate: mutateMovies,
    cancel: cancelFetch,
  } = useAsync(fetchMovies, {
    minLoadingTime: 400,
    retryCount: 2,
    retryDelay: 1500,
  });

  const handleRefetch = useCallback(async () => {
    retryCountRef.current += 1;
    showInfo(`正在重新加载数据... (第 ${retryCountRef.current} 次)`);
    
    try {
      await refetch();
      showSuccess('数据加载成功');
      retryCountRef.current = 0;
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      showError(err instanceof Error ? err.message : '加载失败，请重试');
    }
  }, [refetch, showSuccess, showError, showInfo]);

  const filteredMovies = useMemo(() => {
    const data = movies.length > 0 ? movies : (fetchedMovies || []);
    
    let result = [...data];
    
    if (filters.category !== '全部') {
      result = result.filter(movie => movie.category === filters.category);
    }
    
    if (debouncedSearchQuery) {
      const query = debouncedSearchQuery.toLowerCase();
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
  }, [movies, fetchedMovies, filters, debouncedSearchQuery]);

  const stats: Stats = useMemo(() => {
    const data = movies.length > 0 ? movies : (fetchedMovies || []);
    
    const watching = data.filter(m => m.isWatching).length;
    const completed = data.filter(m => 
      m.progress === 100 || m.watchedEpisodes === m.totalEpisodes
    ).length;
    const totalWatched = data.reduce((acc, m) => acc + m.watchedEpisodes, 0);
    const avgRating = data.length > 0
      ? data.reduce((acc, m) => acc + m.rating, 0) / data.length
      : 0;
    
    return { watching, completed, totalWatched, avgRating };
  }, [movies, fetchedMovies]);

  const handleUpdateProgress = useCallback((movieId: number, watchedEpisodes: number) => {
    const updateFn = (prevMovies: Movie[]): Movie[] => {
      return prevMovies.map(movie => {
        if (movie.id === movieId) {
          const totalEpisodes = movie.totalEpisodes;
          const newWatched = Math.min(watchedEpisodes, totalEpisodes);
          const progress = calculateProgress(newWatched, totalEpisodes);
          const isCompleted = newWatched >= totalEpisodes;
          
          if (isCompleted && movie.watchedEpisodes < totalEpisodes) {
            showSuccess(`🎉 恭喜！《${movie.title}》已追完！`);
          }
          
          return {
            ...movie,
            watchedEpisodes: newWatched,
            progress,
            lastWatched: new Date().toISOString().split('T')[0],
            isWatching: true,
          };
        }
        return movie;
      });
    };

    if (movies.length > 0) {
      setMovies(updateFn);
    } else if (fetchedMovies) {
      mutateMovies(updateFn);
    }
  }, [movies, fetchedMovies, mutateMovies, showSuccess]);

  const handleToggleWatching = useCallback((movieId: number) => {
    const updateFn = (prevMovies: Movie[]): Movie[] => {
      return prevMovies.map(movie => {
        if (movie.id === movieId) {
          const newIsWatching = !movie.isWatching;
          
          if (newIsWatching) {
            showInfo(`已将《${movie.title}》添加到追剧列表`);
          } else {
            showInfo(`已将《${movie.title}》从追剧列表移除`);
          }
          
          return {
            ...movie,
            isWatching: newIsWatching,
            lastWatched: newIsWatching 
              ? new Date().toISOString().split('T')[0] 
              : movie.lastWatched,
          };
        }
        return movie;
      });
    };

    if (movies.length > 0) {
      setMovies(updateFn);
    } else if (fetchedMovies) {
      mutateMovies(updateFn);
    }
  }, [movies, fetchedMovies, mutateMovies, showInfo]);

  const displayData = movies.length > 0 ? movies : (fetchedMovies || []);

  return (
    <Box style={{ minHeight: '100vh', backgroundColor: 'var(--mantine-color-gray-0)' }}>
      <Container size="xl" py={{ base: 'md', sm: 'xl' }}>
        <Box mb={{ base: 'lg', sm: 'xl' }}>
          <Group justify="space-between" align="flex-start">
            <Box>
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
            
            {(loading || isFetching) && (
              <Text size="xs" c="blue" fw={500}>
                正在加载...
              </Text>
            )}
          </Group>
        </Box>
        
        {loading ? (
          <StatsSkeleton />
        ) : (
          <SimpleGrid
            cols={{ base: 2, sm: 4 }}
            spacing="md"
            mb={{ base: 'lg', sm: 'xl' }}
          >
            <StatsCard
              title="总影片数"
              value={displayData.length}
              icon={<IconFilm size={24} />}
              color="blue"
            />
            <StatsCard
              title="平均评分"
              value={displayData.length > 0 ? stats.avgRating.toFixed(1) : '-'}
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
        
        {loading ? (
          <FilterSkeleton />
        ) : (
          <Paper withBorder p={{ base: 'md', sm: 'lg' }} radius="md" mb={{ base: 'lg', sm: 'xl' }}>
            <FilterBar
              filters={filters}
              onFiltersChange={setFilters}
              totalCount={displayData.length}
              filteredCount={filteredMovies.length}
            />
          </Paper>
        )}
        
        {loading ? (
          <MovieGridSkeleton />
        ) : fetchError ? (
          <ErrorState 
            error={fetchError} 
            onRetry={handleRefetch}
          />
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
          <NoResultsState 
            query={debouncedSearchQuery || undefined}
          />
        )}
      </Container>
    </Box>
  );
}

export default App;
