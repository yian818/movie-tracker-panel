import { Card, Image, Text, Badge, Button, Group, ActionIcon, Tooltip, Modal, Box } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconMovie, IconPlayerPlay, IconEyePlus, IconInfoCircle } from '@tabler/icons-react';
import { Movie } from '../types/movie';
import { RatingStars } from './RatingStars';
import { ProgressTracker } from './ProgressTracker';

interface MovieCardProps {
  movie: Movie;
  onUpdateProgress?: (movieId: number, watchedEpisodes: number) => void;
  onUpdateRating?: (movieId: number, rating: number) => void;
  onToggleWatching?: (movieId: number) => void;
}

export function MovieCard({
  movie,
  onUpdateProgress,
  onUpdateRating,
  onToggleWatching
}: MovieCardProps) {
  const [opened, { open, close }] = useDisclosure(false);
  
  const handleWatchEpisode = () => {
    if (movie.watchedEpisodes < movie.totalEpisodes) {
      onUpdateProgress?.(movie.id, movie.watchedEpisodes + 1);
    }
  };
  
  const getCategoryColor = (category: string): string => {
    const colors: Record<string, string> = {
      '动作': 'red',
      '喜剧': 'yellow',
      '剧情': 'blue',
      '科幻': 'violet',
      '恐怖': 'dark',
      '爱情': 'pink',
      '动漫': 'cyan',
      '纪录片': 'green'
    };
    return colors[category] || 'gray';
  };
  
  return (
    <>
      <Card
        shadow="sm"
        padding="lg"
        radius="md"
        withBorder
        h="100%"
        style={{
          display: 'flex',
          flexDirection: 'column',
          transition: 'transform 0.2s ease, box-shadow 0.2s ease'
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--mantine-shadow-md)';
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'var(--mantine-shadow-sm)';
        }}
      >
        <Card.Section mb="md">
          <div style={{ position: 'relative', paddingTop: '150%' }}>
            <Image
              src={movie.poster}
              alt={movie.title}
              fit="cover"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%'
              }}
            />
            {movie.isWatching && (
              <Badge
                color="blue"
                size="lg"
                style={{
                  position: 'absolute',
                  top: 8,
                  left: 8
                }}
              >
                正在追
              </Badge>
            )}
            <Tooltip label="查看详情">
              <ActionIcon
                variant="white"
                size="lg"
                radius="xl"
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8
                }}
                onClick={open}
              >
                <IconInfoCircle size={18} />
              </ActionIcon>
            </Tooltip>
          </div>
        </Card.Section>
        
        <Group justify="space-between" mb="xs">
          <Text fw={600} size="md" lineClamp={1}>
            {movie.title}
          </Text>
          <Badge color={getCategoryColor(movie.category)}>
            {movie.category}
          </Badge>
        </Group>
        
        <Group mb="md">
          <RatingStars
            value={movie.rating}
            userRating={movie.userRating}
            size="sm"
          />
          <Text size="xs" c="dimmed">
            {movie.releaseYear}
          </Text>
        </Group>
        
        <Box style={{ flexGrow: 1 }} mb="md">
          <Text size="sm" c="dimmed" lineClamp={3}>
            {movie.description}
          </Text>
        </Box>
        
        <Box mb="md">
          <ProgressTracker
            watchedEpisodes={movie.watchedEpisodes}
            totalEpisodes={movie.totalEpisodes}
            isWatching={movie.isWatching}
            lastWatched={movie.lastWatched}
          />
        </Box>
        
        <Group grow>
          {movie.watchedEpisodes < movie.totalEpisodes && (
            <Tooltip label={`观看第 ${movie.watchedEpisodes + 1} 集`}>
              <Button
                leftSection={<IconPlayerPlay size={16} />}
                size="sm"
                onClick={handleWatchEpisode}
                fullWidth
              >
                继续观看
              </Button>
            </Tooltip>
          )}
          
          {movie.watchedEpisodes < movie.totalEpisodes && !movie.isWatching && (
            <Tooltip label="添加到追剧列表">
              <ActionIcon
                variant="light"
                color="blue"
                size="lg"
                onClick={() => onToggleWatching?.(movie.id)}
              >
                <IconEyePlus size={18} />
              </ActionIcon>
            </Tooltip>
          )}
          
          {movie.watchedEpisodes >= movie.totalEpisodes && (
            <Button
              leftSection={<IconMovie size={16} />}
              size="sm"
              variant="light"
              color="green"
              fullWidth
            >
              已完成
            </Button>
          )}
        </Group>
      </Card>
      
      <Modal
        opened={opened}
        onClose={close}
        title={movie.title}
        size="lg"
      >
        <Group mb="md" align="flex-start">
          <Image
            src={movie.poster}
            alt={movie.title}
            width={150}
            radius="md"
          />
          <Box style={{ flexGrow: 1 }}>
            <Group mb="xs">
              <Badge color={getCategoryColor(movie.category)} size="lg">
                {movie.category}
              </Badge>
              <Text size="sm">{movie.releaseYear}</Text>
            </Group>
            
            <RatingStars
              value={movie.rating}
              userRating={movie.userRating}
              size="md"
            />
            
            <Box mt="md">
              <ProgressTracker
                watchedEpisodes={movie.watchedEpisodes}
                totalEpisodes={movie.totalEpisodes}
                isWatching={movie.isWatching}
                lastWatched={movie.lastWatched}
              />
            </Box>
          </Box>
        </Group>
        
        <Text size="sm" lineHeight={1.8}>
          {movie.description}
        </Text>
      </Modal>
    </>
  );
}
