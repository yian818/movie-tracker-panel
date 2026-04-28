import { Group, Select, TextInput, SegmentedControl, Badge } from '@mantine/core';
import { IconSearch, IconFilter } from '@tabler/icons-react';
import { FilterState, MovieCategory } from '../types/movie';
import { categories } from '../data/mockMovies';

interface FilterBarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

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
  return (
    <div>
      <Group justify="space-between" mb="md">
        <Group gap="xs">
          <IconFilter size={20} stroke={1.5} />
          <TextInput
            placeholder="搜索影片名称..."
            leftSection={<IconSearch size={16} />}
            value={filters.searchQuery}
            onChange={(e) => onFiltersChange({
              ...filters,
              searchQuery: e.target.value
            })}
            style={{ width: 240 }}
          />
        </Group>
        
        <Badge size="lg" variant="light">
          显示 {filteredCount}/{totalCount} 部影片
        </Badge>
      </Group>
      
      <Group grow mb="md">
        <Select
          label="类型筛选"
          placeholder="选择类型"
          data={categoryOptions}
          value={filters.category}
          onChange={(value) => onFiltersChange({
            ...filters,
            category: (value as MovieCategory | '全部') || '全部'
          })}
          clearable={false}
        />
        
        <Select
          label="排序方式"
          placeholder="选择排序"
          data={sortOptions}
          value={filters.sortBy}
          onChange={(value) => onFiltersChange({
            ...filters,
            sortBy: (value as FilterState['sortBy']) || 'rating'
          })}
          clearable={false}
        />
      </Group>
      
      <Group>
        <SegmentedControl
          value={filters.watchStatus}
          onChange={(value) => onFiltersChange({
            ...filters,
            watchStatus: value as FilterState['watchStatus']
          })}
          data={statusOptions}
          size="sm"
        />
      </Group>
    </div>
  );
}
