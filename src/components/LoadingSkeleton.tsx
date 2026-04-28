import { Skeleton, Grid, SimpleGrid, Paper } from '@mantine/core';

export function StatsSkeleton() {
  return (
    <SimpleGrid cols={{ base: 2, sm: 4 }} spacing="md" mb="xl">
      {[1, 2, 3, 4].map((i) => (
        <Paper withBorder p="md" radius="md" key={i}>
          <Skeleton height={48} width="100%" radius="md" />
        </Paper>
      ))}
    </SimpleGrid>
  );
}

export function FilterSkeleton() {
  return (
    <Paper withBorder p="lg" radius="md" mb="xl">
      <Skeleton height={36} width={200} mb="md" />
      <Skeleton height={36} width="100%" mb="md" />
      <Skeleton height={36} width={300} />
    </Paper>
  );
}

export function MovieCardSkeleton() {
  return (
    <Paper withBorder radius="md" style={{ height: '100%', minHeight: 420 }}>
      <Skeleton height={240} radius="md" />
      <div style={{ padding: 16 }}>
        <Skeleton height={24} width="70%" mb="sm" />
        <Skeleton height={16} width="40%" mb="md" />
        <Skeleton height={16} width="100%" mb="xs" />
        <Skeleton height={16} width="85%" mb="md" />
        <Skeleton height={20} width="100%" mb="md" />
        <Skeleton height={36} width="100%" radius="md" />
      </div>
    </Paper>
  );
}

export function MovieGridSkeleton() {
  return (
    <Grid gutter="lg">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <Grid.Col key={i} span={{ base: 12, xs: 6, sm: 4, md: 3, lg: 3 }}>
          <MovieCardSkeleton />
        </Grid.Col>
      ))}
    </Grid>
  );
}
