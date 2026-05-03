export const getPagination = (query: any) => {
  const page = Number(query.page || 1);
  const limit = Number(query.limit || 25);

  const skip = (page - 1) * limit;

  return {
    page,
    limit,
    skip,
    offset: skip
  };
};