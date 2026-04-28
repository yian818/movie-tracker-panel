import { Progress, Text, Group, Badge } from '@mantine/core';
import { IconEye } from '@tabler/icons-react';

interface ProgressTrackerProps {
  watchedEpisodes: number;
  totalEpisodes: number;
  isWatching: boolean;
  lastWatched: string | null;
}

export function ProgressTracker({
  watchedEpisodes,
  totalEpisodes,
  isWatching,
  lastWatched
}: ProgressTrackerProps) {
  const progress = totalEpisodes > 0 ? (watchedEpisodes / totalEpisodes) * 100 : 0;
  const isComplete = progress === 100;
  
  return (
    <div>
      <Group justify="space-between" mb={4}>
        <Group gap={4}>
          <IconEye size={14} stroke={1.5} />
          <Text size="sm" fw={500}>
            {watchedEpisodes}/{totalEpisodes} 集
          </Text>
        </Group>
        <Group gap={4}>
          {isComplete ? (
            <Badge color="green" size="sm">已完成</Badge>
          ) : isWatching ? (
            <Badge color="blue" size="sm">正在追</Badge>
          ) : null}
        </Group>
      </Group>
      
      <Progress
        value={progress}
        size="sm"
        radius="sm"
        color={isComplete ? 'green' : 'blue'}
      />
      
      {lastWatched && !isComplete && (
        <Text size="xs" c="dimmed" mt={4}>
          上次观看: {new Date(lastWatched).toLocaleDateString('zh-CN')}
        </Text>
      )}
    </div>
  );
}
