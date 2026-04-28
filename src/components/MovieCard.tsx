import { Card, Image, Text, Badge, Button, Group, ActionIcon, Tooltip, Modal, Box, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconMovie, IconPlayerPlay, IconEyePlus, IconInfoCircle } from '@tabler/icons-react';
import { MovieCardProps, Movie } from '../types';
import { getCategoryColor } from '../utils';
import { RatingStars } from './RatingStars';
import { ProgressTracker } from './ProgressTracker';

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

  const isComplete = movie.watchedEpisodes >= movie.totalEpisodes;
  const categoryColor = getCategoryColor(movie.category);
  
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
          <Box style={{ position: 'relative', paddingTop: '150%' }}>
            <Image
              src={movie.poster}
              alt={movie.title}
              fit="cover"
              fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='150' viewBox='0 0 100 150'%3E%3Crect fill='%23e2e8f0' width='100' height='150'/%3E%3Ctext x='50' y='75' text-anchor='middle' fill='%2394a3b8' font-size='12'%3E暂无海报%3C/text%3E%3C/svg%3E"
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
          </Box>
        </Card.Section>
        
        <Group justify="space-between" mb="xs" wrap="nowrap">
          <Text fw={600} size="md" lineClamp={1} style={{ flexShrink: 1 }}>
            {movie.title}
          </Text>
          <Badge color={categoryColor} variant="light" style={{ flexShrink: 0 }}>
            {movie.category}
          </Badge>
        </Group>
        
        <Group mb="md" wrap="nowrap">
          <RatingStars
            value={movie.rating}
            userRating={movie.userRating}
            size="sm"
          />
          <Text size="xs" c="dimmed" style={{ flexShrink: 0 }}>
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
        
        <Group grow wrap="nowrap">
          {!isComplete ? (
            <>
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
              
              {!movie.isWatching && (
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
            </>
          ) : (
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
      
      <MovieDetailModal
        movie={movie}
        opened={opened}
        onClose={close}
      />
    </>
  );
}

interface MovieDetailModalProps {
  movie: Movie;
  opened: boolean;
  onClose: () => void;
}

function MovieDetailModal({ movie, opened, onClose }: MovieDetailModalProps) {
  const categoryColor = getCategoryColor(movie.category);
  
  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={movie.title}
      size={{ base: '100%', sm: 'lg' }}
      centered
      padding={{ base: 'md', sm: 'xl' }}
    >
      <Stack gap="lg">
        <Group gap="lg" align="flex-start" wrap={{ base: 'wrap', sm: 'nowrap' }}>
          <Image
            src={movie.poster}
            alt={movie.title}
            width={{ base: '100%', sm: 150 }}
            h={{ base: 220, sm: 220 }}
            radius="md"
            fit="cover"
            fallbackSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='150' viewBox='0 0 100 150'%3E%3Crect fill='%23e2e8f0' width='100' height='150'/%3E%3Ctext x='50' y='75' text-anchor='middle' fill='%2394a3b8' font-size='12'%3E暂无海报%3C/text%3E%3C/svg%3E"
          />
          
          <Stack gap="sm" style={{ flexGrow: 1, minWidth: 0 }}>
            <Group gap="xs" wrap="wrap">
              <Badge color={categoryColor} size="lg" variant="light">
                {movie.category}
              </Badge>
              <Text size="sm" c="dimmed">
                {movie.releaseYear}
              </Text>
            </Group>
            
            <RatingStars
              value={movie.rating}
              userRating={movie.userRating}
              size="md"
            />
            
            <ProgressTracker
              watchedEpisodes={movie.watchedEpisodes}
              totalEpisodes={movie.totalEpisodes}
              isWatching={movie.isWatching}
              lastWatched={movie.lastWatched}
            />
          </Stack>
        </Group>
        
        <Box>
          <Text fw={600} mb="xs">剧情简介</Text>
          <Text size="sm" lineHeight={1.8} style={{ whiteSpace: 'pre-line' }}>
            {movie.description}
          </Text>
        </Box>
      </Stack>
    </Modal>
  );
}
