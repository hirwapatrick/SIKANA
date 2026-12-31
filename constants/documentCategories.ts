export const documentCategories = [
  { id: 'handwritten', label: 'Handwritten', icon: 'handwriting' },
  { id: 'mathematics', label: 'Mathematics', icon: 'mathematics' },
  { id: 'printed', label: 'Printed', icon: 'documents' },
  { id: 'business', label: 'Business', icon: 'business' },
  { id: 'mixed', label: 'Mixed', icon: 'mixed' },
  { id: 'other', label: 'Other', icon: 'other' },
] as const;

export type DocumentCategoryId = (typeof documentCategories)[number]['id'];
