import { Group, Rating as MantineRating, Text } from '@mantine/core';
import { IconStar } from '@tabler/icons-react';

interface RatingStarsProps {
  value: number;
  userRating: number | null;
  size?: 'sm' | 'md' | 'lg';
  readOnly?: boolean;
  onUserRatingChange?: (rating: number) => void;
}

export function RatingStars({
  value,
  userRating,
  size = 'sm',
  readOnly = true,
  onUserRatingChange
}: RatingStarsProps) {
  const iconSize = size === 'sm' ? 14 : size === 'md' ? 18 : 22;
  
  return (
    <Group gap={4}>
      <MantineRating
        value={value}
        readOnly={readOnly}
        size={size}
        fractions={2}
      />
      <Text size={size === 'sm' ? 'xs' : 'sm'} c="dimmed">
        {value.toFixed(1)}
      </Text>
      {userRating !== null && (
        <Text size={size === 'sm' ? 'xs' : 'sm'} c="blue">
          (我的: {userRating})
        </Text>
      )}
    </Group>
  );
}
