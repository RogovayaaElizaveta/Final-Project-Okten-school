export const buildEstablishmentFilters = (query: any) => {
  const filters: string[] = [];
  const values: any[] = [];

  if (query.minRating) {
    filters.push('rating >= ?');
    values.push(Number(query.minRating));
  }

  if (query.maxCheck) {
    filters.push('average_check <= ?');
    values.push(Number(query.maxCheck));
  }

  if (query.category) {
    filters.push('category = ?');
    values.push(query.category);
  }

  return {
    where: filters.length ? `WHERE ${filters.join(' AND ')}` : '',
    values
  };
};