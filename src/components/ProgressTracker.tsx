import { Progress, Text, Group, Badge } from '@mantine/core';
import { IconEye } from '@tabler/icons-react';
import { ProgressTrackerProps } from '../types';
import { calculateProgress, formatDate } from '../utils';

export function ProgressTracker({
  watchedEpisodes,
  totalEpisodes,
  isWatching,
  lastWatched
}: ProgressTrackerProps) {
  const progress = calculateProgress(watchedEpisodes, totalEpisodes);
  const isComplete = progress === 100;
  
  return (
    <div>
      <Group justify="space-between" mb="xs" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          <IconEye size={14} stroke={1.5} />
          <Text size="sm" fw={500} truncate>
            {watchedEpisodes}/{totalEpisodes} 集
          </Text>
        </Group>
        <Group gap="xs">
          {isComplete ? (
            <Badge color="green" size="sm" variant="light">
              已完成
            </Badge>
          ) : isWatching ? (
            <Badge color="blue" size="sm" variant="light">
              正在追
            </Badge>
          ) : null}
        </Group>
      </Group>
      
      <Progress
        value={progress}
        size="sm"
        radius="sm"
        color={isComplete ? 'green' : 'blue'}
        mb={lastWatched && !isComplete ? "xs" : 0}
      />
      
      {lastWatched && !isComplete && (
        <Text size="xs" c="dimmed">
          上次观看: {formatDate(lastWatched)}
        </Text>
      )}
    </div>
  );
}
