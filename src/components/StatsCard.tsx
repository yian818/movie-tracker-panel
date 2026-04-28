import { Paper, Group, Text, ThemeIcon } from '@mantine/core';
import { StatsCardProps } from '../types';

export function StatsCard({ title, value, icon, color }: StatsCardProps) {
  return (
    <Paper withBorder p="md" radius="md">
      <Group gap="md">
        <ThemeIcon color={color} size="xl" radius="md">
          {icon}
        </ThemeIcon>
        <div>
          <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>
            {title}
          </Text>
          <Text fz="xl" fw={700}>
            {value}
          </Text>
        </div>
      </Group>
    </Paper>
  );
}
