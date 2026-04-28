import { useState, useMemo } from 'react';
import { Container, Grid, Title, Paper, Text, Box, SimpleGrid, ThemeIcon } from '@mantine/core';
import { IconMovie, IconFilm, IconClock, IconStar } from '@tabler/icons-react';
import { mockMovies } from './data/mockMovies';
import { Movie, FilterState } from './types/movie';
import { MovieCard } from './components/MovieCard';
import { FilterBar } from './components/FilterBar';

function App() {
  const [movies, setMovies] = useState<Movie[]>(mockMovies);
  const [filters, setFilters] = useState<FilterState>({
    category: '全部',
    searchQuery: '',
    sortBy: 'rating',
    watchStatus: '全部'
  });
  
  const filteredMovies = useMemo(() => {
    let result = [...movies];
    
    // 按分类筛选
    if (filters.category !== '全部') {
      result = result.filter(movie => movie.category === filters.category);
    }
    
    // 按搜索词筛选
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.description.toLowerCase().includes(query)
      );
    }
    
    // 按观看状态筛选
    if (filters.watchStatus === '正在追') {
      result = result.filter(movie => movie.isWatching);
    } else if (filters.watchStatus === '已完成') {
      result = result.filter(movie => movie.progress === 100);
    }
    
    // 排序
    result.sort((a, b) => {
      switch (filters.sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'progress':
          return (b.progress || (b.watchedEpisodes / b.totalEpisodes) * 100) - 
                 (a.progress || (a.watchedEpisodes / a.totalEpisodes) * 100);
        case 'title':
          return a.title.localeCompare(b.title, 'zh-CN');
        case 'releaseYear':
          return b.releaseYear - a.releaseYear;
        default:
          return 0;
      }
    });
    
    return result;
  }, [movies, filters]);
  
  const handleUpdateProgress = (movieId: number, watchedEpisodes: number) => {
    setMovies(prev => prev.map(movie => {
      if (movie.id === movieId) {
        const totalEpisodes = movie.totalEpisodes;
        const progress = (watchedEpisodes / totalEpisodes) * 100;
        return {
          ...movie,
          watchedEpisodes: Math.min(watchedEpisodes, totalEpisodes),
          progress: Math.min(progress, 100),
          lastWatched: new Date().toISOString().split('T')[0],
          isWatching: true
        };
      }
      return movie;
    }));
  };
  
  const handleToggleWatching = (movieId: number) => {
    setMovies(prev => prev.map(movie => {
      if (movie.id === movieId) {
        return {
          ...movie,
          isWatching: !movie.isWatching,
          lastWatched: !movie.isWatching ? new Date().toISOString().split('T')[0] : movie.lastWatched
        };
      }
      return movie;
    }));
  };
  
  const stats = useMemo(() => {
    const watching = movies.filter(m => m.isWatching).length;
    const completed = movies.filter(m => m.progress === 100 || m.watchedEpisodes === m.totalEpisodes).length;
    const totalWatched = movies.reduce((acc, m) => acc + m.watchedEpisodes, 0);
    const avgRating = movies.length > 0
      ? movies.reduce((acc, m) => acc + m.rating, 0) / movies.length
      : 0;
    
    return { watching, completed, totalWatched, avgRating };
  }, [movies]);
  
  return (
    <Box style={{ minHeight: '100vh', backgroundColor: 'var(--mantine-color-gray-0)' }}>
      <Container size="xl" py="xl">
        <Box mb="xl">
          <Title order={1} mb="xs" c="dark">
            影视追剧清单
          </Title>
          <Text c="dimmed">
            管理您的影视观看进度，追踪喜爱的剧集和电影
          </Text>
        </Box>
        
        <SimpleGrid
          cols={{ base: 2, sm: 4 }}
          spacing="md"
          mb="xl"
        >
          <Paper withBorder p="md" radius="md">
            <Group gap="md">
              <ThemeIcon color="blue" size="xl" radius="md">
                <IconFilm size={24} />
              </ThemeIcon>
              <div>
                <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>
                  总影片数
                </Text>
                <Text fz="xl" fw={700}>
                  {movies.length}
                </Text>
              </div>
            </Group>
          </Paper>
          
          <Paper withBorder p="md" radius="md">
            <Group gap="md">
              <ThemeIcon color="green" size="xl" radius="md">
                <IconStar size={24} />
              </ThemeIcon>
              <div>
                <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>
                  平均评分
                </Text>
                <Text fz="xl" fw={700}>
                  {stats.avgRating.toFixed(1)}
                </Text>
              </div>
            </Group>
          </Paper>
          
          <Paper withBorder p="md" radius="md">
            <Group gap="md">
              <ThemeIcon color="violet" size="xl" radius="md">
                <IconClock size={24} />
              </ThemeIcon>
              <div>
                <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>
                  正在追
                </Text>
                <Text fz="xl" fw={700}>
                  {stats.watching}
                </Text>
              </div>
            </Group>
          </Paper>
          
          <Paper withBorder p="md" radius="md">
            <Group gap="md">
              <ThemeIcon color="teal" size="xl" radius="md">
                <IconMovie size={24} />
              </ThemeIcon>
              <div>
                <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>
                  已完成
                </Text>
                <Text fz="xl" fw={700}>
                  {stats.completed}
                </Text>
              </div>
            </Group>
          </Paper>
        </SimpleGrid>
        
        <Paper withBorder p="lg" radius="md" mb="xl">
          <FilterBar
            filters={filters}
            onFiltersChange={setFilters}
            totalCount={movies.length}
            filteredCount={filteredMovies.length}
          />
        </Paper>
        
        {filteredMovies.length > 0 ? (
          <Grid gutter="lg">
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
          <Paper withBorder p="xl" radius="md" ta="center">
            <ThemeIcon size="xl" radius="xl" color="gray" mb="md">
              <IconMovie size={40} />
            </ThemeIcon>
            <Text fw={600} mb="xs">
              没有找到匹配的影片
            </Text>
            <Text c="dimmed" size="sm">
              请尝试调整筛选条件或搜索关键词
            </Text>
          </Paper>
        )}
      </Container>
    </Box>
  );
}

export default App;
