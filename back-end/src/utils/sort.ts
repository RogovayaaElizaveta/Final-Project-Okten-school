export const buildSort = (query: any) => {
  switch (query.sortBy) {
    case 'rating':
      return 'ORDER BY rating DESC';

    case 'avgCheck':
      return 'ORDER BY average_check ASC';

    case 'date':
      return 'ORDER BY created_at DESC';

    case 'alphabet':
      return 'ORDER BY name ASC';

    default:
      return '';
  }
};