import { Group, Rating as MantineRating, Text } from '@mantine/core';
import { IconStar } from '@tabler/icons-react';
import { RatingStarsProps } from '../types';

const sizeMap = {
  sm: { iconSize: 14, textSize: 'xs' as const },
  md: { iconSize: 18, textSize: 'sm' as const },
  lg: { iconSize: 22, textSize: 'md' as const }
};

export function RatingStars({
  value,
  userRating,
  size = 'sm',
  readOnly = true,
  onUserRatingChange
}: RatingStarsProps) {
  const { iconSize, textSize } = sizeMap[size];
  
  return (
    <Group gap="xs" wrap="nowrap">
      <MantineRating
        value={value}
        readOnly={readOnly}
        size={size}
        fractions={2}
      />
      <Text size={textSize} c="dimmed" fw={500}>
        {value.toFixed(1)}
      </Text>
      {userRating !== null && (
        <Text size={textSize} c="blue" fw={500}>
          (我的: {userRating})
        </Text>
      )}
    </Group>
  );
}
