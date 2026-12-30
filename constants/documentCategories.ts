export const documentCategories = [
  { id: 'handwritten', label: 'Handwritten' },
  { id: 'mathematics', label: 'Mathematics' },
  { id: 'printed', label: 'Printed' },
  { id: 'business', label: 'Business' },
  { id: 'mixed', label: 'Mixed' },
  { id: 'other', label: 'Other' },
] as const;

export type DocumentCategoryId = (typeof documentCategories)[number]['id'];
