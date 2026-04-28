import { Paper, Text, ThemeIcon, Center, Button, Group, Box } from '@mantine/core';
import { IconMovie, IconRefresh, IconSearch } from '@tabler/icons-react';
import { EmptyStateProps } from '../types';

interface EmptyStateVariantProps extends EmptyStateProps {
  variant?: 'error' | 'empty' | 'not-found';
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  variant = 'empty'
}: EmptyStateVariantProps) {
  const defaultIcon = {
    error: <IconRefresh size={40} />,
    empty: <IconMovie size={40} />,
    'not-found': <IconSearch size={40} />,
  };

  const defaultColor = {
    error: 'red',
    empty: 'gray',
    'not-found': 'gray',
  };

  return (
    <Paper 
      withBorder 
      p="xl" 
      radius="md"
      style={{ minHeight: 300 }}
    >
      <Center style={{ flexDirection: 'column', height: '100%' }}>
        <ThemeIcon 
          size="xl" 
          radius="xl" 
          color={defaultColor[variant]} 
          mb="md"
          variant="light"
        >
          {icon || defaultIcon[variant]}
        </ThemeIcon>
        
        <Text fw={600} mb="xs" ta="center" size="lg">
          {title}
        </Text>
        
        <Text c="dimmed" size="sm" ta="center" mb={action ? "md" : 0}>
          {description}
        </Text>
        
        {action && (
          <Box mt="md">
            <Button
              leftSection={
                variant === 'error' ? <IconRefresh size={16} /> : null
              }
              onClick={action.onClick}
              variant={variant === 'error' ? 'filled' : 'light'}
              color={variant === 'error' ? 'red' : 'blue'}
              loading={false}
            >
              {action.label}
            </Button>
          </Box>
        )}
      </Center>
    </Paper>
  );
}

export function ErrorState({
  error,
  onRetry
}: {
  error: string | null;
  onRetry: () => void;
}) {
  return (
    <EmptyState
      title="加载失败"
      description={error || '无法加载影片数据，请稍后重试'}
      variant="error"
      action={{
        label: '重新加载',
        onClick: onRetry
      }}
    />
  );
}

export function NoResultsState({
  query
}: {
  query?: string;
}) {
  return (
    <EmptyState
      title="没有找到匹配的影片"
      description={query 
        ? `没有找到与 "${query}" 相关的影片，请尝试其他关键词` 
        : '请尝试调整筛选条件或搜索关键词'
      }
      variant="not-found"
    />
  );
}
