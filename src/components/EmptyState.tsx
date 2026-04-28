import { Paper, Text, ThemeIcon, Center } from '@mantine/core';
import { IconMovie } from '@tabler/icons-react';
import { EmptyStateProps } from '../types';

export function EmptyState({
  title,
  description,
  icon
}: EmptyStateProps) {
  return (
    <Paper withBorder p="xl" radius="md">
      <Center style={{ flexDirection: 'column' }}>
        <ThemeIcon size="xl" radius="xl" color="gray" mb="md">
          {icon || <IconMovie size={40} />}
        </ThemeIcon>
        <Text fw={600} mb="xs" ta="center">
          {title}
        </Text>
        <Text c="dimmed" size="sm" ta="center">
          {description}
        </Text>
      </Center>
    </Paper>
  );
}
