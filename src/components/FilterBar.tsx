import { Group, Select, TextInput, SegmentedControl, Badge, Stack, Box } from '@mantine/core';
import { IconSearch, IconFilter } from '@tabler/icons-react';
import { FilterBarProps, FilterState, MovieCategory } from '../types';
import { categories } from '../utils';

const categoryOptions = [
  { value: '全部', label: '全部类型' },
  ...categories.map(cat => ({ value: cat, label: cat }))
];

const sortOptions = [
  { value: 'rating', label: '评分排序' },
  { value: 'progress', label: '进度排序' },
  { value: 'title', label: '名称排序' },
  { value: 'releaseYear', label: '年份排序' }
];

const statusOptions = [
  { value: '全部', label: '全部' },
  { value: '正在追', label: '正在追' },
  { value: '已完成', label: '已完成' }
];

export function FilterBar({
  filters,
  onFiltersChange,
  totalCount,
  filteredCount
}: FilterBarProps) {
  const handleCategoryChange = (value: string | null) => {
    onFiltersChange({
      ...filters,
      category: (value as MovieCategory | '全部') || '全部'
    });
  };

  const handleSortChange = (value: string | null) => {
    onFiltersChange({
      ...filters,
      sortBy: (value as FilterState['sortBy']) || 'rating'
    });
  };

  const handleStatusChange = (value: string) => {
    onFiltersChange({
      ...filters,
      watchStatus: value as FilterState['watchStatus']
    });
  };

  const handleSearchChange = (value: string) => {
    onFiltersChange({
      ...filters,
      searchQuery: value
    });
  };

  return (
    <Stack gap="md">
      <Group justify="space-between" wrap="wrap" gap="md">
        <Group gap="xs" grow style={{ minWidth: 240 }}>
          <IconFilter size={20} stroke={1.5} style={{ flexShrink: 0 }} />
          <TextInput
            placeholder="搜索影片名称或描述..."
            leftSection={<IconSearch size={16} />}
            value={filters.searchQuery}
            onChange={(e) => handleSearchChange(e.target.value)}
            style={{ flexGrow: 1, minWidth: 180 }}
          />
        </Group>
        
        <Badge size="lg" variant="light" style={{ flexShrink: 0 }}>
          显示 {filteredCount}/{totalCount} 部影片
        </Badge>
      </Group>
      
      <Group grow wrap="wrap">
        <Select
          label="类型筛选"
          placeholder="选择类型"
          data={categoryOptions}
          value={filters.category}
          onChange={handleCategoryChange}
          clearable={false}
          style={{ minWidth: 160 }}
        />
        
        <Select
          label="排序方式"
          placeholder="选择排序"
          data={sortOptions}
          value={filters.sortBy}
          onChange={handleSortChange}
          clearable={false}
          style={{ minWidth: 160 }}
        />
      </Group>
      
      <Box>
        <SegmentedControl
          value={filters.watchStatus}
          onChange={handleStatusChange}
          data={statusOptions}
          size="sm"
          fullWidth
        />
      </Box>
    </Stack>
  );
}
